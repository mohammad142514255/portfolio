import { Injectable } from '@nestjs/common';
//import { Prisma } from 'generated/prisma/client';
//import { EmployeeUpdateInput } from '/generated/prisma';
import { Prisma } from '@prisma/client';
import { DatabaseService } from 'prisma/database.service';


@Injectable()
export class EmployeesService {
  constructor(private readonly dbservice:DatabaseService){}
 async create(createEmployeeDto: Prisma.EmployeeCreateInput) {
    return this.dbservice.employee.create({
      data:createEmployeeDto
    })
  }

 async findAll( role ?:'INTERN'|'ADMIN'|'ENGINEER') {
  if(role){
     return this.dbservice.employee.findMany({
      where:{
       role,
      }
    })
  }
   
    return this.dbservice.employee.findMany()
  }

  async findOne(id: number) {
    return this.dbservice.employee.findUnique({
      where:{
        id,
      }
    })
  }

 async  update(id: number, updateEmployeeDto:Prisma.EmployeeUpdateInput) {
    return this.dbservice.employee.update({
      where:{
        id,
      },data:updateEmployeeDto
    })
  }

 async  remove(id: number) {
    return this.dbservice.employee.delete({
      where:{
        id,
      }
    })
  }
}
