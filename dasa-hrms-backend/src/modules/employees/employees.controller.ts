import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { EmployeesService } from './employees.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { UpdateEmployeeDto } from './dto/update-employee.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { PermissionsGuard } from '../../common/guards/permissions.guard';
import { Permissions } from '../../common/decorators/permissions.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserSessionPayload, PERMISSIONS } from '@dasa/hrms-contracts';

@ApiTags('Employees')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard, PermissionsGuard)
@Controller('api/v1/employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Post()
  @Permissions(PERMISSIONS.EMPLOYEE_CREATE)
  @ApiOperation({ summary: 'Create new employee via 9-step onboarding wizard' })
  @ApiResponse({ status: 201, description: 'Employee created successfully' })
  async create(
    @CurrentUser() user: UserSessionPayload,
    @Body() dto: CreateEmployeeDto
  ) {
    return this.employeesService.create(user.tenantId, dto, user.userId);
  }

  @Get()
  @Permissions(PERMISSIONS.EMPLOYEE_READ_ALL, PERMISSIONS.EMPLOYEE_READ_TEAM)
  @ApiOperation({ summary: 'List employees with search, filters and pagination' })
  async findAll(
    @CurrentUser() user: UserSessionPayload,
    @Query('search') search?: string,
    @Query('departmentId') departmentId?: string,
    @Query('branchId') branchId?: string,
    @Query('status') status?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number
  ) {
    return this.employeesService.findAll(user.tenantId, {
      search,
      departmentId,
      branchId,
      status,
      page,
      limit,
    });
  }

  @Get(':id')
  @Permissions(PERMISSIONS.EMPLOYEE_READ_ALL, PERMISSIONS.EMPLOYEE_READ_TEAM, PERMISSIONS.EMPLOYEE_READ_SELF)
  @ApiOperation({ summary: 'Get comprehensive 360 employee profile details' })
  async findOne(
    @CurrentUser() user: UserSessionPayload,
    @Param('id', ParseUUIDPipe) id: string
  ) {
    return this.employeesService.findById(user.tenantId, id);
  }

  @Put(':id')
  @Permissions(PERMISSIONS.EMPLOYEE_UPDATE_GENERAL, PERMISSIONS.EMPLOYEE_UPDATE_SENSITIVE)
  @ApiOperation({ summary: 'Update employee record' })
  async update(
    @CurrentUser() user: UserSessionPayload,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateEmployeeDto
  ) {
    return this.employeesService.update(user.tenantId, id, dto, user.userId);
  }

  @Delete(':id')
  @Permissions(PERMISSIONS.EMPLOYEE_ARCHIVE, PERMISSIONS.EMPLOYEE_DELETE)
  @ApiOperation({ summary: 'Soft-delete / archive employee record' })
  async remove(
    @CurrentUser() user: UserSessionPayload,
    @Param('id', ParseUUIDPipe) id: string,
    @Query('reason') reason?: string
  ) {
    return this.employeesService.archive(user.tenantId, id, reason, user.userId);
  }
}
