import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

export interface HelpdeskTicketItem {
  id: string;
  ticketNumber: string;
  category: string;
  subject: string;
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: 'OPEN' | 'IN_PROGRESS' | 'WAITING_ON_EMPLOYEE' | 'RESOLVED' | 'CLOSED';
  employeeName: string;
  employeeEmail: string;
  assignedAgent?: string;
  slaBreachHours: number;
  createdAt: string;
  resolvedAt?: string;
}

@Injectable()
export class HelpdeskService {
  private readonly logger = new Logger(HelpdeskService.name);

  constructor(private readonly prisma: PrismaService) {}

  async getCategories() {
    return [
      { id: 'cat-1', name: 'Payroll & Compensation', slaHours: 24, description: 'Salary slips, tax deductions, bonuses, bank changes' },
      { id: 'cat-2', name: 'Leave & Attendance Regularization', slaHours: 12, description: 'Missed punches, leave balance discrepancies, comp off' },
      { id: 'cat-3', name: 'Benefits & Health Insurance', slaHours: 48, description: 'Mediclaim addition, TPA claims, ESI card' },
      { id: 'cat-4', name: 'IT Assets & Hardware Provisioning', slaHours: 8, description: 'Laptops, monitors, VPN access, software licenses' },
      { id: 'cat-5', name: 'Letters & Employment Verification', slaHours: 24, description: 'Address proof letter, visa support letter, bonafide' },
      { id: 'cat-6', name: 'Ethics & Workplace Grievance', slaHours: 4, description: 'Confidential HR escalation, POSH, workplace policies' },
    ];
  }

  async getTickets(tenantId: string, filter?: { status?: string; priority?: string }) {
    // In-memory / DB query return
    const mockTickets: HelpdeskTicketItem[] = [
      {
        id: 'tick-101',
        ticketNumber: 'TICK-2026-0891',
        category: 'Payroll & Compensation',
        subject: 'Tax deduction disparity on special allowance for October',
        description: 'TDS seems higher than projected in Form 12BB declaration worksheet.',
        priority: 'HIGH',
        status: 'IN_PROGRESS',
        employeeName: 'Ananya Sharma',
        employeeEmail: 'ananya.sharma@dasatech.com',
        assignedAgent: 'Sunil Rao (Payroll Lead)',
        slaBreachHours: 14,
        createdAt: '2026-11-26T10:30:00Z',
      },
      {
        id: 'tick-102',
        ticketNumber: 'TICK-2026-0904',
        category: 'Letters & Employment Verification',
        subject: 'Bonafide employment certificate for Schengen visa application',
        description: 'Travel dates starting December 20. Need letter with round seal.',
        priority: 'MEDIUM',
        status: 'OPEN',
        employeeName: 'Vikramaditya Rathore',
        employeeEmail: 'vikram.rathore@dasatech.com',
        slaBreachHours: 22,
        createdAt: '2026-11-27T08:15:00Z',
      },
      {
        id: 'tick-103',
        ticketNumber: 'TICK-2026-0850',
        category: 'IT Assets & Hardware Provisioning',
        subject: 'Second monitor requisition for Bangalore campus desk',
        description: 'Approved by reporting manager for multi-screen system design.',
        priority: 'LOW',
        status: 'RESOLVED',
        employeeName: 'Priya Sundaram',
        employeeEmail: 'priya.sundaram@dasatech.com',
        assignedAgent: 'Kiran Kumar (IT Ops)',
        slaBreachHours: 0,
        createdAt: '2026-11-24T14:00:00Z',
        resolvedAt: '2026-11-25T11:30:00Z',
      },
    ];

    if (filter?.status && filter.status !== 'ALL') {
      return mockTickets.filter((t) => t.status === filter.status);
    }

    return mockTickets;
  }

  async createTicket(
    tenantId: string,
    employeeId: string,
    data: { categoryId: string; subject: string; description: string; priority?: string }
  ) {
    const ticketNumber = `TICK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newTicket: HelpdeskTicketItem = {
      id: `tick-${Date.now()}`,
      ticketNumber,
      category: data.categoryId,
      subject: data.subject,
      description: data.description,
      priority: (data.priority as any) || 'MEDIUM',
      status: 'OPEN',
      employeeName: 'Authenticated Employee',
      employeeEmail: 'employee@dasatech.com',
      slaBreachHours: 24,
      createdAt: new Date().toISOString(),
    };

    this.logger.log(`Created helpdesk ticket ${ticketNumber}`);
    return newTicket;
  }

  async resolveTicket(tenantId: string, ticketId: string, agentUserId: string, resolutionNotes?: string) {
    return {
      ticketId,
      status: 'RESOLVED',
      resolvedBy: agentUserId,
      resolutionNotes: resolutionNotes || 'Issue addressed and resolved with employee verification.',
      resolvedAt: new Date().toISOString(),
    };
  }
}
