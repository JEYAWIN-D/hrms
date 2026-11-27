import { Controller, Get, Post, Param, Query, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PayrollService } from './payroll.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserSessionPayload } from '@dasa/hrms-contracts';

@ApiTags('Payroll')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/payroll')
export class PayrollController {
  constructor(private readonly payrollService: PayrollService) {}

  @Get('periods')
  @ApiOperation({ summary: 'List payroll periods and calendar cycles' })
  async getPeriods(
    @CurrentUser() user: UserSessionPayload,
    @Query('companyId') companyId?: string
  ) {
    return this.payrollService.getPeriods(user.tenantId, companyId);
  }

  @Post('simulate/:periodId')
  @ApiOperation({ summary: 'Simulate monthly payroll calculation with statutory rules' })
  async simulate(
    @CurrentUser() user: UserSessionPayload,
    @Param('periodId', ParseUUIDPipe) periodId: string
  ) {
    return this.payrollService.simulatePayroll(user.tenantId, periodId, user.userId);
  }

  @Post('lock/:runId')
  @ApiOperation({ summary: 'Audit lock payroll run and publish employee payslips' })
  async lock(
    @CurrentUser() user: UserSessionPayload,
    @Param('runId', ParseUUIDPipe) runId: string
  ) {
    return this.payrollService.lockPayroll(user.tenantId, runId, user.userId);
  }

  @Get(':runId/bank-advice')
  @ApiOperation({ summary: 'Export NEFT/RTGS bank payment disbursement advice CSV' })
  async exportBankAdvice(
    @CurrentUser() user: UserSessionPayload,
    @Param('runId', ParseUUIDPipe) runId: string
  ) {
    return this.payrollService.exportBankAdvice(user.tenantId, runId);
  }
}
