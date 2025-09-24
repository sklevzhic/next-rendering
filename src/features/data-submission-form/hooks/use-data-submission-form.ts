import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { dataSubmissionSchema, type DataSubmissionFormData } from '../schema/schema';
import { submitData } from '../api/submit-data';
import type { SubmitResult, DataSubmissionFormProps } from '../model/types';

export function useDataSubmissionForm({ handleCancelModal }: DataSubmissionFormProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<SubmitResult | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<DataSubmissionFormData>({
    resolver: zodResolver(dataSubmissionSchema),
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setSelectedFile(file);
  };

  const onSubmit = async (data: DataSubmissionFormData) => {
    setIsSubmitting(true);
    setSubmitResult(null);

    const result = await submitData(data, selectedFile);
    setSubmitResult(result);

    if (result.success) {
      reset();
      setSelectedFile(null);
      
      setTimeout(() => {
        handleCancelModal();
      }, 2000);
    }

    setIsSubmitting(false);
  };

  return {
    selectedFile,
    isSubmitting,
    submitResult,
    register,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    handleFileChange,
  };
}
