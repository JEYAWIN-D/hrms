import { Controller, Get, Post, Body, Query, UseGuards, Request } from '@nestjs/common';
import { ComplianceService } from './compliance.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { RequirePermissions } from '../../common/decorators/permissions.decorator';
import { PERMISSIONS } from '@dasa/hrms-contracts';

@Controller('compliance')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ComplianceController {
  constructor(private readonly complianceService: ComplianceService) {}

  @Get('dashboard')
  @RequirePermissions(PERMISSIONS.ORG_COMPANY_MANAGE)
  async getDashboard(@Request() req: any) {
    return this.complianceService.getComplianceDashboard(req.user.tenantId);
  }

  @Get('filings')
  @RequirePermissions(PERMISSIONS.ORG_COMPANY_MANAGE)
  async getFilings(
    @Request() req: any,
    @Query('status') status?: string,
    @Query('category') category?: string
  ) {
    return this.complianceService.getFilings(req.user.tenantId, { status, category });
  }

  @Post('verify-wage')
  @RequirePermissions(PERMISSIONS.ORG_COMPANY_MANAGE)
  async verifyMinimumWage(
    @Body() body: { state: string; skillCategory: any; monthlySalary: number }
  ) {
    return this.complianceService.verifyMinimumWage(body.state, body.skillCategory, body.monthlySalary);
  }

  @Post('filings')
  @RequirePermissions(PERMISSIONS.ORG_COMPANY_MANAGE)
  async recordFiling(@Request() req: any, @Body() body: any) {
    return this.complianceService.recordFiling(req.user.tenantId, body);
  }
}
