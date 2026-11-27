import { Controller, Get, Post, Body, Param, Query, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { LeavesService } from './leaves.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserSessionPayload } from '@dasa/hrms-contracts';

@ApiTags('Leaves')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/leaves')
export class LeavesController {
  constructor(private readonly leavesService: LeavesService) {}

  @Get('types')
  @ApiOperation({ summary: 'List tenant leave categories (CL, SL, PL, LOP)' })
  async getLeaveTypes(@CurrentUser() user: UserSessionPayload) {
    return this.leavesService.getLeaveTypes(user.tenantId);
  }

  @Get('balances')
  @ApiOperation({ summary: 'Get current leave balances for employee' })
  async getBalances(
    @CurrentUser() user: UserSessionPayload,
    @Query('employeeId') employeeId?: string,
    @Query('year') year?: number
  ) {
    const targetEmployeeId = employeeId || user.userId;
    return this.leavesService.getBalances(user.tenantId, targetEmployeeId, year);
  }

  @Post('apply')
  @ApiOperation({ summary: 'Submit leave request with sandwich rule calculation' })
  async apply(
    @CurrentUser() user: UserSessionPayload,
    @Body() payload: {
      employeeId?: string;
      leaveTypeId: string;
      fromDate: string;
      toDate: string;
      isHalfDay?: boolean;
      halfDayType?: string;
      reason: string;
    }
  ) {
    const targetEmployeeId = payload.employeeId || user.userId;
    return this.leavesService.apply(user.tenantId, targetEmployeeId, payload);
  }

  @Post(':id/approve')
  @ApiOperation({ summary: 'Approve or reject leave application' })
  async approve(
    @CurrentUser() user: UserSessionPayload,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() payload: { action: 'APPROVED' | 'REJECTED'; remarks?: string }
  ) {
    return this.leavesService.approve(user.tenantId, id, user.userId, payload.action, payload.remarks);
  }
}
