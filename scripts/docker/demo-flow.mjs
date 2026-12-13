// Chạy thử kịch bản demo 7 phút (HR -> PM -> DEV -> PM) qua API của stack Docker Compose.
// Dùng từ thư mục gốc repo, khi stack đang chạy: node scripts/docker/demo-flow.mjs .env
// Script ghi dữ liệu thật vào database showcase (quỹ giờ, quyết định, phân bổ, giao Task).
// Mỗi lần chạy đăng nhập 3 tài khoản; backend giới hạn 5 lần đăng nhập mỗi tài khoản trong 15 phút.
import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';

if (!process.argv[2]) {
  console.error('Cách dùng: node scripts/docker/demo-flow.mjs <đường dẫn tới file .env>');
  process.exit(2);
}
const env = Object.fromEntries(readFileSync(process.argv[2], 'utf8').split(/\r?\n/)
  .filter(l => /^[A-Z_]+=/.test(l)).map(l => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)]));
const site = `http://localhost:${env.RMS_HTTP_PORT || 8080}`;
const jars = {};
const log = [];
// step() chỉ được gọi sau khi các kiểm tra của bước đó đã qua; lỗi nào cũng dừng script.
const step = (label, detail = '') => { log.push(`- ${label}: Passed${detail ? ` (${detail})` : ''}`); console.log(log.at(-1)); };

