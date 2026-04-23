import { Controller, Get, Post, Body, Param} from '@nestjs/common';

@Controller('tasks')
export class TasksController {
    @Get()

    listTasks() {
        return `This action return all tasks`
    }
    
    @Post()
    
    createTask(@Body() body: any) {
        return body
    }
    
    @Get('/:id')
    
    getTask(@Param('id') id: string) {
        return `This action return all tasks by id = ${id}`
    }
    
}
