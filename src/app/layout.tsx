import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'React Memo Playbook',
  description: 'Demonstração prática de quando usar e não usar useMemo e useCallback',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="dark">
      <body className={`${inter.className} bg-black text-white`}>
        <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
          <header className="bg-black/80 backdrop-blur-xl border-b border-gray-800 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between h-16">
                <div className="flex items-center">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <span className="text-white font-bold text-sm">R</span>
                    </div>
                    <h1 className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                      React Memo Playbook
                    </h1>
                  </div>
                </div>
                <nav className="flex space-x-1">
                  <a
                    href="/"
                    className="text-gray-400 hover:text-white hover:bg-gray-800 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                  >
                    Home
                  </a>
                  <a
                    href="/bad"
                    className="text-gray-400 hover:text-red-400 hover:bg-red-900/20 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                  >
                    Bad Memo
                  </a>
                  <a
                    href="/good"
                    className="text-gray-400 hover:text-green-400 hover:bg-green-900/20 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                  >
                    Good Memo
                  </a>
                  <a
                    href="/bad-callback"
                    className="text-gray-400 hover:text-orange-400 hover:bg-orange-900/20 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                  >
                    Bad Callback
                  </a>
                  <a
                    href="/good-callback"
                    className="text-gray-400 hover:text-blue-400 hover:bg-blue-900/20 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                  >
                    Good Callback
                  </a>
                </nav>
              </div>
            </div>
          </header>
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}