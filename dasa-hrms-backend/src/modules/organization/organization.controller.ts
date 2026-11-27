import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { OrganizationService } from './organization.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserSessionPayload } from '@dasa/hrms-contracts';

@ApiTags('Organization')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/org')
export class OrganizationController {
  constructor(private readonly orgService: OrganizationService) {}

  // --- Companies ---
  @Get('companies')
  @ApiOperation({ summary: 'List tenant legal entities' })
  async getCompanies(@CurrentUser() user: UserSessionPayload) {
    return this.orgService.getCompanies(user.tenantId);
  }

  @Post('companies')
  @ApiOperation({ summary: 'Create new legal entity' })
  async createCompany(
    @CurrentUser() user: UserSessionPayload,
    @Body() payload: any
  ) {
    return this.orgService.createCompany(user.tenantId, payload);
  }

  @Put('companies/:id')
  @ApiOperation({ summary: 'Update legal entity' })
  async updateCompany(
    @CurrentUser() user: UserSessionPayload,
    @Param('id') id: string,
    @Body() payload: any
  ) {
    return this.orgService.updateCompany(user.tenantId, id, payload);
  }

  @Delete('companies/:id')
  @ApiOperation({ summary: 'Soft delete legal entity' })
  async deleteCompany(
    @CurrentUser() user: UserSessionPayload,
    @Param('id') id: string
  ) {
    return this.orgService.deleteCompany(user.tenantId, id);
  }

  // --- Branches ---
  @Get('branches')
  @ApiOperation({ summary: 'List branches and campuses' })
  async getBranches(
    @CurrentUser() user: UserSessionPayload,
    @Query('companyId') companyId?: string
  ) {
    return this.orgService.getBranches(user.tenantId, companyId);
  }

  @Post('branches')
  @ApiOperation({ summary: 'Create new branch / office' })
  async createBranch(
    @CurrentUser() user: UserSessionPayload,
    @Body() payload: any
  ) {
    return this.orgService.createBranch(user.tenantId, payload);
  }

  @Put('branches/:id')
  @ApiOperation({ summary: 'Update branch / office' })
  async updateBranch(
    @CurrentUser() user: UserSessionPayload,
    @Param('id') id: string,
    @Body() payload: any
  ) {
    return this.orgService.updateBranch(user.tenantId, id, payload);
  }

  @Delete('branches/:id')
  @ApiOperation({ summary: 'Soft delete branch' })
  async deleteBranch(
    @CurrentUser() user: UserSessionPayload,
    @Param('id') id: string
  ) {
    return this.orgService.deleteBranch(user.tenantId, id);
  }

  // --- Departments ---
  @Get('departments')
  @ApiOperation({ summary: 'List departments with hierarchy' })
  async getDepartments(
    @CurrentUser() user: UserSessionPayload,
    @Query('companyId') companyId?: string
  ) {
    return this.orgService.getDepartments(user.tenantId, companyId);
  }

  @Post('departments')
  @ApiOperation({ summary: 'Create new department' })
  async createDepartment(
    @CurrentUser() user: UserSessionPayload,
    @Body() payload: any
  ) {
    return this.orgService.createDepartment(user.tenantId, payload);
  }

  @Put('departments/:id')
  @ApiOperation({ summary: 'Update department' })
  async updateDepartment(
    @CurrentUser() user: UserSessionPayload,
    @Param('id') id: string,
    @Body() payload: any
  ) {
    return this.orgService.updateDepartment(user.tenantId, id, payload);
  }

  @Delete('departments/:id')
  @ApiOperation({ summary: 'Soft delete department' })
  async deleteDepartment(
    @CurrentUser() user: UserSessionPayload,
    @Param('id') id: string
  ) {
    return this.orgService.deleteDepartment(user.tenantId, id);
  }

  // --- Designations ---
  @Get('designations')
  @ApiOperation({ summary: 'List job designations with seniority level' })
  async getDesignations(
    @CurrentUser() user: UserSessionPayload,
    @Query('companyId') companyId?: string
  ) {
    return this.orgService.getDesignations(user.tenantId, companyId);
  }

  @Post('designations')
  @ApiOperation({ summary: 'Create new job designation' })
  async createDesignation(
    @CurrentUser() user: UserSessionPayload,
    @Body() payload: any
  ) {
    return this.orgService.createDesignation(user.tenantId, payload);
  }

  @Put('designations/:id')
  @ApiOperation({ summary: 'Update job designation' })
  async updateDesignation(
    @CurrentUser() user: UserSessionPayload,
    @Param('id') id: string,
    @Body() payload: any
  ) {
    return this.orgService.updateDesignation(user.tenantId, id, payload);
  }

  @Delete('designations/:id')
  @ApiOperation({ summary: 'Soft delete job designation' })
  async deleteDesignation(
    @CurrentUser() user: UserSessionPayload,
    @Param('id') id: string
  ) {
    return this.orgService.deleteDesignation(user.tenantId, id);
  }
}
