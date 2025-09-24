import { getApiUrl, API_CONFIG } from '@/shared/config/api';
import type { DataSubmissionFormData } from '../schema/schema';
import type { SubmitResult } from '../model/types';

export async function submitData(
  data: DataSubmissionFormData,
  file: File | null
): Promise<SubmitResult> {
  try {
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const shouldFail = Math.random() < 0.5;
    
    if (shouldFail) {
      throw new Error('Ошибка отправки данных');
    }

    const formData = new FormData();
    formData.append('title', data.title);
    
    if (file) {
      formData.append('file', file);
    }

    const response = await fetch(getApiUrl(API_CONFIG.ENDPOINTS.POSTS), {
      method: 'POST',
      body: formData,
    });

    if (response.ok) {
      const result = await response.json();
      return {
        success: true,
        message: `Данные успешно отправлены! ID: ${result.id}`,
      };
    } else {
      throw new Error('Ошибка при отправке данных');
    }
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Произошла ошибка',
    };
  }
}
