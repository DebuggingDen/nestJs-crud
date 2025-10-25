import { Controller } from '@nestjs/common';
import { CitiesService } from './cities.service';
import { City } from './entities/city.entity';
import { Crud, CrudController } from '@dataui/crud';


@Crud({
  model: {
    type: City,
  },
  routes: {
    only: ['getManyBase', 'getOneBase', 'createOneBase', 'updateOneBase', 'deleteOneBase'],
  },
  params: {
    id: {
      field: 'id',
      type: 'number',
      primary: true,
    }
  }
})
@Controller('cities')
export class CitiesController implements CrudController<City>{
  constructor(public service: CitiesService) {}

}
