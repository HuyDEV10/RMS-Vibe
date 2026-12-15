import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateTaskDto } from './create-task.dto.js';
import { UpdateTaskDto } from './update-task.dto.js';

describe('Task DTO dueDate validation', () => {
  it('rejects pre-1000 due dates unsupported by MySQL DATE', async () => {
    for (const dueDate of ['0000-01-01', '0001-01-01', '0999-12-31']) {
      const createDto = plainToInstance(CreateTaskDto, { title: 'Task A', dueDate });
      const updateDto = plainToInstance(UpdateTaskDto, { dueDate, expectedRevision: 0 });
      expect(await validate(createDto)).not.toHaveLength(0);
      expect(await validate(updateDto)).not.toHaveLength(0);
    }
  });

  it('accepts valid MySQL DATE values and explicit null', async () => {
    for (const dueDate of ['1000-01-01', '2026-12-15', null]) {
      const createDto = plainToInstance(CreateTaskDto, { title: 'Task A', dueDate });
      const updateDto = plainToInstance(UpdateTaskDto, { dueDate, expectedRevision: 0 });
      expect(await validate(createDto)).toHaveLength(0);
      expect(await validate(updateDto)).toHaveLength(0);
    }
  });
});
