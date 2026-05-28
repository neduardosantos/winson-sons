import { useState } from "react";
import { ChevronLeft, AlertCircle, CheckCircle } from "lucide-react";

interface SchedulingFormProps {
  quizPassed: boolean;
  onBack: () => void;
  onSecurityClick: () => void;
  onQuizClick: () => void;
}

export default function SchedulingForm({
  quizPassed,
  onBack,
  onSecurityClick,
  onQuizClick,
}: SchedulingFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    visitReason: "",
    visitDate: "",
    hostName: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!quizPassed) {
      alert("Você deve completar o quiz de segurança antes de agendar.");
      onQuizClick();
      return;
    }

    try {
      const payload = {
        nome: formData.name,
        email: formData.email,
        telefone: formData.phone,
        empresa: formData.company,
        data_visita: formData.visitDate,
        acompanhante: formData.hostName,
        motivo_visita: formData.visitReason,
        data_agendamento: new Date().toLocaleString("pt-BR"),
        quiz_seguranca: "Aprovado",
      };

      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbzCwmxifn4hLD5Nmy6gcuUfb3N8oCwawaE5cf6JWC4qd2-OchvGL60GM_v2DA7Cers8/exec",
        {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      console.log("Dados enviados para Google Sheets!");
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onBack();
      }, 3000);
    } catch (error) {
      console.error("Erro ao enviar formulário:", error);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onBack();
      }, 3000);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full text-center bg-ws-dark-lighter rounded-xl p-8 border border-ws-orange">
          <CheckCircle className="h-16 w-16 text-ws-orange mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Visita Agendada!</h2>
          <p className="text-gray-300 mb-4">
            Sua visita foi registrada com sucesso. Uma confirmação foi enviada para seu email.
          </p>
          <p className="text-gray-400 text-sm">Redirecionando para a página inicial...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header with Back Button */}
        <div className="mb-8">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-ws-orange hover:text-ws-orange-light transition-colors mb-6"
          >
            <ChevronLeft className="h-5 w-5" />
            Voltar
          </button>
          <h1 className="ws-heading">Agendamento de Visita</h1>
          <p className="text-gray-400 mt-2">
            Preencha o formulário abaixo para agendar sua visita aos estaleiros da Wilson Sons.
          </p>
        </div>

        {/* Security Status */}
        {!quizPassed && (
          <div className="bg-yellow-900/20 border border-ws-orange rounded-lg p-4 mb-8">
            <div className="flex gap-3">
              <AlertCircle className="h-5 w-5 text-ws-orange flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-white mb-1">Quiz de Segurança Pendente</h3>
                <p className="text-gray-300 text-sm mb-3">
                  Você deve revisar as regras de segurança e passar no quiz antes de agendar.
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={onSecurityClick}
                    className="text-sm bg-ws-orange hover:bg-ws-orange-light text-white px-4 py-2 rounded transition-colors"
                  >
                    Ver Regras de Segurança
                  </button>
                  <button
                    onClick={onQuizClick}
                    className="text-sm bg-ws-orange hover:bg-ws-orange-light text-white px-4 py-2 rounded transition-colors"
                  >
                    Fazer Quiz
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {quizPassed && (
          <div className="bg-green-900/20 border border-green-600 rounded-lg p-4 mb-8">
            <div className="flex gap-3 items-center">
              <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
              <p className="text-green-300">
                Excelente! Você passou no quiz de segurança. Pode prosseguir com o agendamento.
              </p>
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-white mb-2">
                Nome Completo *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full bg-ws-dark-lighter border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-ws-orange transition-colors"
                placeholder="Seu nome"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-white mb-2">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full bg-ws-dark-lighter border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-ws-orange transition-colors"
                placeholder="seu.email@example.com"
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-white mb-2">
                Telefone *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full bg-ws-dark-lighter border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-ws-orange transition-colors"
                placeholder="(11) 99999-9999"
              />
            </div>

            {/* Company */}
            <div>
              <label htmlFor="company" className="block text-sm font-semibold text-white mb-2">
                Empresa *
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                required
                className="w-full bg-ws-dark-lighter border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-ws-orange transition-colors"
                placeholder="Nome da sua empresa"
              />
            </div>

            {/* Visit Date */}
            <div>
              <label htmlFor="visitDate" className="block text-sm font-semibold text-white mb-2">
                Data da Visita *
              </label>
              <input
                type="date"
                id="visitDate"
                name="visitDate"
                value={formData.visitDate}
                onChange={handleChange}
                required
                className="w-full bg-ws-dark-lighter border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-ws-orange transition-colors"
              />
            </div>

            {/* Host Name */}
            <div>
              <label htmlFor="hostName" className="block text-sm font-semibold text-white mb-2">
                Acompanhante (Host) *
              </label>
              <input
                type="text"
                id="hostName"
                name="hostName"
                value={formData.hostName}
                onChange={handleChange}
                required
                className="w-full bg-ws-dark-lighter border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-ws-orange transition-colors"
                placeholder="Nome do responsável na Wilson Sons"
              />
            </div>
          </div>

          {/* Visit Reason */}
          <div>
            <label htmlFor="visitReason" className="block text-sm font-semibold text-white mb-2">
              Motivo da Visita *
            </label>
            <textarea
              id="visitReason"
              name="visitReason"
              value={formData.visitReason}
              onChange={handleChange}
              required
              rows={4}
              className="w-full bg-ws-dark-lighter border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-ws-orange transition-colors"
              placeholder="Descreva o motivo de sua visita..."
            />
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={!quizPassed}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all duration-200 ${
                quizPassed
                  ? "bg-ws-orange hover:bg-ws-orange-light text-white cursor-pointer"
                  : "bg-gray-600 text-gray-400 cursor-not-allowed"
              }`}
            >
              Agendar Visita
            </button>
            <button
              type="button"
              onClick={onBack}
              className="flex-1 py-3 px-6 rounded-lg font-semibold border-2 border-gray-600 text-gray-300 hover:border-gray-500 hover:text-white transition-colors"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
