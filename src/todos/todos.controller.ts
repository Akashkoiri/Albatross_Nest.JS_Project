// src/todos/todos.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Query,
  Req,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiQuery,
  ApiTags,
} from '@nestjs/swagger';
import { TodosService } from './todos.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { TodoResponseDto } from './dto/todo-response.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@ApiTags('todos')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  // POST /todos
  @Post()
  @ApiCreatedResponse({ type: TodoResponseDto })
  create(@Body() createTodoDto: CreateTodoDto, @Req() req: any) {
    const userId = req.user.id;
    return this.todosService.create(userId, createTodoDto);
  }

  // GET /todos?completed=true|false
  @Get()
  @ApiQuery({
    name: 'completed',
    required: false,
    description:
      'Filter todos by completion status: true = completed, false = pending. Omit to get all.',
  })
  @ApiOkResponse({ type: TodoResponseDto, isArray: true })
  findAll(@Query('completed') completed: string | undefined, @Req() req: any) {
    const userId = req.user.id;

    let completedBool: boolean | undefined = undefined;
    if (completed === 'true') {
      completedBool = true;
    } else if (completed === 'false') {
      completedBool = false;
    }

    return this.todosService.findAll(userId, completedBool);
  }

  // GET /todos/:id
  @Get(':id')
  @ApiOkResponse({ type: TodoResponseDto })
  findOne(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const userId = req.user.id;
    return this.todosService.findOne(userId, id);
  }

  // Optional: GET /todos/:id/file -> returns base64 string of file
  @Get(':id/file')
  @ApiOkResponse({
    description: 'Returns the attached file in base64 format',
    schema: {
      example: {
        fileBase64: 'iVBORw0KGgoAAAANSUhEUgAA...',
      },
    },
  })
  async getFile(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    const userId = req.user.id;
    const fileBase64 = await this.todosService.getFileBase64(userId, id);
    return { fileBase64 };
  }

  // PATCH /todos/:id
  @Patch(':id')
  @ApiOkResponse({ type: TodoResponseDto })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateTodoDto: UpdateTodoDto,
    @Req() req: any,
  ) {
    const userId = req.user.id;
    return this.todosService.update(userId, id, updateTodoDto);
  }
}
