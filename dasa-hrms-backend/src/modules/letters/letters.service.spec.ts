import { Test, TestingModule } from '@nestjs/testing';
import { LettersService } from './letters.service';
import { NotFoundException } from '@nestjs/common';

describe('LettersService', () => {
  let service: LettersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LettersService],
    }).compile();

    service = module.get<LettersService>(LettersService);
  });

  it('should return all standard letter templates', async () => {
    const templates = await service.getTemplates();
    expect(templates.length).toBeGreaterThanOrEqual(3);
    const keys = templates.map((t) => t.key);
    expect(keys).toContain('OFFER_LETTER');
    expect(keys).toContain('CONFIRMATION_LETTER');
    expect(keys).toContain('RELIEVING_LETTER');
  });

  it('should interpolate placeholders correctly in offer letter', async () => {
    const res = await service.generateLetter('OFFER_LETTER', {
      candidate_name: 'Rahul Varma',
      company_name: 'Dasa Technologies',
      designation: 'Senior Lead Architect',
      branch_city: 'Bangalore',
      ctc_annual: '36,00,000',
      joining_date: '2026-12-01',
    });

    expect(res.templateKey).toBe('OFFER_LETTER');
    expect(res.renderedText).toContain('Dear Rahul Varma');
    expect(res.renderedText).toContain('Senior Lead Architect');
    expect(res.renderedText).toContain('₹ 36,00,000');
    expect(res.pdfUrl).toBeDefined();
  });

  it('should throw NotFoundException for unknown template key', async () => {
    await expect(service.generateLetter('INVALID_KEY', {})).rejects.toThrow(
      NotFoundException
    );
  });
});
