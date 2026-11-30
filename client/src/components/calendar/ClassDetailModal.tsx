// components/calendar/ClassDetailModal.tsx
import { Modal } from '../../components/ui';
import { ClassDetailCard } from './ClassDetailCard';
import type { PublicClass } from '../../types/Types';

export function ClassDetailModal({
  cls,
  onClose,
}: {
  cls: PublicClass | null;
  onClose: () => void;
}) {
  return (
    <Modal
      open={Boolean(cls)}
      onClose={onClose}
      title={cls ? `${cls.subject.code} — ${cls.subject.title}` : 'Class details'}
      description={cls ? cls.section.name : undefined}
      size='md'
    >
      {cls && <ClassDetailCard cls={cls} />}
    </Modal>
  );
}
