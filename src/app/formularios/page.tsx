'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { PlusCircle, Edit, Trash2, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getForms, deleteForm } from '@/services/formService'
import { Form } from '@/types/form'
import { useToast } from '@/components/ui/use-toast'

export default function FormulariosPage() {
  const [forms, setForms] = useState<Form[]>([])
  const { toast } = useToast()

  useEffect(() => {
    const loadForms = () => {
      const formsList = getForms()
      setForms(formsList)
    }

    loadForms()
  }, [])

  const handleDeleteForm = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este formulário?')) {
      const success = deleteForm(id)
      if (success) {
        setForms(forms.filter(form => form.id !== id))
        toast({
          title: 'Formulário excluído',
          description: 'O formulário foi excluído com sucesso.',
        })
      }
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  }

  return (
    <div className="container py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Meus Formulários</h1>
        <Link href="/formularios/criar">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Criar Formulário
          </Button>
        </Link>
      </div>

      {forms.length === 0 ? (
        <div className="text-center py-12 bg-muted/50 rounded-lg">
          <h2 className="text-xl font-medium mb-2">Nenhum formulário encontrado</h2>
          <p className="text-muted-foreground mb-6">Comece criando seu primeiro formulário dinâmico</p>
          <Link href="/formularios/criar">
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Criar Formulário
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {forms.map((form) => (
            <div key={form.id} className="border rounded-lg overflow-hidden bg-card">
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-2 truncate">{form.title}</h2>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{form.description}</p>
                <div className="flex justify-between text-xs text-muted-foreground mb-4">
                  <span>Criado em: {formatDate(form.createdAt)}</span>
                  <span>{form.questions.length} perguntas</span>
                </div>
              </div>
              <div className="flex border-t">
                <Link href={`/formularios/${form.id}`} className="flex-1">
                  <Button variant="ghost" className="w-full rounded-none py-2 h-auto">
                    <FileText className="mr-2 h-4 w-4" />
                    Visualizar
                  </Button>
                </Link>
                <div className="w-px bg-border" />
                <Link href={`/formularios/editar/${form.id}`} className="flex-1">
                  <Button variant="ghost" className="w-full rounded-none py-2 h-auto">
                    <Edit className="mr-2 h-4 w-4" />
                    Editar
                  </Button>
                </Link>
                <div className="w-px bg-border" />
                <Button 
                  variant="ghost" 
                  className="flex-1 rounded-none py-2 h-auto text-destructive hover:text-destructive"
                  onClick={() => handleDeleteForm(form.id)}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Excluir
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}