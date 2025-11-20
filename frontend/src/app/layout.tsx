import type { Metadata } from 'next'
import { Inter, Great_Vibes, Poppins } from 'next/font/google'
import './globals.css'
import Link from 'next/link'

const inter = Inter({ subsets: ['latin'] })
const greatVibes = Great_Vibes({ weight: '400', subsets: ['latin'], variable: '--font-great-vibes' })
const poppins = Poppins({ weight: ['400', '600'], subsets: ['latin'], variable: '--font-poppins' })

export const metadata: Metadata = {
  title: 'Luna1 - RoleSwitch OS',
  description: 'Your Personal Guide for Joining Any New Team',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${greatVibes.variable} ${poppins.variable}`}>
        <nav className="bg-white shadow-md border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <Link href="/" className="text-2xl font-bold">
                  <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text hover:from-purple-600 hover:to-blue-600 transition-all duration-300">
                    Luna
                  </span>
                </Link>
              </div>
              <div className="flex items-center space-x-1">
                <Link href="/" className="group px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:bg-blue-50 hover:scale-105">
                  <span className="text-gray-700 group-hover:text-blue-600 transition-colors">
                    Home
                  </span>
                </Link>
                <Link href="/transition" className="group px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:bg-purple-50 hover:scale-105">
                  <span className="text-gray-700 group-hover:text-purple-600 transition-colors">
                    Transition
                  </span>
                </Link>
                <Link href="/qa" className="group px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:bg-green-50 hover:scale-105">
                  <span className="text-gray-700 group-hover:text-green-600 transition-colors">
                    Q&A
                  </span>
                </Link>
                <Link href="/game" className="group px-4 py-2 rounded-lg font-medium transition-all duration-200 hover:bg-orange-50 hover:scale-105">
                  <span className="text-gray-700 group-hover:text-orange-600 transition-colors">
                    Game
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  )
}