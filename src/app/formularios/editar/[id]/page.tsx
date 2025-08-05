'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Plus, Save, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/components/ui/use-toast'
import { Form, formSchema, Question, QuestionType } from '@/types/form'
import { getFormById, updateForm } from '@/services/formService'
import QuestionEditor from '@/components/form/QuestionEditor'
import { v4 as uuidv4 } from 'uuid'

interface EditarFormularioPageProps {
  params: {
    id: string
  }
}

export default function EditarFormularioPage({ params }: EditarFormularioPageProps) {
  const { id } = params
  const router = useRouter()
  const { toast } = useToast()
  const [questions, setQuestions] = useState<Question[]>([])
  const [loading, setLoading] = useState(true)

  const { register, handleSubmit, formState: { errors }, setValue } = useForm<Form>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      questions: [],
    },
  })

  useEffect(() => {
    const loadForm = () => {
      const form = getFormById(id)
      if (!form) {
        toast({
          title: 'Formulário não encontrado',
          description: 'O formulário que você está tentando editar não existe.',
          variant: 'destructive',
        })
        router.push('/formularios')
        return
      }

      setValue('title', form.title)
      setValue('description', form.description)
      setQuestions(form.questions)
      setLoading(false)
    }

    loadForm()
  }, [id, router, setValue, toast])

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
        title: 'Erro ao atualizar formulário',
        description: 'Adicione pelo menos uma pergunta ao formulário.',
        variant: 'destructive',
      })
      return
    }

    try {
      const updatedForm = updateForm(id, {
        title: data.title,
        description: data.description,
        questions,
      })

      if (!updatedForm) {
        throw new Error('Formulário não encontrado')
      }

      toast({
        title: 'Formulário atualizado',
        description: 'Seu formulário foi atualizado com sucesso!',
      })

      router.push('/formularios')
    } catch (error) {
      toast({
        title: 'Erro ao atualizar formulário',
        description: 'Ocorreu um erro ao atualizar o formulário. Tente novamente.',
        variant: 'destructive',
      })
    }
  })

  if (loading) {
    return (
      <div className="container py-8 text-center">
        <p>Carregando formulário...</p>
      </div>
    )
  }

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

      <h1 className="text-3xl font-bold mb-6">Editar Formulário</h1>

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
            Salvar Alterações
          </Button>
        </div>
      </form>
    </div>
  )
}