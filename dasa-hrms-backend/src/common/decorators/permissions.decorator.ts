import { SetMetadata } from '@nestjs/common';
import { PermissionCode } from '@dasa/hrms-contracts';

export const PERMISSIONS_KEY = 'permissions';
export const RequirePermissions = (...permissions: PermissionCode[]) =>
  SetMetadata(PERMISSIONS_KEY, permissions);
export const Permissions = RequirePermissions;
