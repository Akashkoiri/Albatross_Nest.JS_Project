// src/todos/todos.service.ts
import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { TodoResponseDto } from './dto/todo-response.dto';
import { Todo } from '@prisma/client';

@Injectable()
export class TodosService {
  constructor(private readonly prisma: PrismaService) {}

  private toTodoResponse(todo: Todo): TodoResponseDto {
    const fileUrl = todo.fileBase64 ? `/todos/${todo.id}/file` : null;

    return {
      id: todo.id,
      title: todo.title,
      isCompleted: todo.isCompleted,
      userId: todo.userId,
      fileBase64: todo.fileBase64 ?? null,
      fileUrl,
      createdAt: todo.createdAt,
      updatedAt: todo.updatedAt,
    };
  }

  async create(userId: number, createTodoDto: CreateTodoDto) {
    const { title, file } = createTodoDto;

    const todo = await this.prisma.todo.create({
      data: {
        title,
        userId,
        fileBase64: file ?? null,
        // filePath can be used when you add disk storage later
      },
    });

    return this.toTodoResponse(todo);
  }

  async findAll(userId: number, completed?: boolean) {
    const where: any = { userId };

    if (typeof completed === 'boolean') {
      where.isCompleted = completed;
    }

    const todos = await this.prisma.todo.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return todos.map((t) => this.toTodoResponse(t));
  }

  private ensureOwnership(todo: Todo, userId: number) {
    if (todo.userId !== userId) {
      throw new ForbiddenException('You are not allowed to access this todo');
    }
  }

  async findOne(userId: number, id: number) {
    const todo = await this.prisma.todo.findUnique({ where: { id } });

    if (!todo) {
      throw new NotFoundException('Todo not found');
    }

    this.ensureOwnership(todo, userId);

    return this.toTodoResponse(todo);
  }

  async update(userId: number, id: number, updateTodoDto: UpdateTodoDto) {
    const todo = await this.prisma.todo.findUnique({ where: { id } });

    if (!todo) {
      throw new NotFoundException('Todo not found');
    }

    this.ensureOwnership(todo, userId);

    const updated = await this.prisma.todo.update({
      where: { id },
      data: {
        title: updateTodoDto.title ?? todo.title,
        isCompleted:
          typeof updateTodoDto.isCompleted === 'boolean'
            ? updateTodoDto.isCompleted
            : todo.isCompleted,
        fileBase64:
          typeof updateTodoDto.file === 'string'
            ? updateTodoDto.file
            : todo.fileBase64,
      },
    });

    return this.toTodoResponse(updated);
  }

  async getFileBase64(userId: number, id: number): Promise<string> {
    const todo = await this.prisma.todo.findUnique({ where: { id } });

    if (!todo) {
      throw new NotFoundException('Todo not found');
    }

    this.ensureOwnership(todo, userId);

    if (!todo.fileBase64) {
      throw new NotFoundException('No file attached to this todo');
    }

    return todo.fileBase64;
  }
}
