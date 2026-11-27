import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';

export interface VendorAgency {
  id: string;
  code: string;
  name: string;
  pan: string;
  gstin: string;
  clraLicenseNumber: string;
  validTill: string;
  contactPerson: string;
  contactPhone: string;
  contactEmail: string;
  activeContractorsCount: number;
}

export interface ContractorProfile {
  id: string;
  contractorCode: string;
  vendorId: string;
  vendorName: string;
  fullName: string;
  primarySkill: string;
  department: string;
  dailyRate: number;
  startDate: string;
  endDate: string;
  status: 'ACTIVE' | 'COMPLETED' | 'TERMINATED';
  idProofNumber: string;
  bgvStatus: 'CLEARED' | 'PENDING' | 'FAILED';
}

@Injectable()
export class ContractorsService {
  constructor(private readonly prisma: PrismaService) {}

  private vendors: VendorAgency[] = [
    {
      id: 'ven-1',
      code: 'VEND-ADECCO',
      name: 'Adecco India Workforce Solutions',
      pan: 'AADCA1234F',
      gstin: '29AADCA1234F1Z1',
      clraLicenseNumber: 'CLRA-KA-2024-8891',
      validTill: '2027-03-31',
      contactPerson: 'Arun Kumar',
      contactPhone: '+91 98450 11223',
      contactEmail: 'arun.k@adecco.co.in',
      activeContractorsCount: 42,
    },
    {
      id: 'ven-2',
      code: 'VEND-TEAMLEASE',
      name: 'TeamLease Services Pvt Ltd',
      pan: 'AABCT9981E',
      gstin: '33AABCT9981E1Z8',
      clraLicenseNumber: 'CLRA-TN-2025-0145',
      validTill: '2027-06-30',
      contactPerson: 'Sowmya Nair',
      contactPhone: '+91 94440 88776',
      contactEmail: 'sowmya.n@teamlease.com',
      activeContractorsCount: 35,
    },
  ];

  private contractors: ContractorProfile[] = [
    {
      id: 'con-101',
      contractorCode: 'CNT-2026-001',
      vendorId: 'ven-1',
      vendorName: 'Adecco India Workforce Solutions',
      fullName: 'Ganesh Venkatraman',
      primarySkill: 'Full-Stack Node.js Developer',
      department: 'Software Engineering & AI',
      dailyRate: 3500.0,
      startDate: '2026-05-01',
      endDate: '2026-11-30',
      status: 'ACTIVE',
      idProofNumber: 'AADH-XXXX-XXXX-8912',
      bgvStatus: 'CLEARED',
    },
    {
      id: 'con-102',
      contractorCode: 'CNT-2026-002',
      vendorId: 'ven-2',
      vendorName: 'TeamLease Services Pvt Ltd',
      fullName: 'Selvaraj Murugan',
      primarySkill: 'PLC Automation Technician',
      department: 'Manufacturing & Operations',
      dailyRate: 2100.0,
      startDate: '2026-03-15',
      endDate: '2027-03-14',
      status: 'ACTIVE',
      idProofNumber: 'AADH-XXXX-XXXX-3341',
      bgvStatus: 'CLEARED',
    },
  ];

  async getVendors(tenantId: string): Promise<VendorAgency[]> {
    return this.vendors;
  }

  async getContractors(tenantId: string, filter?: { vendorId?: string; status?: string }): Promise<ContractorProfile[]> {
    return this.contractors.filter((c) => {
      if (filter?.vendorId && filter.vendorId !== 'ALL' && c.vendorId !== filter.vendorId) return false;
      if (filter?.status && filter.status !== 'ALL' && c.status !== filter.status) return false;
      return true;
    });
  }

  async createContractor(tenantId: string, data: Omit<ContractorProfile, 'id' | 'contractorCode'>) {
    const vendor = this.vendors.find((v) => v.id === data.vendorId);
    if (!vendor) throw new NotFoundException(`Vendor agency ${data.vendorId} not found.`);

    const newContractor: ContractorProfile = {
      id: `con-${Date.now()}`,
      contractorCode: `CNT-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
      vendorName: vendor.name,
      ...data,
    };

    this.contractors.push(newContractor);
    vendor.activeContractorsCount += 1;
    return newContractor;
  }

  async reconcileBilling(tenantId: string, contractorId: string, month: number, year: number, billedDays: number) {
    const contractor = this.contractors.find((c) => c.id === contractorId);
    if (!contractor) throw new NotFoundException(`Contractor ${contractorId} not found.`);

    // Simulation: standard working days = 22
    const totalWorkingDays = 22;
    if (billedDays > totalWorkingDays) {
      throw new BadRequestException(`Billed days (${billedDays}) exceeds monthly standard work days (${totalWorkingDays}).`);
    }

    const billingAmount = billedDays * contractor.dailyRate;
    const vendorGstAmount = billingAmount * 0.18; // 18% GST

    return {
      contractorId: contractor.id,
      contractorName: contractor.fullName,
      agency: contractor.vendorName,
      month,
      year,
      billedDays,
      dailyRate: contractor.dailyRate,
      basePayableAmount: billingAmount,
      gstAmount: vendorGstAmount,
      totalInvoiceValue: billingAmount + vendorGstAmount,
      status: 'VERIFIED_MATCH',
    };
  }
}
