import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { AuthDto } from './dto/auth.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import{jwtSecret} from '../utils/constants'
import { Response,Request } from 'express';
@Injectable()
export class AuthService {
    constructor(private readonly prismaService:PrismaService,private jwt:JwtService){}

    //....................................register...................
   async  signup(dto:AuthDto){
   const {email,password}=dto
   //......................gmail must be uniqe......................
   const foundUser=await this.prismaService.user1.findUnique({where:{email}})
   if (foundUser){
    throw new BadRequestException("Email already exists")
   }
   //.............hash password...................
   const hashedPassword=await this.hashPassword(password)
   //............................create user ...................
   await this.prismaService.user1.create({
    data:{
      email,
      hashedPassword
    }
   })
    return {message:"signup was succecfull"}
  }
//......................................login..............................................

  async  signin(dto:AuthDto,req:Request,res:Response){
    const {email,password}=dto
    const foundUser=await this.prismaService.user1.findUnique({where:{email}})
   if (!foundUser){
    throw new BadRequestException("Wrong credntials")
   }
   const isMatch=await this.comparePassword({password,hash:foundUser.hashedPassword})
   if (!isMatch){
    throw new BadRequestException("Wrong credntials")
   }
   //sign jwt and return to the user
 const tokens = await this.getTokens(foundUser.id, foundUser.email);
   if (!tokens){
    throw new ForbiddenException()
   }
  res.cookie('token', tokens.access_token, {
    httpOnly: true,   
    secure: false,     
    path: '/',         
    sameSite: 'lax',  
  });

 return  res.send({
  message:'Logged in succesfully',
  refresh_token: tokens.refresh_token,
  access_token: tokens.access_token,
})
  }


//.......................logout...............................

async signout(userId: string, res: Response) {
  await this.prismaService.user1.updateMany({
    where: {
      id: userId,
      hashedRt: { not: null },
    },
    data: { hashedRt: null },
  });

  res.clearCookie('token', { path: '/' });
  return res.send({ message: 'Logged out successfully' });
}
//..........................................................................
  async hashPassword(password:string){
  const saltOrRounds = 10;
 return await bcrypt.hash(password, saltOrRounds);
  
  }
  async comparePassword(args:{password:string,hash :string}){
     return await bcrypt.compare(args.password, args.hash);
  }

  //.........get access and refresh token............
async getTokens(userId: string, email: string) {
  const [at, rt] = await Promise.all([
    this.jwt.signAsync(
      { id: userId, email },
      { secret: jwtSecret, expiresIn: '15m' }, 
    ),
    this.jwt.signAsync(
      { id: userId, email },
      { secret: 'REFRESH_SECRET_KEY', expiresIn: '7d' }, 
    ),
  ]);

  return { access_token: at, refresh_token: rt };
}



//....................................................................................
async refreshTokens(userId: string, rt: string, res: Response) {
  const user = await this.prismaService.user1.findUnique({ where: { id: userId } });
  if (!user || !user.hashedRt) throw new ForbiddenException('Access Denied');

  const rtMatches = await bcrypt.compare(rt, user.hashedRt);
  if (!rtMatches) throw new ForbiddenException('Access Denied');


 const accessToken = await this.jwt.signAsync(
    { id: user.id, email: user.email },
    { 
      secret: 'REFRESH_SECRET_KEY', 
      expiresIn: '15m' 
    }
  );
 return res.send({ 
    access_token: accessToken 
  });
}}
