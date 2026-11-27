import { Injectable, NotFoundException } from '@nestjs/common';

export interface LetterTemplate {
  key: string;
  title: string;
  category: 'RECRUITMENT' | 'LIFECYCLE' | 'SEPARATION';
  contentTemplate: string;
}

@Injectable()
export class LettersService {
  private templates: LetterTemplate[] = [
    {
      key: 'OFFER_LETTER',
      title: 'Formal Employment Offer Letter',
      category: 'RECRUITMENT',
      contentTemplate: `Dear {{candidate_name}},\n\nOn behalf of {{company_name}}, we are delighted to offer you the position of {{designation}} based at our {{branch_city}} campus.\n\nYour annual Cost to Company (CTC) will be ₹ {{ctc_annual}} payable in accordance with the standard monthly payroll practices of the company. Your anticipated date of joining is {{joining_date}}.\n\nPlease sign and return the duplicate copy of this offer within 3 business days.\n\nWarm regards,\nHead of Human Resources\n{{company_name}}`,
    },
    {
      key: 'CONFIRMATION_LETTER',
      title: 'Probation Confirmation Letter',
      category: 'LIFECYCLE',
      contentTemplate: `Dear {{employee_name}},\n\nConsequent to your performance review during your probation tenure, we are pleased to confirm your appointment as a permanent employee in the role of {{designation}} with effect from {{confirmation_date}}.\n\nAll other terms and conditions of your employment contract remain unchanged.\n\nCongratulations and best wishes for a rewarding career with {{company_name}}.\n\nSincerely,\nDirector of Talent & Culture\n{{company_name}}`,
    },
    {
      key: 'RELIEVING_LETTER',
      title: 'Relieving & Experience Certificate',
      category: 'SEPARATION',
      contentTemplate: `TO WHOMSOEVER IT MAY CONCERN\n\nThis is to certify that {{employee_name}} (Employee Code: {{employee_number}}) was employed with {{company_name}} from {{joining_date}} to {{exit_date}}.\n\nAt the time of departure, they were designated as {{designation}}. During their tenure, their conduct and performance were found to be satisfactory, and all company property and financial dues have been settled.\n\nWe wish them all success in their future endeavors.\n\nAuthorized Signatory\n{{company_name}}`,
    },
  ];

  async getTemplates() {
    return this.templates;
  }

  async generateLetter(templateKey: string, variables: Record<string, string>) {
    const tpl = this.templates.find((t) => t.key === templateKey);
    if (!tpl) throw new NotFoundException(`Letter template ${templateKey} not found.`);

    let rendered = tpl.contentTemplate;
    Object.entries(variables).forEach(([k, v]) => {
      const regex = new RegExp(`{{${k}}}`, 'g');
      rendered = rendered.replace(regex, v);
    });

    return {
      templateKey,
      title: tpl.title,
      renderedText: rendered,
      pdfUrl: `https://mock-letters.local.dasa/download/${templateKey}_${Date.now()}.pdf`,
    };
  }
}
