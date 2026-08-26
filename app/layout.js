import './globals.css'

export const metadata = {
  title: 'NEXO — App',
  description: 'Treine sua mente. Um texto por vez.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
      </body>
    </html>
  )
}
