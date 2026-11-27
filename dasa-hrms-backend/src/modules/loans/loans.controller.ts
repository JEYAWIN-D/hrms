import { Controller, Get, Post, Body, Param, Query, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { LoansService } from './loans.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserSessionPayload } from '@dasa/hrms-contracts';

@ApiTags('Loans')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/loans')
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Get()
  @ApiOperation({ summary: 'Get loans and amortization schedules for employee' })
  async getLoans(
    @CurrentUser() user: UserSessionPayload,
    @Query('employeeId') employeeId?: string
  ) {
    const targetEmployeeId = employeeId || user.userId;
    return this.loansService.getEmployeeLoans(user.tenantId, targetEmployeeId);
  }

  @Post('apply')
  @ApiOperation({ summary: 'Apply for salary advance or personal loan' })
  async apply(
    @CurrentUser() user: UserSessionPayload,
    @Body() payload: {
      employeeId?: string;
      loanType: string;
      principalAmount: number;
      interestMethod?: string;
      interestRate?: number;
      tenureMonths: number;
      reason: string;
    }
  ) {
    const targetEmployeeId = payload.employeeId || user.userId;
    return this.loansService.apply(user.tenantId, targetEmployeeId, payload);
  }

  @Post(':id/approve')
  @ApiOperation({ summary: 'Approve or reject loan application' })
  async approve(
    @CurrentUser() user: UserSessionPayload,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() payload: { action: 'APPROVED' | 'REJECTED' }
  ) {
    return this.loansService.approve(user.tenantId, id, user.userId, payload.action);
  }

  @Post(':id/foreclose')
  @ApiOperation({ summary: 'Early foreclose loan and settle outstanding principal' })
  async foreclose(
    @CurrentUser() user: UserSessionPayload,
    @Param('id', ParseUUIDPipe) id: string
  ) {
    return this.loansService.foreclose(user.tenantId, id, user.userId);
  }
}
