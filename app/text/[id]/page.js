import AppShell from '../../../components/AppShell'
import { getTextById } from '../../../lib/content'

export default function Page({ params }) {
  const text = getTextById(params.id)

  if (!text) {
    return (
      <AppShell>
        <main className="p-6">Texto não encontrado</main>
      </AppShell>
    )
  }

  return (
    <AppShell>
      {/* ReadingView is a client component */}
      <div className="p-6">
        <script type="application/json" id="__NEXT_TEXT_DATA">{JSON.stringify(text)}</script>
        <div id="reading-root" data-textid={text.id}></div>
      </div>
    </AppShell>
  )
}
