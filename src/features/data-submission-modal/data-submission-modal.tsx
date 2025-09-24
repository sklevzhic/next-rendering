'use client';

import { useState } from 'react';
import { Upload } from 'lucide-react';

import { Button, ModalRoot } from '@/shared/ui';

import { DataSubmissionForm } from '../data-submission-form';

interface DataSubmissionModalProps {
  compact?: boolean;
}

export const DataSubmissionModal = ({ compact = false }: DataSubmissionModalProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
  };

  const handleCancel = () => {
    setIsOpen(false);
  };

  return (
    <div className={compact ? "" : "space-y-4"}>
      <ModalRoot
        title="Отправить данные"
        trigger={
          <Button>
            <Upload className="w-4 h-4" />
            {!compact && <span className="ml-2">Отправить данные</span>}
          </Button>
        }
        open={isOpen}
        onOpenChange={handleOpenChange}
        contentClassName="max-w-2xl"
      >
        <ModalRoot.Body>
          <DataSubmissionForm handleCancelModal={handleCancel} />
        </ModalRoot.Body>
      </ModalRoot>
    </div>
  );
};
