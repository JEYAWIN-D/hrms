import { createParamDecorator, ExecutionContext, UnauthorizedException } from '@nestjs/common';

export const CurrentTenant = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;
    if (user && user.tenantId) {
      return user.tenantId;
    }
    // Check fallback header for unauthenticated public tenant resolution (e.g. login/register)
    const tenantHeader = request.headers['x-tenant-id'];
    if (tenantHeader) {
      return tenantHeader as string;
    }
    throw new UnauthorizedException('Tenant context could not be resolved');
  }
);
