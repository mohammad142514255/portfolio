import { Body, Controller, Delete, Get, Param, Patch, Post, Query,ParseIntPipe,ValidationPipe } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
@Controller('users')
export class UsersController {
constructor( private readonly userservice:UsersService){}
@Get()         
findAll(@Query('role') role ?:'INTERN'|'ENGINEER'|'ADMIN')
{
      return this.userservice.findAll(role)
}
@Get(':id') 
 findOne(@Param('id',ParseIntPipe) id:number){
  return this.userservice.findOne(id)
 }

 @Post()
 // body=>put validationpipr insted in useGlobalPieps in main
   create(@Body() createUserDto:CreateUserDto){
      return this.userservice.create(createUserDto)
   }
 @Patch(':id',) 
 update(@Param('id',ParseIntPipe) id:number,@Body() updateUserDto:UpdateUserDto){
    return this.userservice.update (id,updateUserDto)
 }
 @Delete(':id') 
  delete(@Param('id',ParseIntPipe) id : number){
      return this.userservice.remove(+id)
 }
 
}
