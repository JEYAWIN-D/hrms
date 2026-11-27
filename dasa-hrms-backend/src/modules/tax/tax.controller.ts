import { Controller, Get, Post, Body, Param, Query, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { TaxService } from './tax.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserSessionPayload } from '@dasa/hrms-contracts';

@ApiTags('Tax & Settlements')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/v1/tax')
export class TaxController {
  constructor(private readonly taxService: TaxService) {}

  @Get('declaration')
  @ApiOperation({ summary: 'Get Form 12BB tax declaration and investment proofs' })
  async getDeclaration(
    @CurrentUser() user: UserSessionPayload,
    @Query('employeeId') employeeId?: string,
    @Query('financialYear') financialYear?: string
  ) {
    const targetEmployeeId = employeeId || user.userId;
    return this.taxService.getDeclaration(user.tenantId, targetEmployeeId, financialYear);
  }

  @Post('declaration')
  @ApiOperation({ summary: 'Submit Form 12BB tax declaration' })
  async saveDeclaration(
    @CurrentUser() user: UserSessionPayload,
    @Body() payload: {
      employeeId?: string;
      financialYear: string;
      regime: string;
      items: { sectionCode: string; declaredAmount: number; proofDocumentId?: string }[];
    }
  ) {
    const targetEmployeeId = payload.employeeId || user.userId;
    return this.taxService.saveDeclaration(user.tenantId, targetEmployeeId, payload);
  }

  @Post('settlement/calculate')
  @ApiOperation({ summary: 'Compute Full & Final (F&F) separation payout and deductions' })
  async calculateSettlement(
    @CurrentUser() user: UserSessionPayload,
    @Body() payload: {
      employeeId: string;
      resignationDate: string;
      lastWorkingDate: string;
      noticePeriodServedDays: number;
    }
  ) {
    return this.taxService.calculateFullAndFinal(user.tenantId, payload.employeeId, payload);
  }
}
