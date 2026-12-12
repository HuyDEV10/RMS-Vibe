#!/bin/sh
# Smoke test cho Docker Compose (W7), chạy từ thư mục gốc sau `docker compose up -d --wait`.
# Kiểm tra qua nginx: health của frontend, backend và AI Service; đăng nhập PM showcase;
# đọc danh sách dự án; chạy một đánh giá rủi ro để xác nhận chuỗi backend → AI Service → MariaDB.
# Lưu ý: bước cuối ghi bản đánh giá rủi ro vào schema showcase, giống thao tác của PM trên UI.
set -eu

set -a
. ./.env
set +a

base="http://localhost:${RMS_HTTP_PORT:-8080}"
jar=$(mktemp)
trap 'rm -f "$jar"' EXIT

check() {
  printf -- '- %s: ' "$1"
  shift
  if out=$("$@"); then
    echo "Passed"
  else
    echo "Failed"
    echo "$out"
    exit 1
  fi
}

check "Frontend GET /" curl -fsS -o /dev/null "$base/"
check "Backend GET /api/health" curl -fsS "$base/api/health"
check "AI Service GET /ai-service/health" curl -fsS "$base/ai-service/health"
check "Đăng nhập PM showcase" curl -fsS -c "$jar" -H "Origin: $base" -H 'Content-Type: application/json' \
  --data "{\"email\":\"pm@showcase.rms-ai.invalid\",\"password\":\"${SHOWCASE_PM_PASSWORD}\"}" "$base/api/auth/login"

projects=$(curl -fsS -b "$jar" -H "Origin: $base" "$base/api/projects")
project_ids=$(echo "$projects" | grep -o '"id":"[0-9a-f-]\{36\}"' | cut -d'"' -f4)
printf -- '- %s: ' "Danh sách dự án của PM"
if [ -n "$project_ids" ]; then echo "Passed"; else echo "Failed"; echo "$projects"; exit 1; fi

# Thử lần lượt từng dự án tới khi AI Service chấm điểm được. Dự án không có task đến hạn
# vẫn nhận trạng thái hợp lệ (no_tasks_due_in_window, missing_deadlines) nhưng không có xác suất.
printf -- '- %s: ' "Đánh giá rủi ro qua AI Service"
last=""
for project_id in $project_ids; do
  last=$(curl -fsS -b "$jar" -H "Origin: $base" -X POST "$base/api/projects/$project_id/risk-assessments")
  if echo "$last" | grep -q '"status":"scored"'; then
    echo "Passed"
    echo "$last" | grep -o '"probability":[0-9.]*\|"modelVersion":"[^"]*"' | head -n 2
    exit 0
  fi
done
echo "Failed: không dự án nào được chấm điểm"
echo "$last"
exit 1
