import { Controller, Get, Post, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ShiftsService } from './shifts.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserSessionPayload } from '@dasa/hrms-contracts';

@ApiTags('Shifts')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/shifts')
export class ShiftsController {
  constructor(private readonly shiftsService: ShiftsService) {}

  @Get()
  @ApiOperation({ summary: 'List all shift templates' })
  async getShifts(@CurrentUser() user: UserSessionPayload) {
    return this.shiftsService.getShifts(user.tenantId);
  }

  @Post()
  @ApiOperation({ summary: 'Create new shift definition' })
  async createShift(
    @CurrentUser() user: UserSessionPayload,
    @Body() payload: {
      code: string;
      name: string;
      startTime: string;
      endTime: string;
      breakDurationMin?: number;
      graceInMin?: number;
      graceOutMin?: number;
      isNightShift?: boolean;
      workDays?: number[];
    }
  ) {
    return this.shiftsService.createShift(user.tenantId, payload);
  }

  @Get('roster')
  @ApiOperation({ summary: 'Fetch department roster schedule' })
  async getRoster(
    @CurrentUser() user: UserSessionPayload,
    @Query('fromDate') fromDate: string,
    @Query('toDate') toDate: string,
    @Query('departmentId') departmentId?: string
  ) {
    return this.shiftsService.getRoster(user.tenantId, fromDate, toDate, departmentId);
  }

  @Post('roster/assign')
  @ApiOperation({ summary: 'Batch assign rotational roster shifts' })
  async assignRoster(
    @CurrentUser() user: UserSessionPayload,
    @Body() payload: { assignments: { employeeId: string; shiftId: string; scheduleDate: string }[] }
  ) {
    return this.shiftsService.assignRoster(user.tenantId, payload.assignments);
  }
}
