// src/todos/dto/create-todo.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateTodoDto {
  @ApiProperty({ example: 'Buy groceries' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    example: 'iVBORw0KGgoAAAANSUhEUgAA...',
    required: false,
    description: 'Base64-encoded file string',
  })
  @IsOptional()
  @IsString()
  file?: string;
}
