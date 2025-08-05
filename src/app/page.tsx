import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-24">
      <div className="max-w-5xl w-full text-center">
        <h1 className="text-4xl font-bold mb-6">Criador de Formulários Dinâmicos</h1>
        <p className="text-xl mb-8">
          Crie formulários personalizados com perguntas condicionais e respostas pré-definidas.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/formularios">
            <Button size="lg">
              Ver Meus Formulários
            </Button>
          </Link>
          <Link href="/formularios/criar">
            <Button size="lg" variant="outline">
              Criar Novo Formulário
            </Button>
          </Link>
        </div>
      </div>
    </main>
  )
}