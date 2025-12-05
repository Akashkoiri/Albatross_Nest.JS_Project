import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  getProfile(@Req() req) {
    // req.user is set by JwtStrategy.validate()
    return req.user; // already excludes password
  }

  @Delete('profile/:id')
  @UseGuards(JwtAuthGuard)
  deleteUser(@Param('id') id: string, @Req() req) {
    // Uncomment this if you want to allow users to only delete there own account.
    // if (req.user.id !== Number(id)) {
    //   throw new UnauthorizedException('You can only delete your own account');
    // }
    return this.authService.deleteUser(Number(id));
  }
}
