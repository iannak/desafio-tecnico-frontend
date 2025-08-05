'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, Plus, Save } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'

import QuestionEditor from '@/components/form/QuestionEditor'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/use-toast'
import { createForm } from '@/services/formService'
import { Form, formSchema, Question, QuestionType } from '@/types/form'
import { v4 as uuidv4 } from 'uuid'

export default function CriarFormularioPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [questions, setQuestions] = useState<Question[]>([])

  const { register, handleSubmit, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      questions: [],
    },
  })

  const addQuestion = () => {
    const newQuestion: Question = {
      id: uuidv4(),
      title: '',
      type: QuestionType.TEXT,
      required: false,
    }
    setQuestions([...questions, newQuestion])
  }

  const updateQuestion = (updatedQuestion: Question) => {
    setQuestions(questions.map(q =>
      q.id === updatedQuestion.id ? updatedQuestion : q
    ))
  }

  const removeQuestion = (id: string) => {
    setQuestions(questions.filter(q => q.id !== id))
  }

  const onSubmit = handleSubmit((data) => {
    if (questions.length === 0) {
      toast({
        title: 'Erro ao criar formulário',
        description: 'Adicione pelo menos uma pergunta ao formulário.',
        variant: 'destructive',
      })
      return
    }

    try {
      const newForm = createForm({
        title: data.title,
        description: data.description,
        questions,
      })

      toast({
        title: 'Formulário criado',
        description: 'Seu formulário foi criado com sucesso!',
      })

      router.push('/formularios')
    } catch (error) {
      toast({
        title: 'Erro ao criar formulário',
        description: 'Ocorreu um erro ao criar o formulário. Tente novamente.',
        variant: 'destructive',
      })
    }
  })

  return (
    <div className="container py-8">
      <div className="mb-6">
        <Link href="/formularios">
          <Button variant="ghost" className="pl-0">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para formulários
          </Button>
        </Link>
      </div>

      <h1 className="text-3xl font-bold mb-6">Criar Novo Formulário</h1>

      <form onSubmit={onSubmit} className="space-y-8">
        <div className="space-y-4 p-6 border rounded-lg bg-card">
          <div className="space-y-2">
            <Label htmlFor="title">Título do Formulário</Label>
            <Input
              id="title"
              placeholder="Ex: Pesquisa de Satisfação"
              {...register('title')}
            />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descrição</Label>
            <Input
              id="description"
              placeholder="Ex: Formulário para avaliar a satisfação dos clientes"
              {...register('description')}
            />
            {errors.description && (
              <p className="text-sm text-destructive">{errors.description.message}</p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Perguntas</h2>
            <Button type="button" onClick={addQuestion}>
              <Plus className="mr-2 h-4 w-4" />
              Adicionar Pergunta
            </Button>
          </div>

          {questions.length === 0 ? (
            <div className="text-center py-12 bg-muted/50 rounded-lg">
              <h3 className="text-lg font-medium mb-2">Nenhuma pergunta adicionada</h3>
              <p className="text-muted-foreground mb-4">Adicione perguntas ao seu formulário</p>
              <Button type="button" onClick={addQuestion}>
                <Plus className="mr-2 h-4 w-4" />
                Adicionar Pergunta
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {questions.map((question, index) => (
                <QuestionEditor
                  key={question.id}
                  question={question}
                  questionIndex={index}
                  questions={questions}
                  onUpdate={updateQuestion}
                  onRemove={removeQuestion}
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <Button type="submit" size="lg">
            <Save className="mr-2 h-4 w-4" />
            Salvar Formulário
          </Button>
        </div>
      </form>
    </div>
  )
}