import { randomUUID } from 'node:crypto';
import type { DataSource } from 'typeorm';
import type { RemainingAvailabilityService } from '../../employees/remaining-availability.service.js';
import { PMDecision } from '../decisions/pm-decision.entity.js';
import type { ProjectsService } from '../projects.service.js';
import { ApplicationResult } from './application-result.entity.js';
import { ProjectAllocation } from './project-allocation.entity.js';
import { ProjectAllocationsService } from './project-allocations.service.js';

describe('ProjectAllocationsService failure audit persistence', () => {
  const projectId = randomUUID();
  const decisionId = randomUUID();
  const actorId = randomUUID();

  function createFixture(options: { insertError?: Error; commitError?: Error } = {}) {
    const decision = {
      id: decisionId,
      projectId,
      pmAccountId: actorId,
      decision: 'REJECT',
      snapshot: { employeeId: randomUUID(), skillId: randomUUID(), weekStart: '2026-11-16' },
    } as PMDecision;

    const appResultRepo = {
      insert: vi.fn(async () => {
        if (options.insertError) throw options.insertError;
        return { identifiers: [] };
      }),
    };
    const repositories = new Map<unknown, unknown>([
      [PMDecision, { findOneBy: vi.fn(async () => decision) }],
      [ProjectAllocation, { findOneBy: vi.fn(async () => null) }],
      [ApplicationResult, appResultRepo],
    ]);

    const runner = {
      isTransactionActive: false,
      isReleased: false,
      connect: vi.fn(async () => undefined),
      startTransaction: vi.fn(async () => { runner.isTransactionActive = true; }),
      commitTransaction: vi.fn(async () => {
        if (options.commitError) throw options.commitError;
        runner.isTransactionActive = false;
      }),
      rollbackTransaction: vi.fn(async () => { runner.isTransactionActive = false; }),
      release: vi.fn(async () => { runner.isReleased = true; }),
      manager: {
        query: vi.fn(async () => [{ role: 'PM', disabledAt: null }]),
        getRepository: vi.fn((entity: unknown) => repositories.get(entity)),
      },
    };

    const database = { createQueryRunner: vi.fn(() => runner) } as unknown as DataSource;
    const projects = { requireOwned: vi.fn(async () => ({ id: projectId, name: 'Demo' })) } as unknown as ProjectsService;
    const availability = {} as unknown as RemainingAvailabilityService;
    return {
      service: new ProjectAllocationsService(database, projects, availability),
      runner,
      appResultRepo,
    };
  }

  it('returns 409 business failure once the FAILED audit row is committed', async () => {
    const { service, runner, appResultRepo } = createFixture();
    await expect(service.apply(projectId, decisionId, actorId)).rejects.toMatchObject({
      status: 409,
      response: { code: 'DECISION_NOT_ACCEPTED' },
    });
    expect(appResultRepo.insert).toHaveBeenCalledOnce();
    expect(runner.commitTransaction).toHaveBeenCalledOnce();
    expect(runner.rollbackTransaction).not.toHaveBeenCalled();
  });

  it('returns 503 APPLICATION_RETRYABLE when inserting the FAILED audit row fails', async () => {
    const { service, runner } = createFixture({ insertError: new Error('deadlock') });
    await expect(service.apply(projectId, decisionId, actorId)).rejects.toMatchObject({
      status: 503,
      response: { code: 'APPLICATION_RETRYABLE' },
    });
    expect(runner.commitTransaction).not.toHaveBeenCalled();
    expect(runner.rollbackTransaction).toHaveBeenCalledOnce();
  });

  it('returns 503 APPLICATION_UNCONFIRMED when committing the FAILED audit row fails', async () => {
    const { service, runner } = createFixture({ commitError: new Error('connection lost') });
    await expect(service.apply(projectId, decisionId, actorId)).rejects.toMatchObject({
      status: 503,
      response: { code: 'APPLICATION_UNCONFIRMED' },
    });
    expect(runner.commitTransaction).toHaveBeenCalledOnce();
    expect(runner.rollbackTransaction).toHaveBeenCalledOnce();
  });
});
