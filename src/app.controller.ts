
import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Put,
  Delete,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { Task as TaskModel } from 'generated/prisma/browser';

@Controller()
export class AppController {
  constructor(
    private readonly taskService: TaskService
  ) {}

  @Get('tasks')
  async getTasks(): Promise<TaskModel[]> {
    return this.taskService.tasks({
    });
  }

  @Post('task')
  async createTask(
    @Body() taskData: { title: string; status: string},
  ): Promise<TaskModel> {
    const { title, status} = taskData;
    return this.taskService.createTask({
      title,
      status
    });
  }

  @Put('task/:id')
  async finishTask(@Param('id') id: string): Promise<TaskModel> {
    return this.taskService.updateTask({
      where: { id: id },
      data: { status: 'Concluída' },
    });
  }

  @Delete('task/:id')
  async deleteTask(@Param('id') id: string): Promise<TaskModel> {
    return this.taskService.deleteTask({ id: id });
  }
}