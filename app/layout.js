export const metadata = {
  title: 'Daily Routine Tracker',
  description: 'Minimalistic daily routine tracking dashboard',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
