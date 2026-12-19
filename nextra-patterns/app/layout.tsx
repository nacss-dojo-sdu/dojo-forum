import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Hakkā ハッカ MDX Patterns',
  description: 'MDX pattern library for Hakkā ハッカ forum',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
