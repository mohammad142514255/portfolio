import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { Request } from 'express';
import { PrismaService } from 'prisma/prisma.service';

@Injectable()
export class UsersService {
    constructor(private prisma:PrismaService){}

    async getMyUser(id:string,req:Request){
     const user= await this.prisma.user1.findUnique({ where:{id},})
       
      
    
   
     if (!user) {
    throw new NotFoundException(`User with ID ${id} not found`);
  }
  const decodedUser=req.user as {id:string,email:string}
  if (user.id !=decodedUser.id){
    throw new ForbiddenException()
  }
delete (user as any).hashedPassword;
     return{user}
    }
     async getUsers(){
        return await this.prisma.user1.findMany({
            select:{
                id:true,
                email:true
            }
        
        });
    }
}
