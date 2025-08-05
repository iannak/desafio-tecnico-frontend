'use client'

import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Question, QuestionType } from '@/types/form'

interface FormRendererProps {
  question: Question
  value: string | string[] | undefined
  onChange: (value: string | string[]) => void
}

export default function FormRenderer({ question, value, onChange }: FormRendererProps) {
  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value)
  }

  const handleSelectChange = (value: string) => {
    onChange(value)
  }

  const handleRadioChange = (value: string) => {
    onChange(value)
  }

  const handleCheckboxChange = (checked: boolean, optionValue: string) => {
    const currentValues = Array.isArray(value) ? [...value] : []
    
    if (checked) {
      if (!currentValues.includes(optionValue)) {
        onChange([...currentValues, optionValue])
      }
    } else {
      onChange(currentValues.filter(v => v !== optionValue))
    }
  }

  return (
    <div className="space-y-2 p-4 border rounded-lg bg-card">
      <Label 
        htmlFor={`question-${question.id}`}
        className="flex items-start gap-1"
      >
        <span>{question.title}</span>
        {question.required && <span className="text-destructive">*</span>}
      </Label>
      
      {question.type === QuestionType.TEXT && (
        <Input
          id={`question-${question.id}`}
          value={value as string || ''}
          onChange={handleTextChange}
          placeholder="Digite sua resposta"
        />
      )}
      
      {question.type === QuestionType.NUMBER && (
        <Input
          id={`question-${question.id}`}
          type="number"
          value={value as string || ''}
          onChange={handleTextChange}
          placeholder="Digite um número"
        />
      )}
      
      {question.type === QuestionType.SELECT && question.options && (
        <Select
          value={value as string || ''}
          onValueChange={handleSelectChange}
        >
          <SelectTrigger id={`question-${question.id}`}>
            <SelectValue placeholder="Selecione uma opção" />
          </SelectTrigger>
          <SelectContent>
            {question.options.map((option) => (
              <SelectItem key={option.id} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
      
      {question.type === QuestionType.RADIO && question.options && (
        <RadioGroup
          value={value as string || ''}
          onValueChange={handleRadioChange}
          className="space-y-2"
        >
          {question.options.map((option) => (
            <div key={option.id} className="flex items-center space-x-2">
              <RadioGroupItem value={option.value} id={`radio-${question.id}-${option.id}`} />
              <Label htmlFor={`radio-${question.id}-${option.id}`} className="cursor-pointer">
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      )}
      
      {question.type === QuestionType.CHECKBOX && question.options && (
        <div className="space-y-2">
          {question.options.map((option) => {
            const isChecked = Array.isArray(value) ? value.includes(option.value) : false
            
            return (
              <div key={option.id} className="flex items-center space-x-2">
                <Checkbox
                  id={`checkbox-${question.id}-${option.id}`}
                  checked={isChecked}
                  onCheckedChange={(checked) => handleCheckboxChange(checked as boolean, option.value)}
                />
                <Label htmlFor={`checkbox-${question.id}-${option.id}`} className="cursor-pointer">
                  {option.label}
                </Label>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}