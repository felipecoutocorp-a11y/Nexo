import './globals.css'
import AppShell from '../components/AppShell'
import data from '../data/content.json'

export default function Page() {
  // For now we just render the AppShell with the Home screen
  return (
    <AppShell>
      <HomePlaceholder data={data} />
    </AppShell>
  )
}

function HomePlaceholder({ data }) {
  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-display mb-4">NEXO — Desafio do dia</h1>
      <p className="mb-6 text-inkDim">Treine sua mente. Um texto por vez.</p>

      <section className="bg-surface2 p-4 rounded-lg">
        <h2 className="font-semibold mb-2">Texto de exemplo</h2>
        <p className="text-sm mb-3">{data.texts[0].title}</p>
        <p className="text-xs text-inkFaint">Nível {data.texts[0].level} · Categoria: {data.texts[0].category}</p>
      </section>
    </main>
  )
}
