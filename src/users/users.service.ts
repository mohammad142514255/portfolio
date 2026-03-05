import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { DatabaseService } from 'prisma/database.service';


@Injectable()
export class UsersService {
  
  
constructor(private readonly dbService:DatabaseService){}

  async  findAll(role ?:'INTERN'|'ENGINEER'|'ADMIN'){
      if(role){
        const rolesArray= this.dbService.user.findMany({where:{role}})
        if(role && (await rolesArray).length === 0) {throw new NotFoundException('user role not found')}
           return rolesArray
      }
      return this.dbService.user.findMany()
     
    }
   async findOne(id:number){
        const user=this.dbService.user.findUnique({where:{id}})
        if (!user){
            throw new NotFoundException("user not found")
        }
        return user
    }
 async create(createUserDto:CreateUserDto){
       return await this.dbService.user.create({
      data: createUserDto,

    })


} 
 async  update(id: number, updatuserDto:UpdateUserDto) {
    return this.dbService.user.update({
      where:{
        id,
      },data:updatuserDto
    })
  }

 async  remove(id: number) {
    return this.dbService.user.delete({
      where:{
        id,
      }
    })
  }

}
