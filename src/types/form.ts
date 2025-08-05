import { z } from 'zod'

export enum QuestionType {
  TEXT = 'text',
  NUMBER = 'number',
  SELECT = 'select',
  RADIO = 'radio',
  CHECKBOX = 'checkbox',
}

export interface Option {
  id: string
  label: string
  value: string
}

export interface Condition {
  questionId: string
  operator: 'equals' | 'not_equals' | 'contains' | 'not_contains' | 'greater_than' | 'less_than'
  value: string
}

export interface Question {
  id: string
  title: string
  type: QuestionType
  required: boolean
  options?: Option[]
  conditions?: Condition[]
}

export interface Form {
  id: string
  title: string
  description: string
  questions: Question[]
  createdAt: string
  updatedAt: string
}

export interface FormResponse {
  id: string
  formId: string
  answers: Record<string, string | string[]>
  createdAt: string
}

// Zod schemas for validation
export const optionSchema = z.object({
  id: z.string(),
  label: z.string().min(1, 'Rótulo é obrigatório'),
  value: z.string().min(1, 'Valor é obrigatório'),
})

export const conditionSchema = z.object({
  questionId: z.string(),
  operator: z.enum(['equals', 'not_equals', 'contains', 'not_contains', 'greater_than', 'less_than']),
  value: z.string(),
})

export const questionSchema = z.object({
  id: z.string(),
  title: z.string().min(1, 'Título da pergunta é obrigatório'),
  type: z.nativeEnum(QuestionType),
  required: z.boolean().default(false),
  options: z.array(optionSchema).optional(),
  conditions: z.array(conditionSchema).optional(),
})

export const formSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(3, 'Título do formulário deve ter pelo menos 3 caracteres'),
  description: z.string(),
  questions: z.array(questionSchema),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
})