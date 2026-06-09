import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Alfred Dashboard',
  description: 'Alfred personal assistant dashboard',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
