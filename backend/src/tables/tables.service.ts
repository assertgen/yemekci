import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Table } from '../database/entities/table.entity';

@Injectable()
export class TablesService {
  constructor(
    @InjectRepository(Table)
    private readonly tableRepository: Repository<Table>,
  ) {}

  async findAll(): Promise<Table[]> {
    return this.tableRepository.find();
  }

  async findById(id: string): Promise<Table> {
    return this.tableRepository.findOne({ where: { id } });
  }

  async create(tableData: Partial<Table>): Promise<Table> {
    const table = this.tableRepository.create(tableData);
    return this.tableRepository.save(table);
  }
}
