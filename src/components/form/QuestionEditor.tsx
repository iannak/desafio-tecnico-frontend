'use client'

import { useState } from 'react'
import { Trash2, GripVertical, Plus, X } from 'lucide-react'
import { v4 as uuidv4 } from 'uuid'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Condition, Option, Question, QuestionType } from '@/types/form'

interface QuestionEditorProps {
  question: Question
  questionIndex: number
  questions: Question[]
  onUpdate: (question: Question) => void
  onRemove: (id: string) => void
}

export default function QuestionEditor({
  question,
  questionIndex,
  questions,
  onUpdate,
  onRemove,
}: QuestionEditorProps) {
  const [isExpanded, setIsExpanded] = useState(true)

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdate({ ...question, title: e.target.value })
  }

  const handleTypeChange = (value: string) => {
    const newType = value as QuestionType
    let updatedQuestion = { ...question, type: newType }
    
    // Reset options if changing from a type that has options to one that doesn't
    if (newType !== QuestionType.SELECT && newType !== QuestionType.RADIO && newType !== QuestionType.CHECKBOX) {
      updatedQuestion.options = undefined
    } else if (!updatedQuestion.options || updatedQuestion.options.length === 0) {
      // Add a default option if changing to a type that needs options
      updatedQuestion.options = [
        { id: uuidv4(), label: 'Opção 1', value: 'opcao_1' }
      ]
    }
    
    onUpdate(updatedQuestion)
  }

  const handleRequiredChange = (checked: boolean) => {
    onUpdate({ ...question, required: checked })
  }

  const addOption = () => {
    const options = question.options || []
    const newOption: Option = {
      id: uuidv4(),
      label: `Opção ${options.length + 1}`,
      value: `opcao_${options.length + 1}`,
    }
    onUpdate({ ...question, options: [...options, newOption] })
  }

  const updateOption = (id: string, field: 'label' | 'value', value: string) => {
    if (!question.options) return
    
    const updatedOptions = question.options.map(option =>
      option.id === id ? { ...option, [field]: value } : option
    )
    
    onUpdate({ ...question, options: updatedOptions })
  }

  const removeOption = (id: string) => {
    if (!question.options) return
    
    const updatedOptions = question.options.filter(option => option.id !== id)
    onUpdate({ ...question, options: updatedOptions })
  }

  const addCondition = () => {
    const previousQuestions = questions.slice(0, questionIndex)
    if (previousQuestions.length === 0) return
    
    const conditions = question.conditions || []
    const newCondition: Condition = {
      questionId: previousQuestions[0].id,
      operator: 'equals',
      value: '',
    }
    
    onUpdate({ ...question, conditions: [...conditions, newCondition] })
  }

  const updateCondition = (index: number, field: keyof Condition, value: string) => {
    if (!question.conditions) return
    
    const updatedConditions = question.conditions.map((condition, i) =>
      i === index ? { ...condition, [field]: value } : condition
    )
    
    onUpdate({ ...question, conditions: updatedConditions })
  }

  const removeCondition = (index: number) => {
    if (!question.conditions) return
    
    const updatedConditions = question.conditions.filter((_, i) => i !== index)
    onUpdate({ ...question, conditions: updatedConditions })
  }

  return (
    <div className="border rounded-lg bg-card overflow-hidden">
      <div className="p-4 bg-muted/30 flex items-center gap-2">
        <div className="cursor-move">
          <GripVertical className="h-5 w-5 text-muted-foreground" />
        </div>
        <div className="flex-1">
          <h3 className="font-medium truncate">
            {question.title || `Pergunta ${questionIndex + 1}`}
          </h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? 'Minimizar' : 'Expandir'}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          className="text-destructive"
          onClick={() => onRemove(question.id)}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      {isExpanded && (
        <div className="p-4 space-y-4">
          <div className="space-y-2">
            <Label htmlFor={`question-${question.id}-title`}>Título da Pergunta</Label>
            <Input
              id={`question-${question.id}-title`}
              value={question.title}
              onChange={handleTitleChange}
              placeholder="Digite a pergunta aqui"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor={`question-${question.id}-type`}>Tipo de Pergunta</Label>
              <Select
                value={question.type}
                onValueChange={handleTypeChange}
              >
                <SelectTrigger id={`question-${question.id}-type`}>
                  <SelectValue placeholder="Selecione o tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={QuestionType.TEXT}>Texto</SelectItem>
                  <SelectItem value={QuestionType.NUMBER}>Número</SelectItem>
                  <SelectItem value={QuestionType.SELECT}>Seleção</SelectItem>
                  <SelectItem value={QuestionType.RADIO}>Múltipla Escolha</SelectItem>
                  <SelectItem value={QuestionType.CHECKBOX}>Caixas de Seleção</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-8">
              <Label htmlFor={`question-${question.id}-required`} className="cursor-pointer">
                Obrigatório
              </Label>
              <Switch
                id={`question-${question.id}-required`}
                checked={question.required}
                onCheckedChange={handleRequiredChange}
              />
            </div>
          </div>

          {/* Options for SELECT, RADIO, and CHECKBOX types */}
          {(question.type === QuestionType.SELECT ||
            question.type === QuestionType.RADIO ||
            question.type === QuestionType.CHECKBOX) && (
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label>Opções</Label>
                <Button type="button" variant="outline" size="sm" onClick={addOption}>
                  <Plus className="h-4 w-4 mr-1" /> Adicionar Opção
                </Button>
              </div>
              
              <div className="space-y-2">
                {question.options?.map((option) => (
                  <div key={option.id} className="flex items-center gap-2">
                    <Input
                      value={option.label}
                      onChange={(e) => updateOption(option.id, 'label', e.target.value)}
                      placeholder="Rótulo da opção"
                      className="flex-1"
                    />
                    <Input
                      value={option.value}
                      onChange={(e) => updateOption(option.id, 'value', e.target.value)}
                      placeholder="Valor da opção"
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => removeOption(option.id)}
                      className="text-destructive"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Conditional Logic */}
          {questionIndex > 0 && (
            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center">
                <Label>Condições de Exibição</Label>
                <Button type="button" variant="outline" size="sm" onClick={addCondition}>
                  <Plus className="h-4 w-4 mr-1" /> Adicionar Condição
                </Button>
              </div>
              
              {question.conditions && question.conditions.length > 0 ? (
                <div className="space-y-3">
                  {question.conditions.map((condition, index) => {
                    const sourceQuestion = questions.find(q => q.id === condition.questionId)
                    
                    return (
                      <div key={index} className="grid grid-cols-12 gap-2 items-center">
                        <div className="col-span-4">
                          <Select
                            value={condition.questionId}
                            onValueChange={(value) => updateCondition(index, 'questionId', value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione a pergunta" />
                            </SelectTrigger>
                            <SelectContent>
                              {questions.slice(0, questionIndex).map((q) => (
                                <SelectItem key={q.id} value={q.id}>
                                  {q.title || `Pergunta ${questions.indexOf(q) + 1}`}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="col-span-3">
                          <Select
                            value={condition.operator}
                            onValueChange={(value) => updateCondition(
                              index, 
                              'operator', 
                              value as 'equals' | 'not_equals' | 'contains' | 'not_contains' | 'greater_than' | 'less_than'
                            )}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Operador" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="equals">é igual a</SelectItem>
                              <SelectItem value="not_equals">não é igual a</SelectItem>
                              <SelectItem value="contains">contém</SelectItem>
                              <SelectItem value="not_contains">não contém</SelectItem>
                              {(sourceQuestion?.type === QuestionType.NUMBER) && (
                                <>
                                  <SelectItem value="greater_than">maior que</SelectItem>
                                  <SelectItem value="less_than">menor que</SelectItem>
                                </>
                              )}
                            </SelectContent>
                          </Select>
                        </div>
                        
                        <div className="col-span-4">
                          {sourceQuestion?.type === QuestionType.SELECT || 
                           sourceQuestion?.type === QuestionType.RADIO ? (
                            <Select
                              value={condition.value}
                              onValueChange={(value) => updateCondition(index, 'value', value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Valor" />
                              </SelectTrigger>
                              <SelectContent>
                                {sourceQuestion.options?.map((option) => (
                                  <SelectItem key={option.id} value={option.value}>
                                    {option.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          ) : (
                            <Input
                              value={condition.value}
                              onChange={(e) => updateCondition(index, 'value', e.target.value)}
                              placeholder="Valor"
                            />
                          )}
                        </div>
                        
                        <div className="col-span-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => removeCondition(index)}
                            className="text-destructive"
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Adicione condições para mostrar esta pergunta apenas quando certas respostas forem dadas.
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}