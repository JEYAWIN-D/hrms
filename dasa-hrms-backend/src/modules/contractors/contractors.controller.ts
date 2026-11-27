import { Controller, Get, Post, Body, Query, Param, UseGuards, Request } from '@nestjs/common';
import { ContractorsService } from './contractors.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { RequirePermissions } from '../../common/decorators/permissions.decorator';
import { PERMISSIONS } from '@dasa/hrms-contracts';

@Controller('contractors')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ContractorsController {
  constructor(private readonly contractorsService: ContractorsService) {}

  @Get('vendors')
  @RequirePermissions(PERMISSIONS.ORG_COMPANY_MANAGE)
  async getVendors(@Request() req: any) {
    return this.contractorsService.getVendors(req.user.tenantId);
  }

  @Get()
  @RequirePermissions(PERMISSIONS.EMPLOYEE_READ_ALL)
  async getContractors(
    @Request() req: any,
    @Query('vendorId') vendorId?: string,
    @Query('status') status?: string
  ) {
    return this.contractorsService.getContractors(req.user.tenantId, { vendorId, status });
  }

  @Post()
  @RequirePermissions(PERMISSIONS.EMPLOYEE_CREATE)
  async createContractor(@Request() req: any, @Body() body: any) {
    return this.contractorsService.createContractor(req.user.tenantId, body);
  }

  @Post(':id/reconcile-billing')
  @RequirePermissions(PERMISSIONS.PAYROLL_APPROVE)
  async reconcileBilling(
    @Request() req: any,
    @Param('id') id: string,
    @Body() body: { month: number; year: number; billedDays: number }
  ) {
    return this.contractorsService.reconcileBilling(req.user.tenantId, id, body.month, body.year, body.billedDays);
  }
}