async function http(role, method, path, expect, body) {
  const res = await fetch(`${site}/api${path}`, {
    method, headers: { Origin: site, 'Content-Type': 'application/json', ...(jars[role] ? { Cookie: jars[role] } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const set = res.headers.getSetCookie?.() ?? [];
  if (set.length) jars[role] = set.map(c => c.split(';')[0]).join('; ');
  const text = await res.text();
  let data; try { data = JSON.parse(text); } catch { data = text; }
  if (![expect].flat().includes(res.status)) throw new Error(`${role} ${method} ${path}: mong ${expect}, nhận ${res.status}: ${text.slice(0, 400)}`);
  return data;
}
const login = (role, handle, password) =>
  http(role, 'POST', '/auth/login', 200, { email: `${handle}@showcase.rms-ai.invalid`, password });

try {
  await login('hr', 'hr', env.SHOWCASE_HR_PASSWORD);
  await login('pm', 'pm', env.SHOWCASE_PM_PASSWORD);
  await login('dev', 'dev', env.SHOWCASE_DEV_PASSWORD);
  step('Đăng nhập HR, PM, DEV');

  // HR: ma trận quỹ giờ 4 tuần, chỉnh quỹ giờ của nhân sự được liên kết với DEV.
  const me = await http('dev', 'GET', '/auth/me/employee', 200);
  const devEmployee = me.employee;
  const summary = await http('hr', 'GET', '/employees/availability/summary', 200);
  const weeks = (summary.data ?? summary).weeks ?? [];
  const roster = await http('hr', 'GET', '/employees/availability', 200);
  const rosterData = roster.data ?? roster;
  const week = rosterData.weekStart;
  const row = rosterData.employees.find(e => e.id === devEmployee.id);
  const current = row.capacity?.declaredHoursExact ?? null;
  const newHours = current === '3e1' ? '28e0' : '3e1';
  await http('hr', 'PATCH', `/employees/${devEmployee.id}/availability`, 200, {
    weekStart: week, declaredHoursExact: newHours,
    expectedDeclaredHoursExact: current, expectedRevision: row.revision ?? null,
  });
  step('HR xem ma trận quỹ giờ và chỉnh quỹ giờ', `${weeks.length || '?'} tuần trong summary; ${devEmployee.displayName}, tuần ${week}: ${current} -> ${newHours}`);

  // PM: Portfolio, Risk + XAI.
  const portfolio = await http('pm', 'GET', '/portfolio/overview', 200);
  const projects = (await http('pm', 'GET', '/projects', 200));
  const projectList = projects.data ?? projects;
  const project = projectList.find(p => p.name === 'Hệ thống cổng thanh toán') ?? projectList[0];
  step('PM mở Portfolio', `${projectList.length} dự án; chọn "${project.name}"`);
  const assessment = await http('pm', 'POST', `/projects/${project.id}/risk-assessments`, [200, 201]);
  const a = assessment.data ?? assessment;
  const status = a.status;
  const factors = a.explanation ? Object.keys(a.explanation).join(',') : null;
  step('PM đánh giá Risk và xem XAI', `status=${status}; p=${a.probability?.toFixed(3)}; model ${a.modelVersion}; explanation: ${factors ?? 'không có'}`);

  // PM: Recommendation -> What-if -> ACCEPT -> Apply.
  const skills = await http('pm', 'GET', '/skills', 200);
  const skillList = skills.data ?? skills;
  const skillIds = new Set(me.skills.map(s => s.id));
  const skill = skillList.find(s => s.name === 'NestJS' && skillIds.has(s.id)) ?? skillList.find(s => skillIds.has(s.id));
  const rec = await http('pm', 'POST', `/projects/${project.id}/resource-recommendations`, 200, {
    skillId: skill.id, weekStart: week, requiredHours: 4,
  });
  const candidates = (rec.data ?? rec).candidates;
  const proposal = candidates.find(c => c.employeeId === devEmployee.id);
  if (!proposal) throw new Error(`Không thấy ${devEmployee.displayName} trong ${candidates.length} ứng viên`);
  step('PM chạy Recommendation', `skill ${skill.name}, ${candidates.length} ứng viên, có ${devEmployee.displayName}`);
  const allocBefore = await http('pm', 'GET', `/projects/${project.id}/allocation-results`, 200);
  const sim = await http('pm', 'POST', `/projects/${project.id}/simulations`, 200, { runId: randomUUID(), scenario: {
    employeeId: devEmployee.id, skillId: skill.id, weekStart: week, requiredHours: 4,
    supportHours: proposal.supportHours, supportHoursExact: proposal.supportHoursExact,
    recommendationContext: proposal.recommendationContext,
  } });
  const simulation = sim.data ?? sim;
  const allocAfterSim = await http('pm', 'GET', `/projects/${project.id}/allocation-results`, 200);
  if (JSON.stringify(allocBefore) !== JSON.stringify(allocAfterSim)) throw new Error('What-if làm đổi allocation-results');
  step('PM chạy What-if', 'allocation-results không đổi sau mô phỏng');
  const decision = await http('pm', 'POST', `/projects/${project.id}/decisions`, 201, { ...simulation.decisionEvidence, decision: 'ACCEPT' });
  const d = decision.data ?? decision;
  const allocAfterAccept = await http('pm', 'GET', `/projects/${project.id}/allocation-results`, 200);
  if (JSON.stringify(allocBefore) !== JSON.stringify(allocAfterAccept)) throw new Error('ACCEPT làm đổi allocation-results');
  step('PM ACCEPT', `decision ${d.id}; allocation-results vẫn chưa đổi trước Apply`);
  const applied = await http('pm', 'POST', `/projects/${project.id}/decisions/${d.id}/apply`, 201);
  const ap = applied.data ?? applied;
  const apStatus = ap.status ?? ap.allocation?.status;
  const apId = ap.id ?? ap.allocation?.id;
  const replay = await http('pm', 'POST', `/projects/${project.id}/decisions/${d.id}/apply`, 200);
  const rp = replay.data ?? replay;
  const rpId = rp.id ?? rp.allocation?.id;
  if (apStatus !== 'APPLIED') throw new Error(`Apply trả status=${apStatus}, mong APPLIED`);
  if (!apId || rpId !== apId) throw new Error(`Gửi lại Apply trả id ${rpId}, mong cùng id ${apId}`);
  step('PM Apply', `status=APPLIED, allocation ${apId}; gửi lại trả 200 với cùng id, không tạo bản ghi mới`);

  // PM giao Task cho DEV.
  const sprints = await http('pm', 'GET', `/projects/${project.id}/sprints`, 200);
  let sprint, task;
  for (const sp of (sprints.data ?? sprints)) {
    const list = await http('pm', 'GET', `/sprints/${sp.id}/tasks`, 200);
    task = (list.data ?? list).find(t => t.status === 'TODO' && !t.assigneeEmployeeId);
    if (task) { sprint = sp; break; }
  }
  if (!task) throw new Error('Không còn Task TODO chưa giao trong dự án');
  const cands = await http('pm', 'GET', `/sprints/${sprint.id}/tasks/${task.id}/assignment-candidates`, 200);
  const items = (cands.data ?? cands).items ?? [];
  if (!items.some(i => (i.employeeId ?? i.id) === devEmployee.id)) throw new Error('DEV không có trong assignment-candidates');
  const assigned = await http('pm', 'PUT', `/sprints/${sprint.id}/tasks/${task.id}/assignment`, 200, {
    assigneeEmployeeId: devEmployee.id, expectedRevision: task.workflowRevision ?? 0, eligibilityWeekStart: week,
  });
  const t2 = assigned.data ?? assigned;
  step('PM giao Task', `"${task.title}" cho ${devEmployee.displayName}`);

  // DEV xem Task và đổi trạng thái.
  const mine = await http('dev', 'GET', '/auth/me/tasks', 200);
  const myTask = JSON.stringify(mine).includes(task.id);
  if (!myTask) throw new Error('DEV không thấy Task vừa giao');
  await http('dev', 'GET', '/auth/me/allocations', 200);
  await http('dev', 'PATCH', `/auth/me/tasks/${task.id}/status`, 200, { status: 'IN_PROGRESS', expectedRevision: t2.workflowRevision });
  await http('dev', 'PATCH', `/auth/me/tasks/${task.id}/status`, 409, { status: 'DONE', expectedRevision: t2.workflowRevision });
  step('DEV xem Task, đổi trạng thái', 'TODO -> IN_PROGRESS; gửi lại với revision cũ bị từ chối 409');

  // PM đánh giá lại Risk, xem lịch sử.
  const again = await http('pm', 'POST', `/projects/${project.id}/risk-assessments`, [200, 201]);
  const history = await http('pm', 'GET', `/projects/${project.id}/risk-assessments`, 200);
  const hist = history.items ?? history.data ?? history;
  const n = Array.isArray(hist) ? hist.length : '?';
  const cmp = await http('pm', 'GET', `/projects/${project.id}/risk-assessments/comparison?baseId=${a.assessmentId}&targetId=${again.assessmentId}`, 200);
  step('PM đánh giá lại Risk, xem lịch sử và so sánh', `p ${a.probability?.toFixed(3)} -> ${again.probability?.toFixed(3)}; ${a.assessmentId === again.assessmentId ? 'cùng assessment' : 'assessment mới'}; lịch sử ${n} mục; comparison: ${Object.keys(cmp).slice(0, 6).join(',')}`);
  console.log('\nKẾT QUẢ: Passed', log.length);
} catch (error) {
  console.log(`\nFAILED sau ${log.length} bước: ${error.message}`);
  process.exitCode = 1;
}
