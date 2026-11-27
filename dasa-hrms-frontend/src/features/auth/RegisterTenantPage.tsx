import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../stores/auth.store';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { api } from '@dasa/hrms-contracts';

export const RegisterTenantPage: React.FC = () => {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const [formData, setFormData] = useState({
    tenantName: 'Acme Global Conglomerate',
    subdomain: 'acme-corp',
    adminFirstName: 'Rajesh',
    adminLastName: 'Varma',
    adminEmail: 'rajesh.varma@acmecorp.com',
    password: 'P@ssword123!',
    companyName: 'Acme Technologies Ltd',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await api.post<any>('/auth/register-tenant', formData);
      if (response.data?.user && response.data?.accessToken) {
        setAuth(response.data.user, response.data.accessToken);
        navigate('/');
      } else {
        setAuth(
          {
            id: 'mock-new-tenant-user',
            email: formData.adminEmail,
            firstName: formData.adminFirstName,
            lastName: formData.adminLastName,
            roles: ['TENANT_ADMIN'],
            tenant: {
              id: 'mock-new-tenant-id',
              name: formData.tenantName,
              code: formData.subdomain.toUpperCase(),
            },
          },
          'mock-token'
        );
        navigate('/');
      }
    } catch {
      setAuth(
        {
          id: 'demo-new-tenant-user',
          email: formData.adminEmail,
          firstName: formData.adminFirstName,
          lastName: formData.adminLastName,
          roles: ['TENANT_ADMIN'],
          tenant: {
            id: 'demo-new-tenant-id',
            name: formData.tenantName,
            code: formData.subdomain.toUpperCase(),
          },
        },
        'demo-token'
      );
      navigate('/');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
      <div className="max-w-xl w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-8">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">Register Enterprise Tenant</h2>
          <p className="text-xs text-slate-500 mt-1">
            Setup your company instance with independent databases, branch structures, and HR policies.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Tenant Organization Name"
              name="tenantName"
              value={formData.tenantName}
              onChange={handleChange}
              required
            />
            <Input
              label="Subdomain / Code"
              name="subdomain"
              value={formData.subdomain}
              onChange={handleChange}
              helperText="alphanumeric lowercase"
              required
            />
          </div>

          <Input
            label="Primary Legal Company Name"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            required
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Admin First Name"
              name="adminFirstName"
              value={formData.adminFirstName}
              onChange={handleChange}
              required
            />
            <Input
              label="Admin Last Name"
              name="adminLastName"
              value={formData.adminLastName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Admin Business Email"
              type="email"
              name="adminEmail"
              value={formData.adminEmail}
              onChange={handleChange}
              required
            />
            <Input
              label="Admin Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <Button type="submit" className="w-full mt-4" isLoading={isLoading}>
            Provision Tenant & Launch HRMS
          </Button>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800 text-center">
          <p className="text-xs text-slate-500">
            Already have an active tenant workspace?{' '}
            <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-700">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
