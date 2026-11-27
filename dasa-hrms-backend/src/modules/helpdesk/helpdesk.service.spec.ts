import { Test, TestingModule } from '@nestjs/testing';
import { HelpdeskService } from './helpdesk.service';
import { PrismaService } from '../../database/prisma.service';

describe('HelpdeskService', () => {
  let service: HelpdeskService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        HelpdeskService,
        {
          provide: PrismaService,
          useValue: {},
        },
      ],
    }).compile();

    service = module.get<HelpdeskService>(HelpdeskService);
  });

  it('should return available categories with SLA timings', async () => {
    const categories = await service.getCategories();
    expect(categories.length).toBeGreaterThanOrEqual(4);
    expect(categories[0]).toHaveProperty('slaHours');
  });

  it('should list open tickets and filter by status', async () => {
    const all = await service.getTickets('tenant-1', { status: 'ALL' });
    expect(all.length).toBeGreaterThan(0);

    const open = await service.getTickets('tenant-1', { status: 'OPEN' });
    expect(open.every((t) => t.status === 'OPEN')).toBe(true);
  });

  it('should create a support ticket with generated ticket number', async () => {
    const created = await service.createTicket('tenant-1', 'emp-101', {
      categoryId: 'cat-1',
      subject: 'Discrepancy in medical allowance',
      description: 'Medical claim bills submitted last month were not reflected.',
      priority: 'HIGH',
    });

    expect(created.ticketNumber).toMatch(/^TICK-2026-\d{4}$/);
    expect(created.status).toBe('OPEN');
    expect(created.priority).toBe('HIGH');
  });
});
