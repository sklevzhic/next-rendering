'use client';

import { Send, FileText, Upload, X } from 'lucide-react';

import { Button, Input, Form, FormField, FormLabel, FormError, FormActions } from '@/shared/ui';
import { useDataSubmissionForm } from '../hooks/use-data-submission-form';
import type { DataSubmissionFormProps } from '../model/types';

export function DataSubmissionForm(props: DataSubmissionFormProps) {
  const {
    selectedFile,
    isSubmitting,
    submitResult,
    register,
    handleSubmit,
    errors,
    handleFileChange,
  } = useDataSubmissionForm(props);

  return (
    <div className="space-y-6">
      <Form onSubmit={handleSubmit}>
        <FormField>
          <FormLabel htmlFor="title">Название</FormLabel>
          <Input
            id="title"
            placeholder="Введите название"
            {...register('title')}
            className="rounded-xl"
          />
          {errors.title && (
            <FormError>{errors.title.message}</FormError>
          )}
        </FormField>

        <FormField>
          <FormLabel htmlFor="file">Файл</FormLabel>
          <div className="relative">
            <input
              id="file"
              type="file"
              onChange={handleFileChange}
              className="hidden"
              accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
            />
            <label
              htmlFor="file"
              className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <Upload className="w-4 h-4" />
              {selectedFile ? selectedFile.name : 'Выберите файл'}
            </label>
          </div>
          {selectedFile && (
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-slate-600" />
                <div>
                  <p className="text-sm font-medium text-slate-800">{selectedFile.name}</p>
                  <p className="text-xs text-slate-600">
                    Размер: {(selectedFile.size / 1024).toFixed(1)} KB
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  const fileInput = document.getElementById('file') as HTMLInputElement;
                  if (fileInput) {
                    fileInput.value = '';
                  }
                  handleFileChange({ target: { files: null } } as React.ChangeEvent<HTMLInputElement>);
                }}
                className="p-1 rounded-full hover:bg-red-100 text-slate-400 hover:text-red-600 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </FormField>

        {submitResult && (
          <div className={`p-4 rounded-xl ${
            submitResult.success 
              ? 'bg-green-100 text-green-700 border border-green-200' 
              : 'bg-red-100 text-red-700 border border-red-200'
          }`}>
            {submitResult.message}
          </div>
        )}

        <FormActions>
          <Button
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              'Отправка...'
            ) : (
              <>
                <Send className="w-4 h-4" />
                Отправить
              </>
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={props.handleCancelModal}
          >
            Отмена
          </Button>
        </FormActions>
      </Form>
    </div>
  );
}
