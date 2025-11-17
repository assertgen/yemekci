import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { TablesService } from './tables.service';

@ApiTags('tables')
@Controller('tables')
export class TablesController {
  constructor(private readonly tablesService: TablesService) {}

  @Get()
  @ApiOperation({ summary: 'Get all tables' })
  async findAll() {
    return this.tablesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get table by ID' })
  async findOne(@Param('id') id: string) {
    return this.tablesService.findById(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new table' })
  async create(@Body() tableData: any) {
    return this.tablesService.create(tableData);
  }
}
