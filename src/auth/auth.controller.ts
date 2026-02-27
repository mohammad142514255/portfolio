import { Body, Controller, Get, Post, Req, Res, UseGuards, } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto } from './dto/auth.dto';
import { JwtAuthGuard } from './jwt.guard';
import { log } from 'console';
import { AuthGuard } from '@nestjs/passport/dist/auth.guard';
//import { AuthDto } from './dto/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('signup')
  signup(@Body() dto:AuthDto){
    return this.authService.signup(dto)
  }
    @Post('signin')
  singin(@Body() dto:AuthDto,@Req() req ,@Res()res){
    return this.authService.signin(dto,req,res)
  }
    @Get('signout')
  signout(@Req() req ,@Res()res){
    return this.authService.signout(req,res)
  }
  
@UseGuards (AuthGuard('jwt-refresh'))
@Post('refresh')
async refresh(
  @Req() req, 
  @Res() res
) {

 const userId = await req.user['id'];
 

  const refreshToken = req.user['refreshToken'];


  console.log(userId,refreshToken);
  

  return this.authService.refreshTokens(userId, refreshToken, res);

}
  }

