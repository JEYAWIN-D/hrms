import { Controller, Get, Post, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ReportsService } from './reports.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserSessionPayload } from '@dasa/hrms-contracts';

@ApiTags('Reports')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('catalog')
  @ApiOperation({ summary: 'List standard enterprise report templates' })
  async getCatalog() {
    return this.reportsService.getStandardReportsCatalog();
  }

  @Post('execute')
  @ApiOperation({ summary: 'Execute standard or custom report and receive data or CSV' })
  async execute(
    @CurrentUser() user: UserSessionPayload,
    @Body() payload: { reportKey: string; params?: Record<string, any>; format?: 'JSON' | 'CSV' }
  ) {
    return this.reportsService.executeReport(
      user.tenantId,
      payload.reportKey,
      payload.params,
      payload.format || 'JSON'
    );
  }
}
