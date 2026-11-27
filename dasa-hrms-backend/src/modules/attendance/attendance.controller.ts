import { Controller, Get, Post, Body, Param, Query, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AttendanceService } from './attendance.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserSessionPayload } from '@dasa/hrms-contracts';

@ApiTags('Attendance')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post('punch')
  @ApiOperation({ summary: 'Register attendance punch (Check-in/Check-out/Break)' })
  async punch(
    @CurrentUser() user: UserSessionPayload,
    @Body() payload: {
      employeeId?: string;
      punchType: 'CHECK_IN' | 'CHECK_OUT' | 'BREAK_IN' | 'BREAK_OUT';
      source?: string;
      latitude?: number;
      longitude?: number;
      deviceId?: string;
    }
  ) {
    const targetEmployeeId = payload.employeeId || user.userId;
    return this.attendanceService.punch(user.tenantId, targetEmployeeId, payload);
  }

  @Get('today')
  @ApiOperation({ summary: 'Get current day punch status and summary' })
  async getToday(
    @CurrentUser() user: UserSessionPayload,
    @Query('employeeId') employeeId?: string
  ) {
    const targetEmployeeId = employeeId || user.userId;
    return this.attendanceService.getTodayStatus(user.tenantId, targetEmployeeId);
  }

  @Get('history')
  @ApiOperation({ summary: 'Get attendance history for date range' })
  async getHistory(
    @CurrentUser() user: UserSessionPayload,
    @Query('fromDate') fromDate: string,
    @Query('toDate') toDate: string,
    @Query('employeeId') employeeId?: string
  ) {
    const targetEmployeeId = employeeId || user.userId;
    return this.attendanceService.getHistory(user.tenantId, targetEmployeeId, fromDate, toDate);
  }

  @Post('regularize')
  @ApiOperation({ summary: 'Request attendance regularization for missing or incorrect punches' })
  async regularize(
    @CurrentUser() user: UserSessionPayload,
    @Body() payload: {
      employeeId?: string;
      dailySummaryId: string;
      requestedIn?: string;
      requestedOut?: string;
      reason: string;
    }
  ) {
    const targetEmployeeId = payload.employeeId || user.userId;
    return this.attendanceService.regularize(user.tenantId, targetEmployeeId, payload);
  }

  @Post('regularize/:id/approve')
  @ApiOperation({ summary: 'Approve or reject regularization request' })
  async approveRegularization(
    @CurrentUser() user: UserSessionPayload,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() payload: { action: 'APPROVED' | 'REJECTED'; remarks?: string }
  ) {
    return this.attendanceService.approveRegularization(
      user.tenantId,
      id,
      user.userId,
      payload.action,
      payload.remarks
    );
  }
}
