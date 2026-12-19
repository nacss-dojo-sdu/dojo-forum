import { Layout } from 'nextra-theme-docs'
import './globals.css'

export const metadata = {
  title: 'Hakkā ハッカ MDX Patterns',
  description: 'MDX pattern library for Hakkā ハッカ forum',
}

// Manually define pageMap to avoid Nextra's loader triggering twoslash at build time
const pageMap = [
  {
    name: 'index',
    route: '/',
    frontMatter: {
      title: 'Hakkā ハッカ MDX Patterns',
      filePath: 'app/page.mdx'
    },
    title: 'Hakkā ハッカ MDX Patterns'
  },
  {
    name: 'components',
    route: '/components',
    frontMatter: {
      title: 'Components',
      filePath: 'app/components/page.mdx'
    },
    title: 'Components'
  },
  {
    name: 'patterns',
    route: '/patterns',
    frontMatter: {
      title: 'Patterns',
      filePath: 'app/patterns/page.mdx'
    },
    title: 'Patterns'
  }
]

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Layout pageMap={pageMap}>{children}</Layout>
      </body>
    </html>
  )
}
