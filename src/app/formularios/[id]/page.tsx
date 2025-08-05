'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Send, Edit } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/use-toast'
import { Form, Question } from '@/types/form'
import { getFormById, submitFormResponse } from '@/services/formService'
import FormRenderer from '@/components/form/FormRenderer'

interface FormularioPageProps {
  params: {
    id: string
  }
}

export default function FormularioPage({ params }: FormularioPageProps) {
  const { id } = params
  const router = useRouter()
  const { toast } = useToast()
  const [form, setForm] = useState<Form | null>(null)
  const [loading, setLoading] = useState(true)
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const loadForm = () => {
      const formData = getFormById(id)
      if (!formData) {
        toast({
          title: 'Formulário não encontrado',
          description: 'O formulário que você está tentando acessar não existe.',
          variant: 'destructive',
        })
        router.push('/formularios')
        return
      }

      setForm(formData)
      setLoading(false)
    }

    loadForm()
  }, [id, router, toast])

  const handleAnswerChange = (questionId: string, value: string | string[]) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value,
    }))
  }

  const handleSubmit = () => {
    if (!form) return

    // Validate required questions
    const requiredQuestions = form.questions.filter(q => q.required)
    const unansweredRequired = requiredQuestions.filter(q => {
      const answer = answers[q.id]
      return answer === undefined || answer === '' || (Array.isArray(answer) && answer.length === 0)
    })

    if (unansweredRequired.length > 0) {
      toast({
        title: 'Campos obrigatórios',
        description: 'Por favor, responda todas as perguntas obrigatórias.',
        variant: 'destructive',
      })
      return
    }

    try {
      submitFormResponse(form.id, answers)
      setSubmitted(true)
      toast({
        title: 'Resposta enviada',
        description: 'Sua resposta foi enviada com sucesso!',
      })
    } catch (error) {
      toast({
        title: 'Erro ao enviar resposta',
        description: 'Ocorreu um erro ao enviar sua resposta. Tente novamente.',
        variant: 'destructive',
      })
    }
  }

  // Function to determine if a question should be shown based on conditions
  const shouldShowQuestion = (question: Question): boolean => {
    if (!question.conditions || question.conditions.length === 0) {
      return true
    }

    // All conditions must be met (AND logic)
    return question.conditions.every(condition => {
      const answer = answers[condition.questionId]
      if (answer === undefined) return false

      switch (condition.operator) {
        case 'equals':
          return answer === condition.value
        case 'not_equals':
          return answer !== condition.value
        case 'contains':
          return Array.isArray(answer) 
            ? answer.includes(condition.value)
            : String(answer).includes(condition.value)
        case 'not_contains':
          return Array.isArray(answer) 
            ? !answer.includes(condition.value)
            : !String(answer).includes(condition.value)
        case 'greater_than':
          return Number(answer) > Number(condition.value)
        case 'less_than':
          return Number(answer) < Number(condition.value)
        default:
          return true
      }
    })
  }

  if (loading) {
    return (
      <div className="container py-8 text-center">
        <p>Carregando formulário...</p>
      </div>
    )
  }

  if (!form) {
    return (
      <div className="container py-8 text-center">
        <p>Formulário não encontrado</p>
        <Link href="/formularios">
          <Button className="mt-4">Voltar para formulários</Button>
        </Link>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="container py-8 max-w-2xl mx-auto">
        <div className="text-center py-12 bg-muted/30 rounded-lg">
          <h2 className="text-2xl font-bold mb-2">Resposta Enviada!</h2>
          <p className="text-muted-foreground mb-6">Obrigado por preencher o formulário.</p>
          <div className="flex justify-center gap-4">
            <Link href="/formularios">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar para formulários
              </Button>
            </Link>
            <Button onClick={() => {
              setAnswers({})
              setSubmitted(false)
            }}>
              Preencher novamente
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <div className="mb-6 flex justify-between items-center">
        <Link href="/formularios">
          <Button variant="ghost" className="pl-0">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para formulários
          </Button>
        </Link>
        <Link href={`/formularios/editar/${form.id}`}>
          <Button variant="outline" size="sm">
            <Edit className="mr-2 h-4 w-4" />
            Editar Formulário
          </Button>
        </Link>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{form.title}</h1>
          <p className="text-muted-foreground">{form.description}</p>
        </div>

        <div className="space-y-6">
          {form.questions.map((question, index) => (
            shouldShowQuestion(question) && (
              <FormRenderer
                key={question.id}
                question={question}
                value={answers[question.id]}
                onChange={(value) => handleAnswerChange(question.id, value)}
              />
            )
          ))}

          <div className="pt-4">
            <Button onClick={handleSubmit} size="lg">
              <Send className="mr-2 h-4 w-4" />
              Enviar Resposta
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}