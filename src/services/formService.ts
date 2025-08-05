import { Form, FormResponse } from '@/types/form'
import { v4 as uuidv4 } from 'uuid'

const FORMS_KEY = 'dynamic_forms'
const RESPONSES_KEY = 'form_responses'

// Helper to get data from localStorage
const getFromStorage = <T>(key: string): T[] => {
  if (typeof window === 'undefined') return []
  
  const data = localStorage.getItem(key)
  return data ? JSON.parse(data) : []
}

// Helper to save data to localStorage
const saveToStorage = <T>(key: string, data: T[]): void => {
  if (typeof window === 'undefined') return
  localStorage.setItem(key, JSON.stringify(data))
}

// Get all forms
export const getForms = (): Form[] => {
  return getFromStorage<Form>(FORMS_KEY)
}

// Get a single form by ID
export const getFormById = (id: string): Form | null => {
  const forms = getForms()
  return forms.find(form => form.id === id) || null
}

// Create a new form
export const createForm = (formData: Omit<Form, 'id' | 'createdAt' | 'updatedAt'>): Form => {
  const forms = getForms()
  const now = new Date().toISOString()
  
  const newForm: Form = {
    ...formData,
    id: uuidv4(),
    createdAt: now,
    updatedAt: now,
  }
  
  saveToStorage(FORMS_KEY, [...forms, newForm])
  return newForm
}

// Update an existing form
export const updateForm = (id: string, formData: Partial<Omit<Form, 'id' | 'createdAt' | 'updatedAt'>>): Form | null => {
  const forms = getForms()
  const formIndex = forms.findIndex(form => form.id === id)
  
  if (formIndex === -1) return null
  
  const updatedForm: Form = {
    ...forms[formIndex],
    ...formData,
    updatedAt: new Date().toISOString(),
  }
  
  forms[formIndex] = updatedForm
  saveToStorage(FORMS_KEY, forms)
  
  return updatedForm
}

// Delete a form
export const deleteForm = (id: string): boolean => {
  const forms = getForms()
  const newForms = forms.filter(form => form.id !== id)
  
  if (newForms.length === forms.length) return false
  
  saveToStorage(FORMS_KEY, newForms)
  
  // Also delete all responses for this form
  const responses = getFormResponses()
  const newResponses = responses.filter(response => response.formId !== id)
  saveToStorage(RESPONSES_KEY, newResponses)
  
  return true
}

// Get all responses for a form
export const getFormResponses = (formId?: string): FormResponse[] => {
  const responses = getFromStorage<FormResponse>(RESPONSES_KEY)
  return formId ? responses.filter(response => response.formId === formId) : responses
}

// Submit a form response
export const submitFormResponse = (formId: string, answers: Record<string, string | string[]>): FormResponse => {
  const responses = getFormResponses()
  
  const newResponse: FormResponse = {
    id: uuidv4(),
    formId,
    answers,
    createdAt: new Date().toISOString(),
  }
  
  saveToStorage(RESPONSES_KEY, [...responses, newResponse])
  return newResponse
}

// Delete a form response
export const deleteFormResponse = (id: string): boolean => {
  const responses = getFormResponses()
  const newResponses = responses.filter(response => response.id !== id)
  
  if (newResponses.length === responses.length) return false
  
  saveToStorage(RESPONSES_KEY, newResponses)
  return true
}