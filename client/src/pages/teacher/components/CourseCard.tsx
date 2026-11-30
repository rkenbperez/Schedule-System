import { ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { Badge } from '../../../components/ui';
import { cn } from '../../../lib/cn';
import { useMe } from '../../../hooks/useAuth';

export interface CourseCardProps {
  id: number;
  code: string;
  title: string;
  section: string;
  studentCount: number | null;
  label: string;
  scheduled: boolean;
  className?: string;
}

export default function CourseCard({
  id,
  code,
  title,
  section,
  studentCount,
  label,
  scheduled,
  className,
}: CourseCardProps) {
  const { name: teacherName } = useParams<{ name: string }>();
  const { data: user } = useMe({ enabled: true });
  const teacher = teacherName ?? user?.username ?? '';

  return (
    <Link
      to={`/teacher/${teacher}/assignments/${id}`}
      className={cn(
        'group flex h-full flex-col gap-3 rounded-card border border-border bg-surface p-4 transition hover:border-apple-green-300 hover:shadow-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-apple-green-600 sm:gap-4 sm:p-5',
        className
      )}
    >
      <div className='flex flex-wrap items-start justify-between gap-2'>
        <div className='min-w-0'>
          <h3 className='text-body font-semibold text-text-primary sm:text-h3'>{code}</h3>
          {title !== code && (
            <p className='mt-0.5 text-body-sm text-text-secondary max-sm:hidden'>
              {title}
            </p>
          )}
        </div>
        <Badge tone={scheduled ? 'success' : 'warning'}>
          {label} · {scheduled ? 'Scheduled' : 'Pending'}
        </Badge>
      </div>

      <dl className='grid grid-cols-1 gap-3 border-t border-border-light pt-4 max-sm:hidden sm:grid-cols-2 sm:gap-4'>
        <div>
          <dt className='text-caption uppercase tracking-wide text-text-tertiary'>
            Section
          </dt>
          <dd className='mt-0.5 text-body-sm font-medium text-text-primary'>
            {section}
          </dd>
        </div>
        <div>
          <dt className='text-caption uppercase tracking-wide text-text-tertiary'>
            Students
          </dt>
          <dd className='mt-0.5 text-body-sm font-medium text-text-primary tabular-nums'>
            {studentCount == null ? '—' : studentCount}
          </dd>
        </div>
      </dl>

      <span className='mt-auto inline-flex min-h-11 items-center gap-1.5 text-body-sm font-medium text-apple-green-700 max-sm:hidden'>
        View details
        <ArrowRight
          size={15}
          className='transition-transform group-hover:translate-x-0.5'
          aria-hidden='true'
        />
      </span>
    </Link>
  );
}
