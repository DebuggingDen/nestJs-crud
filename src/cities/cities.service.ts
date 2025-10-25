import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { City } from './entities/city.entity';
import { TypeOrmCrudService } from '@dataui/crud-typeorm';

@Injectable()
export class CitiesService extends TypeOrmCrudService<City>{
  constructor(
    @InjectRepository(City)
    public repo: Repository<City>
  ){
    super(repo)
  }
  
}
