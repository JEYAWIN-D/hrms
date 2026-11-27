import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import {
  FileText,
  Download,
  Copy,
  Printer,
  Sparkles,
  CheckCircle2,
  Building,
  UserCheck,
} from 'lucide-react';

export const LetterGeneratorPage: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState('OFFER_LETTER');
  const [variables, setVariables] = useState({
    candidate_name: 'Rahul Iyer',
    employee_name: 'Rahul Iyer',
    employee_number: 'EMP-2026-104',
    company_name: 'Dasa Technologies India Pvt Ltd',
    designation: 'Lead Software Engineer',
    branch_city: 'Bangalore HQ',
    ctc_annual: '18,00,000.00',
    joining_date: '2026-12-01',
    confirmation_date: '2027-06-01',
    exit_date: '2028-12-31',
  });

  const [previewContent, setPreviewContent] = useState('');

  const templates = [
    { key: 'OFFER_LETTER', title: 'Formal Offer Letter', category: 'Recruitment' },
    { key: 'APPOINTMENT_LETTER', title: 'Appointment Letter', category: 'Onboarding' },
    { key: 'CONFIRMATION_LETTER', title: 'Probation Confirmation Letter', category: 'Lifecycle' },
    { key: 'PROMOTION_LETTER', title: 'Promotion & Salary Increment', category: 'Appraisal' },
    { key: 'RELIEVING_LETTER', title: 'Relieving & Experience Certificate', category: 'Separation' },
  ];

  const handleGenerate = () => {
    let tplText = '';
    if (selectedTemplate === 'OFFER_LETTER') {
      tplText = `Dear ${variables.candidate_name},\n\nOn behalf of ${variables.company_name}, we are delighted to offer you the position of ${variables.designation} based at our ${variables.branch_city} campus.\n\nYour annual Cost to Company (CTC) will be ₹ ${variables.ctc_annual} payable in accordance with the standard monthly payroll practices of the company. Your anticipated date of joining is ${variables.joining_date}.\n\nPlease sign and return the duplicate copy of this offer letter within 3 business days.\n\nWarm regards,\nHead of Human Resources\n${variables.company_name}`;
    } else if (selectedTemplate === 'CONFIRMATION_LETTER') {
      tplText = `Dear ${variables.employee_name},\n\nConsequent to your performance review during your probation tenure, we are pleased to confirm your appointment as a permanent employee in the role of ${variables.designation} with effect from ${variables.confirmation_date}.\n\nAll other terms and conditions of your employment contract remain unchanged.\n\nCongratulations and best wishes for a rewarding career with ${variables.company_name}.\n\nSincerely,\nDirector of Talent & Culture\n${variables.company_name}`;
    } else {
      tplText = `TO WHOMSOEVER IT MAY CONCERN\n\nThis is to certify that ${variables.employee_name} (Employee Code: ${variables.employee_number}) was employed with ${variables.company_name} from ${variables.joining_date} to ${variables.exit_date}.\n\nAt the time of departure, they were designated as ${variables.designation}. During their tenure, their conduct and performance were found to be satisfactory, and all company property and financial dues have been settled.\n\nWe wish them all success in their future endeavors.\n\nAuthorized Signatory\n${variables.company_name}`;
    }
    setPreviewContent(tplText);
  };

  return (
    <div>
      <PageHeader
        title="HR Letter Generator & Digital Template Studio"
        description="Dynamic template engine with merge fields for offer letters, appointment letters, probation confirmations, promotion letters, and relieving certificates with digital signature integration."
        breadcrumbs={[{ label: 'Core HR', href: '/employees' }, { label: 'Letter Generator' }]}
        actions={
          <Button size="sm" onClick={handleGenerate}>
            <Sparkles className="w-4 h-4 mr-1.5" />
            Generate Preview
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Template Selector & Variable Inputs */}
        <div className="space-y-4">
          <Card className="p-4 space-y-3">
            <h3 className="text-xs font-bold text-slate-800 dark:text-slate-100 flex items-center">
              <FileText className="w-4 h-4 mr-1.5 text-primary-500" />
              Select Template
            </h3>
            <div className="space-y-1.5">
              {templates.map((tpl) => (
                <button
                  key={tpl.key}
                  onClick={() => {
                    setSelectedTemplate(tpl.key);
                    setPreviewContent('');
                  }}
                  className={`w-full text-left p-2.5 rounded-lg text-xs font-medium transition-all ${
                    selectedTemplate === tpl.key
                      ? 'bg-primary-50 dark:bg-primary-950/40 text-primary-600 dark:text-primary-400 border border-primary-300 dark:border-primary-800'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-400 border border-transparent'
                  }`}
                >
                  <div className="font-bold">{tpl.title}</div>
                  <div className="text-[10px] text-slate-400">{tpl.category}</div>
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-4 space-y-3">
            <h3 className="text-xs font-bold text-slate-800 dark:text-slate-100">
              Merge Variables
            </h3>
            <Input
              label="Candidate / Employee Name"
              value={variables.candidate_name}
              onChange={(e) =>
                setVariables((prev) => ({ ...prev, candidate_name: e.target.value, employee_name: e.target.value }))
              }
            />
            <Input
              label="Role Designation"
              value={variables.designation}
              onChange={(e) => setVariables((prev) => ({ ...prev, designation: e.target.value }))}
            />
            <Input
              label="Annual CTC (₹)"
              value={variables.ctc_annual}
              onChange={(e) => setVariables((prev) => ({ ...prev, ctc_annual: e.target.value }))}
            />
            <Input
              label="Date of Joining"
              type="date"
              value={variables.joining_date}
              onChange={(e) => setVariables((prev) => ({ ...prev, joining_date: e.target.value }))}
            />
          </Card>
        </div>

        {/* Live Document Preview */}
        <div className="lg:col-span-2">
          <Card className="p-6 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-4">
                <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                  Document Preview (A4 Letterhead Standard)
                </div>
                {previewContent && (
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="text-xs h-7">
                      <Download className="w-3.5 h-3.5 mr-1" />
                      Download PDF
                    </Button>
                    <Button variant="outline" size="sm" className="text-xs h-7">
                      <Printer className="w-3.5 h-3.5 mr-1" />
                      Print
                    </Button>
                  </div>
                )}
              </div>

              {previewContent ? (
                <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-inner font-serif text-xs leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line">
                  {previewContent}
                </div>
              ) : (
                <div className="p-12 text-center text-slate-400 text-xs">
                  <FileText className="w-10 h-10 mx-auto mb-2 text-slate-300 dark:text-slate-700" />
                  Click "Generate Preview" to render the personalized letter with live merge fields.
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
