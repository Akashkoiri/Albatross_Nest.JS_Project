// src/todos/dto/todo-response.dto.ts
import { ApiProperty } from '@nestjs/swagger';

export class TodoResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  title: string;

  @ApiProperty()
  isCompleted: boolean;

  @ApiProperty()
  userId: number;

  @ApiProperty({ nullable: true, description: 'Stored base64 string' })
  fileBase64: string | null;

  @ApiProperty({
    nullable: true,
    description: 'Link to access the uploaded file',
    example: '/todos/1/file',
  })
  fileUrl: string | null;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
