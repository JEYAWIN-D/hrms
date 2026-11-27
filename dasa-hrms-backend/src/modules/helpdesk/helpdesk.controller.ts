import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { HelpdeskService } from './helpdesk.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserSessionPayload } from '@dasa/hrms-contracts';

@ApiTags('Helpdesk')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/helpdesk')
export class HelpdeskController {
  constructor(private readonly helpdeskService: HelpdeskService) {}

  @Get('categories')
  @ApiOperation({ summary: 'List helpdesk support categories and SLA configurations' })
  async getCategories() {
    return this.helpdeskService.getCategories();
  }

  @Get('tickets')
  @ApiOperation({ summary: 'Get helpdesk tickets with status and priority filtering' })
  async getTickets(
    @CurrentUser() user: UserSessionPayload,
    @Query('status') status?: string,
    @Query('priority') priority?: string
  ) {
    return this.helpdeskService.getTickets(user.tenantId, { status, priority });
  }

  @Post('tickets')
  @ApiOperation({ summary: 'Create new employee support ticket' })
  async createTicket(
    @CurrentUser() user: UserSessionPayload,
    @Body() payload: { categoryId: string; subject: string; description: string; priority?: string }
  ) {
    return this.helpdeskService.createTicket(user.tenantId, user.userId, payload);
  }

  @Post('tickets/:id/resolve')
  @ApiOperation({ summary: 'Mark support ticket as resolved with resolution audit' })
  async resolve(
    @CurrentUser() user: UserSessionPayload,
    @Param('id') id: string,
    @Body() payload: { resolutionNotes?: string }
  ) {
    return this.helpdeskService.resolveTicket(user.tenantId, id, user.userId, payload.resolutionNotes);
  }
}
