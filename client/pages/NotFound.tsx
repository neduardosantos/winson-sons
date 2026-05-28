import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ChevronRight } from "lucide-react";
import Layout from "@/components/Layout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <div className="text-center max-w-md">
          <h1 className="text-6xl md:text-8xl font-bold text-ws-orange mb-4">404</h1>
          <h2 className="text-2xl font-bold text-white mb-4">Página Não Encontrada</h2>
          <p className="text-gray-400 mb-8">
            Desculpe, a página que você está procurando não existe. Talvez tenha um erro na URL.
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 ws-btn-primary"
          >
            Voltar ao Início
            <ChevronRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
