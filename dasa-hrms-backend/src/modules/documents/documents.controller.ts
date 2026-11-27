import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { DocumentsService } from './documents.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { PermissionsGuard } from '../../common/guards/permissions.guard';
import { Permissions } from '../../common/decorators/permissions.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserSessionPayload, PERMISSIONS } from '@dasa/hrms-contracts';

@ApiTags('Documents')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard, PermissionsGuard)
@Controller('api/v1/documents')
export class DocumentsController {
  constructor(private readonly documentsService: DocumentsService) {}

  @Get('verification-queue')
  @Permissions(PERMISSIONS.DOCUMENT_VERIFY, PERMISSIONS.DOCUMENT_VIEW_CONFIDENTIAL)
  @ApiOperation({ summary: 'Get document verification worklist' })
  async getQueue(
    @CurrentUser() user: UserSessionPayload,
    @Query('status') status?: string,
    @Query('departmentId') departmentId?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number
  ) {
    return this.documentsService.getVerificationQueue(user.tenantId, {
      status,
      departmentId,
      page,
      limit,
    });
  }

  @Post(':id/verify')
  @Permissions(PERMISSIONS.DOCUMENT_VERIFY)
  @ApiOperation({ summary: 'Approve or reject employee document with reason' })
  async verify(
    @CurrentUser() user: UserSessionPayload,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: { status: 'VERIFIED' | 'REJECTED'; rejectionReason?: string }
  ) {
    return this.documentsService.verify(user.tenantId, id, dto, user.userId);
  }

  @Get('expiring')
  @Permissions(PERMISSIONS.DOCUMENT_VERIFY, PERMISSIONS.DOCUMENT_VIEW_CONFIDENTIAL)
  @ApiOperation({ summary: 'Track documents expiring within specified days' })
  async getExpiring(
    @CurrentUser() user: UserSessionPayload,
    @Query('days') days?: number
  ) {
    return this.documentsService.getExpiring(user.tenantId, days || 60);
  }

  @Post('upload')
  @Permissions(PERMISSIONS.DOCUMENT_UPLOAD_SELF, PERMISSIONS.DOCUMENT_UPLOAD_ANY)
  @ApiOperation({ summary: 'Initiate document upload and receive pre-signed URL' })
  async upload(
    @CurrentUser() user: UserSessionPayload,
    @Body() payload: {
      employeeId: string;
      documentType: string;
      fileName: string;
      fileSize: number;
      mimeType: string;
      expiryDate?: string;
    }
  ) {
    return this.documentsService.uploadMetadata(user.tenantId, payload.employeeId, payload);
  }
}
