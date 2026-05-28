import { useState } from "react";
import { AlertTriangle, CheckCircle, Shield, MapPin, Users, Zap, ChevronRight } from "lucide-react";
import Layout from "@/components/Layout";
import SchedulingForm from "@/components/SchedulingForm";
import SecurityRules from "@/components/SecurityRules";
import SafetyQuiz from "@/components/SafetyQuiz";

type PageSection = "home" | "scheduling" | "security" | "quiz";

export default function Index() {
  const [currentSection, setCurrentSection] = useState<PageSection>("home");
  const [quizPassed, setQuizPassed] = useState(false);

  const handleScheduling = () => {
    setCurrentSection("scheduling");
  };

  const handleBack = () => {
    setCurrentSection("home");
    setQuizPassed(false);
  };

  const renderSection = () => {
    switch (currentSection) {
      case "scheduling":
        return (
          <SchedulingForm 
            quizPassed={quizPassed}
            onBack={handleBack}
            onSecurityClick={() => setCurrentSection("security")}
            onQuizClick={() => setCurrentSection("quiz")}
          />
        );
      case "security":
        return (
          <SecurityRules 
            onBack={() => setCurrentSection("scheduling")}
            onProceed={() => setCurrentSection("quiz")}
          />
        );
      case "quiz":
        return (
          <SafetyQuiz 
            onBack={() => setCurrentSection("security")}
            onPassed={() => {
              setQuizPassed(true);
              setCurrentSection("scheduling");
            }}
          />
        );
      default:
        return <HomePage onStart={handleScheduling} />;
    }
  };

  return (
    <Layout>
      {renderSection()}
    </Layout>
  );
}

function HomePage({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-ws-dark via-ws-dark to-ws-dark-lighter py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="ws-heading mb-4">
              Sistema de Gestão de Visitas
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
              Agende sua visita aos portos e estaleiros da Wilson Sons de forma segura, organizada e eficiente.
            </p>
            <button
              onClick={onStart}
              className="ws-btn-primary inline-flex items-center gap-2"
            >
              Agendar Visita
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-ws-dark">
        <div className="max-w-7xl mx-auto">
          <h2 className="ws-subheading mb-12 text-center">O Desafio</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="ws-card">
              <div className="flex items-start gap-4">
                <AlertTriangle className="h-8 w-8 text-ws-orange flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold mb-3">Gargalo Operacional</h3>
                  <p className="text-gray-300">
                    Agendamentos manuais geram retrabalho, perda de dados e falta de controle sobre quem está circulando nas áreas operacionais da empresa.
                  </p>
                </div>
              </div>
            </div>

            <div className="ws-card">
              <div className="flex items-start gap-4">
                <Shield className="h-8 w-8 text-ws-orange flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold mb-3">Risco de Segurança</h3>
                  <p className="text-gray-300">
                    O estaleiro é um ambiente de alto risco. Visitantes sem orientação sobre EPIs ou vestimentas adequadas comprometem as normas de segurança do porto.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-ws-dark-lighter">
        <div className="max-w-7xl mx-auto">
          <h2 className="ws-subheading mb-12 text-center">Nossa Solução</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-ws-orange rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">Agendamento</h3>
              <p className="text-gray-400">
                Interface simples para registrar visitantes, motivo da visita e acompanhante responsável.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-ws-orange rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">Centralização</h3>
              <p className="text-gray-400">
                Todos os dados armazenados em um único banco de dados centralizado para controle e rastreabilidade.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-ws-orange rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2">Automação</h3>
              <p className="text-gray-400">
                Notificações automáticas e confirmações com regras de segurança para garantir conformidade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-ws-dark">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="ws-subheading mb-6">Pronto para agendar sua visita?</h2>
          <p className="text-gray-300 mb-8 text-lg">
            O processo é rápido, seguro e garante que você tenha todas as informações necessárias para uma visita segura aos nossos estaleiros.
          </p>
          <button
            onClick={onStart}
            className="ws-btn-primary inline-flex items-center gap-2"
          >
            Iniciar Agendamento
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* Process Flow */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-ws-dark-lighter">
        <div className="max-w-7xl mx-auto">
          <h2 className="ws-subheading mb-12 text-center">Como Funciona</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { num: 1, title: "Registre-se", desc: "Forneça seus dados e informações de contato" },
              { num: 2, title: "Segurança", desc: "Conheça as regras de EPI e vestuário" },
              { num: 3, title: "Quiz", desc: "Confirme seu entendimento das regras" },
              { num: 4, title: "Confirmação", desc: "Receba confirmação e detalhes da visita" },
            ].map((step) => (
              <div key={step.num} className="relative">
                <div className="bg-ws-orange rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                  {step.num}
                </div>
                <h3 className="font-bold text-center mb-2">{step.title}</h3>
                <p className="text-gray-400 text-center text-sm">{step.desc}</p>
                {step.num < 4 && (
                  <div className="hidden md:block absolute top-6 -right-3 text-ws-orange text-2xl">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
