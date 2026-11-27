import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

export interface TravelRequisition {
  id: string;
  travelCode: string;
  employeeId: string;
  employeeName: string;
  purpose: string;
  originCity: string;
  destinationCity: string;
  departureDate: string;
  returnDate: string;
  travelMode: 'FLIGHT' | 'TRAIN' | 'CAB' | 'SELF';
  estimatedCost: number;
  advanceRequested: number;
  advanceDisbursed: number;
  actualSettledExpense?: number;
  balanceRefundOrPayable?: number;
  status: 'SUBMITTED' | 'APPROVED' | 'BOOKED' | 'SETTLEMENT_PENDING' | 'SETTLED' | 'REJECTED';
  gradeLevel: number;
  perDiemLimit: number;
}

@Injectable()
export class TravelService {
  constructor(private readonly prisma: PrismaService) {}

  private travelRequests: TravelRequisition[] = [
    {
      id: 'trv-201',
      travelCode: 'TRV-2026-081',
      employeeId: 'emp-101',
      employeeName: 'Ananya Sharma',
      purpose: 'Client Architectural Review & Data Pipeline Deployment',
      originCity: 'Bangalore',
      destinationCity: 'Hyderabad',
      departureDate: '2026-12-05',
      returnDate: '2026-12-08',
      travelMode: 'FLIGHT',
      estimatedCost: 28000.0,
      advanceRequested: 15000.0,
      advanceDisbursed: 15000.0,
      status: 'APPROVED',
      gradeLevel: 5,
      perDiemLimit: 5000.0,
    },
    {
      id: 'trv-202',
      travelCode: 'TRV-2026-074',
      employeeId: 'emp-102',
      employeeName: 'Rajesh Varma',
      purpose: 'Plant machinery sensor calibration and safety audit',
      originCity: 'Bangalore',
      destinationCity: 'Chennai',
      departureDate: '2026-11-10',
      returnDate: '2026-11-12',
      travelMode: 'TRAIN',
      estimatedCost: 12000.0,
      advanceRequested: 8000.0,
      advanceDisbursed: 8000.0,
      actualSettledExpense: 7450.0,
      balanceRefundOrPayable: -550.0, // Employee owes 550 back
      status: 'SETTLED',
      gradeLevel: 3,
      perDiemLimit: 2500.0,
    },
  ];

  async getRequests(tenantId: string, employeeId?: string): Promise<TravelRequisition[]> {
    if (employeeId) {
      return this.travelRequests.filter((r) => r.employeeId === employeeId);
    }
    return this.travelRequests;
  }

  async createRequest(tenantId: string, data: Omit<TravelRequisition, 'id' | 'travelCode' | 'status' | 'advanceDisbursed' | 'perDiemLimit'>) {
    // Grade based per diem calculation
    const perDiemLimit = data.gradeLevel >= 5 ? 5000.0 : data.gradeLevel >= 3 ? 3500.0 : 2500.0;

    const newRequest: TravelRequisition = {
      id: `trv-${Date.now()}`,
      travelCode: `TRV-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      status: 'SUBMITTED',
      advanceDisbursed: 0,
      perDiemLimit,
      ...data,
    };

    this.travelRequests.push(newRequest);
    return newRequest;
  }

  async approveRequest(requestId: string, approverId: string) {
    const req = this.travelRequests.find((r) => r.id === requestId);
    if (!req) throw new NotFoundException(`Travel requisition ${requestId} not found.`);

    req.status = 'APPROVED';
    req.advanceDisbursed = req.advanceRequested;
    return req;
  }

  async settleExpense(requestId: string, actualExpense: number, bills: string[]) {
    const req = this.travelRequests.find((r) => r.id === requestId);
    if (!req) throw new NotFoundException(`Travel requisition ${requestId} not found.`);

    if (req.status !== 'APPROVED' && req.status !== 'BOOKED' && req.status !== 'SETTLEMENT_PENDING') {
      throw new BadRequestException(`Cannot settle travel request with status ${req.status}`);
    }

    req.actualSettledExpense = actualExpense;
    // Difference: Actual - Advance. If positive, company reimburses. If negative, employee refunds company.
    req.balanceRefundOrPayable = actualExpense - req.advanceDisbursed;
    req.status = 'SETTLED';

    return {
      travelCode: req.travelCode,
      advanceDisbursed: req.advanceDisbursed,
      actualExpense,
      balanceRefundOrPayable: req.balanceRefundOrPayable,
      status: req.status,
      settlementType: req.balanceRefundOrPayable >= 0 ? 'PAYABLE_TO_EMPLOYEE' : 'REFUND_TO_COMPANY',
    };
  }
}
