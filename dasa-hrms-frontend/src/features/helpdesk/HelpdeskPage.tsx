import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { Input } from '../../components/ui/Input';
import {
  LifeBuoy,
  PlusCircle,
  MessageSquare,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Send,
  User,
  Filter,
} from 'lucide-react';

export const HelpdeskPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [isNewTicketOpen, setIsNewTicketOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<any | null>(null);

  const [tickets, setTickets] = useState([
    {
      id: 'tick-101',
      ticketNumber: 'TICK-2026-0891',
      category: 'Payroll & Compensation',
      subject: 'Tax deduction disparity on special allowance for October',
      description: 'TDS seems higher than projected in Form 12BB declaration worksheet. Kindly explain the slab variance.',
      priority: 'HIGH',
      status: 'IN_PROGRESS',
      employeeName: 'Ananya Sharma',
      assignedAgent: 'Sunil Rao (Payroll Lead)',
      slaRemaining: '14 hrs',
      createdAt: '2026-11-26 10:30 AM',
      replies: [
        {
          author: 'Ananya Sharma',
          role: 'Employee',
          time: 'Yesterday, 10:30 AM',
          message: 'TDS seems higher than projected in Form 12BB declaration worksheet. Kindly explain the slab variance.',
        },
        {
          author: 'Sunil Rao',
          role: 'HR Support',
          time: 'Yesterday, 02:15 PM',
          message: 'Hello Ananya, we reviewed your declaration. Section 80C proof documents are pending verification, hence TDS was projected under standard slab. Once approved, the difference will adjust in November payroll.',
        },
      ],
    },
    {
      id: 'tick-102',
      ticketNumber: 'TICK-2026-0904',
      category: 'Letters & Verification',
      subject: 'Bonafide employment certificate for Schengen visa application',
      description: 'Travel dates starting December 20. Need official signed letter with round seal.',
      priority: 'MEDIUM',
      status: 'OPEN',
      employeeName: 'Vikramaditya Rathore',
      assignedAgent: 'Unassigned',
      slaRemaining: '22 hrs',
      createdAt: 'Today, 08:15 AM',
      replies: [],
    },
  ]);

  const [newTicketForm, setNewTicketForm] = useState({
    category: 'Payroll & Compensation',
    subject: '',
    description: '',
    priority: 'MEDIUM',
  });

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    const newT = {
      id: `tick-${Date.now()}`,
      ticketNumber: `TICK-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      category: newTicketForm.category,
      subject: newTicketForm.subject,
      description: newTicketForm.description,
      priority: newTicketForm.priority,
      status: 'OPEN',
      employeeName: 'Current User',
      assignedAgent: 'Pending Triage',
      slaRemaining: '24 hrs',
      createdAt: 'Just now',
      replies: [],
    };
    setTickets((prev) => [newT, ...prev]);
    setIsNewTicketOpen(false);
  };

  return (
    <div>
      <PageHeader
        title="HR Helpdesk & Employee Support Cases"
        description="Zoho People-style HR support desk with automated category routing, SLA countdown timers, threaded employee queries, canned replies, and satisfaction metrics."
        breadcrumbs={[{ label: 'Help & Services' }, { label: 'HR Helpdesk' }]}
        actions={
          <Button size="sm" onClick={() => setIsNewTicketOpen(true)}>
            <PlusCircle className="w-4 h-4 mr-1.5" />
            Raise Support Ticket
          </Button>
        }
      />

      {/* SLA Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="p-4">
          <div className="text-xs text-slate-500 font-medium">Open Support Tickets</div>
          <div className="text-xl font-bold text-slate-800 dark:text-slate-100 mt-1">12 Cases</div>
          <div className="text-[11px] text-amber-600 mt-0.5">3 high priority</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs text-slate-500 font-medium">Average First Response Time</div>
          <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">1.4 Hours</div>
          <div className="text-[11px] text-slate-400 mt-0.5">SLA Target: &lt; 4 hrs</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs text-slate-500 font-medium">Average Resolution Time</div>
          <div className="text-xl font-bold text-slate-800 dark:text-slate-100 mt-1">16.8 Hours</div>
          <div className="text-[11px] text-slate-400 mt-0.5">SLA Target: &lt; 24 hrs</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs text-slate-500 font-medium">CSAT Satisfaction Score</div>
          <div className="text-xl font-bold text-primary-600 dark:text-primary-400 mt-1">4.9 / 5.0</div>
          <div className="text-[11px] text-emerald-600 mt-0.5">98.2% positive feedback</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tickets List */}
        <div className="lg:col-span-2 space-y-4">
          {tickets.map((ticket) => (
            <Card
              key={ticket.id}
              className={`p-4 cursor-pointer transition-all hover:border-primary-400 ${
                selectedTicket?.id === ticket.id ? 'border-primary-500 bg-primary-50/20' : ''
              }`}
              onClick={() => setSelectedTicket(ticket)}
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs font-bold text-primary-600 dark:text-primary-400">
                      {ticket.ticketNumber}
                    </span>
                    <Badge variant={ticket.priority === 'HIGH' ? 'danger' : 'neutral'}>
                      {ticket.priority}
                    </Badge>
                    <span className="text-[11px] text-slate-400">• {ticket.category}</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {ticket.subject}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
                    {ticket.description}
                  </p>
                </div>
                <div className="text-right">
                  <Badge variant={ticket.status === 'IN_PROGRESS' ? 'info' : 'warning'}>
                    {ticket.status}
                  </Badge>
                  <div className="text-[10px] text-amber-600 dark:text-amber-400 mt-1 flex items-center justify-end">
                    <Clock className="w-3 h-3 mr-1" />
                    SLA: {ticket.slaRemaining}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Selected Ticket Conversation Drawer / View */}
        <div>
          {selectedTicket ? (
            <Card className="p-4 space-y-4">
              <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
                <div className="text-xs font-mono font-bold text-primary-600">{selectedTicket.ticketNumber}</div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100 mt-0.5">{selectedTicket.subject}</h4>
                <div className="text-xs text-slate-500 mt-1">Assignee: {selectedTicket.assignedAgent}</div>
              </div>

              {/* Thread */}
              <div className="space-y-3 max-h-80 overflow-y-auto">
                {selectedTicket.replies?.map((rep: any, idx: number) => (
                  <div key={idx} className="p-2.5 bg-slate-50 dark:bg-slate-850 rounded-lg text-xs space-y-1">
                    <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-300">
                      <span>{rep.author} ({rep.role})</span>
                      <span className="text-[10px] text-slate-400 font-normal">{rep.time}</span>
                    </div>
                    <div className="text-slate-600 dark:text-slate-400">{rep.message}</div>
                  </div>
                ))}
              </div>

              {/* Reply Box */}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex gap-2">
                <input
                  type="text"
                  placeholder="Type an update or resolution reply..."
                  className="flex-1 px-3 py-1.5 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-lg text-xs"
                />
                <Button size="sm">
                  <Send className="w-3.5 h-3.5" />
                </Button>
              </div>
            </Card>
          ) : (
            <Card className="p-8 text-center text-slate-400 text-xs">
              <MessageSquare className="w-8 h-8 mx-auto mb-2 text-slate-300 dark:text-slate-700" />
              Select a ticket from the list to view full conversation history and respond.
            </Card>
          )}
        </div>
      </div>

      {/* New Ticket Modal */}
      {isNewTicketOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="max-w-md w-full p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center">
              <LifeBuoy className="w-4 h-4 mr-2 text-primary-500" />
              Raise Support Ticket
            </h3>
            <form onSubmit={handleCreateTicket} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Support Category *
                </label>
                <select
                  value={newTicketForm.category}
                  onChange={(e) => setNewTicketForm((prev) => ({ ...prev, category: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-lg text-xs"
                >
                  <option value="Payroll & Compensation">Payroll & Compensation (SLA: 24h)</option>
                  <option value="Leave & Attendance">Leave & Attendance (SLA: 12h)</option>
                  <option value="Benefits & Insurance">Benefits & Health Insurance (SLA: 48h)</option>
                  <option value="IT Assets">IT Assets & Hardware (SLA: 8h)</option>
                  <option value="Letters & Verification">Letters & Verification (SLA: 24h)</option>
                </select>
              </div>

              <Input
                label="Subject Summary *"
                value={newTicketForm.subject}
                onChange={(e) => setNewTicketForm((prev) => ({ ...prev, subject: e.target.value }))}
                placeholder="e.g. October payslip tax clarification"
              />

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Description & Context *
                </label>
                <textarea
                  rows={4}
                  value={newTicketForm.description}
                  onChange={(e) => setNewTicketForm((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Provide detailed explanation..."
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-750 rounded-lg text-xs"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-3 border-t border-slate-200 dark:border-slate-800">
                <Button variant="outline" size="sm" type="button" onClick={() => setIsNewTicketOpen(false)}>
                  Cancel
                </Button>
                <Button size="sm" type="submit" disabled={!newTicketForm.subject || !newTicketForm.description}>
                  Submit Ticket
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
};
