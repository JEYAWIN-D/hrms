import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PerformanceService } from './performance.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserSessionPayload } from '@dasa/hrms-contracts';

@ApiTags('Performance & OKRs')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/performance')
export class PerformanceController {
  constructor(private readonly perfService: PerformanceService) {}

  @Get('cycles')
  @ApiOperation({ summary: 'List active and historical appraisal cycles' })
  async getCycles() {
    return this.perfService.getCycles();
  }

  @Get('okrs')
  @ApiOperation({ summary: 'Get strategic OKRs and KPI progress' })
  async getOkrs(
    @CurrentUser() user: UserSessionPayload,
    @Query('employeeId') employeeId?: string
  ) {
    const targetId = employeeId || user.userId;
    return this.perfService.getOkrs(targetId);
  }
}
