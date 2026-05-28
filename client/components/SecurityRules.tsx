import { ChevronLeft, X, CheckCircle, AlertTriangle, Shirt, Footprints, Shield } from "lucide-react";

interface SecurityRulesProps {
  onBack: () => void;
  onProceed: () => void;
}

export default function SecurityRules({ onBack, onProceed }: SecurityRulesProps) {
  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-ws-orange hover:text-ws-orange-light transition-colors mb-6"
          >
            <ChevronLeft className="h-5 w-5" />
            Voltar
          </button>
          <h1 className="ws-heading">Regras de Segurança (EPI)</h1>
          <p className="text-gray-400 mt-2">
            Conhecer e seguir as regras de segurança é essencial para sua proteção nos estaleiros da Wilson Sons.
          </p>
        </div>

        {/* Warning Banner */}
        <div className="bg-ws-orange/10 border-l-4 border-ws-orange rounded-lg p-6 mb-8">
          <div className="flex gap-4">
            <AlertTriangle className="h-6 w-6 text-ws-orange flex-shrink-0 mt-0.5" />
            <div>
              <h2 className="text-lg font-bold text-white mb-2">Ambiente de Alto Risco</h2>
              <p className="text-gray-300">
                O estaleiro é um ambiente de operações portuárias com risco elevado. O não cumprimento das regras de segurança pode resultar em acidentes graves.
              </p>
            </div>
          </div>
        </div>

        {/* Prohibited Items */}
        <div className="bg-ws-dark-lighter border border-ws-dark rounded-xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-red-900/30 rounded-full p-3">
              <X className="h-6 w-6 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-white">Proibido</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: Shirt,
                title: "Regatas ou Camisetas Sem Mangas",
                description: "O uso de regatas e camisetas sem mangas é estritamente proibido.",
              },
              {
                icon: Shirt,
                title: "Shorts ou Calções",
                description: "Não é permitido o uso de shorts ou calções. Use calças compridas.",
              },
              {
                icon: Footprints,
                title: "Sapatos Abertos",
                description: "Chinelos, sandálias e sapatos abertos não são permitidos. Use calçados fechados.",
              },
            ].map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={index} className="flex gap-4 p-4 bg-ws-dark rounded-lg border border-red-900/30">
                  <IconComponent className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-white">{item.title}</h3>
                    <p className="text-gray-400 text-sm mt-1">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Required PPE */}
        <div className="bg-ws-dark-lighter border border-ws-dark rounded-xl p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-green-900/30 rounded-full p-3">
              <CheckCircle className="h-6 w-6 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-white">Obrigatório</h2>
          </div>

          <div className="space-y-4">
            {[
              {
                title: "Capacete de Segurança",
                description: "Uso obrigatório em todas as áreas operacionais do estaleiro.",
                areas: "Áreas de Operação",
              },
              {
                title: "Botas de Segurança",
                description: "Botas com biqueira de aço com classificação de segurança apropriada.",
                areas: "Áreas de Operação",
              },
              {
                title: "Colete de Segurança",
                description: "Colete refletor para melhor visibilidade em áreas de movimento de veículos.",
                areas: "Áreas Externas",
              },
              {
                title: "Calça Comprida",
                description: "Calças de tecido resistente que cubra todo o comprimento das pernas.",
                areas: "Todas as Áreas",
              },
            ].map((item, index) => (
              <div key={index} className="p-4 bg-ws-dark rounded-lg border border-green-900/30">
                <h3 className="font-semibold text-white flex items-center gap-2">
                  <Shield className="h-5 w-5 text-ws-orange" />
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm mt-2">{item.description}</p>
                <div className="mt-3 inline-block bg-ws-dark-lighter px-3 py-1 rounded text-xs text-gray-300">
                  {item.areas}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Wilson Sons Security Video */}
        <div className="bg-ws-dark-lighter border border-ws-dark rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Vídeo de Segurança da Wilson Sons</h2>
          <div className="bg-black rounded-lg overflow-hidden aspect-video mb-4 flex items-center justify-center">
            <p className="text-gray-500 text-center">
              Reprodutor de vídeo da Wilson Sons<br/>
              <span className="text-sm">(Integração com conteúdo da empresa)</span>
            </p>
          </div>
          <p className="text-gray-400 text-sm">
            Assista ao vídeo oficial da Wilson Sons sobre segurança no estaleiro para compreender melhor os protocolos.
          </p>
        </div>

        {/* Important Notes */}
        <div className="bg-yellow-900/10 border border-yellow-900/30 rounded-xl p-6 mb-8">
          <h3 className="font-bold text-white mb-3">Informações Importantes</h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-ws-orange mt-1">•</span>
              <span>Todos os visitantes devem estar adequadamente vestidos e equipados ao chegarem ao estaleiro.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ws-orange mt-1">•</span>
              <span>A equipe de segurança pode negar acesso a visitantes que não cumprem com as regras.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ws-orange mt-1">•</span>
              <span>O descumprimento das regras pode resultar em sanções e impedimento de futuras visitas.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-ws-orange mt-1">•</span>
              <span>Dúvidas sobre segurança devem ser esclarecidas com o acompanhante (Host) da Wilson Sons.</span>
            </li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={onProceed}
            className="flex-1 ws-btn-primary"
          >
            Entendi as Regras - Fazer Quiz
          </button>
          <button
            onClick={onBack}
            className="flex-1 ws-btn-secondary"
          >
            Voltar
          </button>
        </div>
      </div>
    </div>
  );
}
