import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { LettersService } from './letters.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('Letters & Certificates')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/letters')
export class LettersController {
  constructor(private readonly lettersService: LettersService) {}

  @Get('templates')
  @ApiOperation({ summary: 'List standard letter templates' })
  async getTemplates() {
    return this.lettersService.getTemplates();
  }

  @Post('generate/:key')
  @ApiOperation({ summary: 'Generate formatted HR letter with dynamic merge fields' })
  async generate(
    @Param('key') key: string,
    @Body() payload: { variables: Record<string, string> }
  ) {
    return this.lettersService.generateLetter(key, payload.variables || {});
  }
}
