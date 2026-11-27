import React, { useState } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { GraduationCap, Plus, BookOpen, Award } from 'lucide-react';

export const TrainingPage: React.FC = () => {
  const [courses] = useState([
    {
      id: 'c-1',
      title: 'Enterprise Cyber Defense & DPDP Act Compliance',
      category: 'Mandatory Compliance',
      duration: '4 Hours',
      enrolled: 375,
      completed: 350,
      status: 'ACTIVE',
    },
    {
      id: 'c-2',
      title: 'High-Concurrency NestJS & PostgreSQL Architecture',
      category: 'Technical Upskilling',
      duration: '12 Hours',
      enrolled: 45,
      completed: 38,
      status: 'ACTIVE',
    },
    {
      id: 'c-3',
      title: 'Factory Safety Standards & Industrial First-Aid',
      category: 'Occupational Health & Safety',
      duration: '8 Hours',
      enrolled: 98,
      completed: 98,
      status: 'COMPLETED',
    },
  ]);

  return (
    <div>
      <PageHeader
        title="Training Catalogue & Skill Matrix"
        description="Employee competency mapping, course enrollments, mandatory statutory compliance training, and certifications."
        breadcrumbs={[{ label: 'Talent Management' }, { label: 'Skill Matrix & Training' }]}
        actions={
          <Button size="sm">
            <Plus className="w-4 h-4 mr-1.5" />
            Publish Training Course
          </Button>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course.id}>
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 rounded-lg">
                <BookOpen className="w-5 h-5" />
              </div>
              <Badge variant={course.status === 'COMPLETED' ? 'success' : 'info'}>
                {course.status}
              </Badge>
            </div>

            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">{course.title}</h3>
            <p className="text-xs text-slate-500 mt-1">{course.category} • {course.duration}</p>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
              <div className="flex justify-between text-slate-500 mb-1">
                <span>Completion Rate</span>
                <span className="font-bold">{course.completed} / {course.enrolled}</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-600 h-full rounded-full"
                  style={{ width: `${(course.completed / course.enrolled) * 100}%` }}
                ></div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
