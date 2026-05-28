import { ReactNode } from "react";
import { AlertCircle, Shield } from "lucide-react";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-ws-dark text-white">
      {/* Header */}
      <header className="bg-ws-dark border-b border-ws-dark-lighter">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Shield className="h-8 w-8 text-ws-orange" />
                <div>
                  <h1 className="text-2xl font-bold text-white">Wilson Sons</h1>
                  <p className="text-sm text-gray-400">Sistema de Agendamento de Visitas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-ws-dark-lighter border-t border-ws-dark mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-400 text-sm">
            <p>Projeto desenvolvido para fins educativos na KODIE Academy</p>
            <p className="mt-2 text-xs text-gray-500">© 2024 Wilson Sons. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
