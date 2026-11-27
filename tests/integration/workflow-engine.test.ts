import { describe, it, expect } from 'vitest';

describe('Enterprise Approval Workflow Engine', () => {
  it('should transition sequential approvals through levels and prevent unauthorized skipping', () => {
    interface Step {
      level: number;
      approverRole: string;
      status: 'PENDING' | 'APPROVED' | 'REJECTED';
    }

    const workflowSteps: Step[] = [
      { level: 1, approverRole: 'DIRECT_MANAGER', status: 'PENDING' },
      { level: 2, approverRole: 'HR_MANAGER', status: 'PENDING' },
      { level: 3, approverRole: 'FINANCE_DIRECTOR', status: 'PENDING' },
    ];

    let currentLevel = 1;

    const processApproval = (actorRole: string) => {
      const activeStep = workflowSteps.find((s) => s.level === currentLevel);
      if (!activeStep) return { error: 'Workflow already completed' };
      if (activeStep.approverRole !== actorRole) {
        return { error: 'Unauthorized approver for active tier' };
      }

      activeStep.status = 'APPROVED';
      currentLevel += 1;
      return { success: true, currentLevel };
    };

    // Attempting Level 2 approval while Level 1 is pending -> Unauthorized
    expect(processApproval('HR_MANAGER')).toEqual({ error: 'Unauthorized approver for active tier' });

    // Level 1 manager approves -> advances to Level 2
    expect(processApproval('DIRECT_MANAGER')).toEqual({ success: true, currentLevel: 2 });
    expect(workflowSteps[0].status).toBe('APPROVED');

    // Level 2 HR approves -> advances to Level 3
    expect(processApproval('HR_MANAGER')).toEqual({ success: true, currentLevel: 3 });
  });

  it('should block self-approval by requester unless explicit bypass policy exists', () => {
    const requesterId = 'emp-101';
    const approverId = 'emp-101';

    const canApprove = (reqId: string, actId: string, allowSelfApproval = false) => {
      if (reqId === actId && !allowSelfApproval) {
        return false;
      }
      return true;
    };

    expect(canApprove(requesterId, approverId)).toBe(false);
  });
});
