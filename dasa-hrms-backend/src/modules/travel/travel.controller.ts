import { Controller, Get, Post, Body, Param, Query, UseGuards, Request } from '@nestjs/common';
import { TravelService } from './travel.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { RequirePermissions } from '../../common/decorators/permissions.decorator';
import { PERMISSIONS } from '@dasa/hrms-contracts';

@Controller('travel')
@UseGuards(JwtAuthGuard, RolesGuard)
export class TravelController {
  constructor(private readonly travelService: TravelService) {}

  @Get()
  @RequirePermissions(PERMISSIONS.EMPLOYEE_READ_SELF)
  async getRequests(@Request() req: any, @Query('employeeId') employeeId?: string) {
    return this.travelService.getRequests(req.user.tenantId, employeeId);
  }

  @Post()
  @RequirePermissions(PERMISSIONS.EMPLOYEE_CREATE)
  async createRequest(@Request() req: any, @Body() body: any) {
    return this.travelService.createRequest(req.user.tenantId, body);
  }

  @Post(':id/approve')
  @RequirePermissions(PERMISSIONS.PAYROLL_APPROVE)
  async approveRequest(@Request() req: any, @Param('id') id: string) {
    return this.travelService.approveRequest(id, req.user.userId);
  }

  @Post(':id/settle')
  @RequirePermissions(PERMISSIONS.PAYROLL_APPROVE)
  async settleExpense(
    @Request() req: any,
    @Param('id') id: string,
    @Body() body: { actualExpense: number; bills: string[] }
  ) {
    return this.travelService.settleExpense(id, body.actualExpense, body.bills);
  }
}
