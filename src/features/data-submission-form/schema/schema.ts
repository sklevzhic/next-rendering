import { z } from 'zod';

export const dataSubmissionSchema = z.object({
  title: z.string().min(1, 'Название обязательно'),
});

export type DataSubmissionFormData = z.infer<typeof dataSubmissionSchema>;
