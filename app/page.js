import './globals.css'
import AppShell from '../components/AppShell'
import { getDailyChallenge, getAllTexts } from '../lib/content'
import TextList from '../components/TextList'

export default function Page() {
  const daily = getDailyChallenge()
  const texts = getAllTexts()

  return (
    <AppShell>
      <main className="max-w-4xl mx-auto p-6">
        <section className="mb-6">
          <h1 className="text-3xl font-display mb-2">Desafio do dia</h1>
          <div className="bg-surface2 p-4 rounded-lg">
            <div className="font-medium">{daily.title}</div>
            <p className="text-sm text-inkDim mt-1">Nível {daily.level} · {daily.category}</p>
            <div className="mt-3">
              <a href={`/text/${daily.id}`} className="inline-block px-4 py-2 bg-blue rounded text-black">Começar</a>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-display mb-3">Textos</h2>
          <TextList texts={texts} />
        </section>
      </main>
    </AppShell>
  )
}
