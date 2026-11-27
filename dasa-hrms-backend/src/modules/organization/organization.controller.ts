import { Controller, Get, Query, UseGuards } from '@nestjs/common';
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

  @Get('companies')
  @ApiOperation({ summary: 'List tenant legal entities' })
  async getCompanies(@CurrentUser() user: UserSessionPayload) {
    return this.orgService.getCompanies(user.tenantId);
  }

  @Get('branches')
  @ApiOperation({ summary: 'List branches and campuses' })
  async getBranches(
    @CurrentUser() user: UserSessionPayload,
    @Query('companyId') companyId?: string
  ) {
    return this.orgService.getBranches(user.tenantId, companyId);
  }

  @Get('departments')
  @ApiOperation({ summary: 'List departments with hierarchy' })
  async getDepartments(
    @CurrentUser() user: UserSessionPayload,
    @Query('companyId') companyId?: string
  ) {
    return this.orgService.getDepartments(user.tenantId, companyId);
  }

  @Get('designations')
  @ApiOperation({ summary: 'List job designations with seniority level' })
  async getDesignations(
    @CurrentUser() user: UserSessionPayload,
    @Query('companyId') companyId?: string
  ) {
    return this.orgService.getDesignations(user.tenantId, companyId);
  }
}
