// src/todos/dto/update-todo.dto.ts
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class UpdateTodoDto {
  @ApiPropertyOptional({ example: 'Buy vegetables instead' })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @IsBoolean()
  isCompleted?: boolean;

  @ApiPropertyOptional({
    example: 'iVBORw0KGgoAAAANSUhEUgAA...',
    description: 'Updated Base64-encoded file string',
  })
  @IsOptional()
  @IsString()
  file?: string;
}
