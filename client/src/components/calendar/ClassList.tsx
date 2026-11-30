// components/calendar/ClassList.tsx
import { ModeBadge } from '../../components/shared/ModeBadge';
import { formatCompactTime } from '../../utils/timeMapping';
import type { PublicClass } from '../../types/Types';

interface ClassListProps {
  classes: PublicClass[];
}

export function ClassList({ classes }: ClassListProps) {
  const sorted = [...classes].sort((a: PublicClass, b: PublicClass) => {
    if (a.day !== b.day) return a.day - b.day;
    return a.start_time.localeCompare(b.start_time);
  });

  const DAY_LABELS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  return (
    <div className='rounded-card border border-border bg-surface overflow-x-auto'>
      <table className='w-full text-xs'>
        <thead className='sticky top-0 z-10 bg-surface border-b border-border'>
          <tr className='text-left text-[10px] text-text-secondary uppercase'>
            <th className='px-2 py-2 sm:px-3'>Day</th>
            <th className='px-2 py-2 sm:px-3'>Time</th>
            <th className='px-2 py-2 sm:px-3'>Course</th>
            <th className='hidden px-2 py-2 sm:table-cell sm:px-3'>Section</th>
            <th className='hidden px-2 py-2 sm:table-cell sm:px-3'>Professor</th>
            <th className='hidden px-2 py-2 sm:table-cell sm:px-3'>Room</th>
            <th className='px-2 py-2 sm:px-3'>Mode</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((cls: PublicClass) => (
            <tr key={cls.id} className='border-b border-border-light hover:bg-surface-secondary'>
              <td className='px-2 py-2 text-text-secondary sm:px-3'>{DAY_LABELS[cls.day]}</td>
              <td className='px-2 py-2 text-text-secondary sm:px-3'>
                {formatCompactTime(cls.start_time, cls.end_time)}
              </td>
              <td className='max-w-[120px] truncate px-2 py-2 text-text-primary sm:px-3'>
                {cls.subject.code} - {cls.subject.title}
              </td>
              <td className='hidden px-2 py-2 text-text-secondary truncate sm:table-cell sm:px-3'>
                {cls.section.name}
              </td>
              <td className='hidden px-2 py-2 text-text-secondary truncate sm:table-cell sm:px-3'>
                {cls.professor.name}
              </td>
              <td className='hidden px-2 py-2 text-text-secondary truncate sm:table-cell sm:px-3'>
                {cls.room?.name ?? 'Unassigned'}
              </td>
              <td className='px-2 py-2 sm:px-3'>
                <ModeBadge mode={cls.mode_display} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
