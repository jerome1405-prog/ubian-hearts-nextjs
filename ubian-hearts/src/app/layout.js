import '../styles/globals.css'
import Navbar from '@/components/Navbar'
import Toast from '@/components/Toast'

export const metadata = {
  title: 'UBian Hearts on Air 💌',
  description: 'AI-powered digital radio and interactive audio-dedication platform for the University of Batangas community.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ position: 'relative', zIndex: 1 }}>
          {children}
        </main>
        <Toast />
      </body>
    </html>
  )
}
