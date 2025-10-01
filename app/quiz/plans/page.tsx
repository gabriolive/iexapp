"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Star, Zap, Target, Trophy, Clock, User, Check } from "lucide-react"
import { useRouter } from "next/navigation"
import PlanSelectionPopup from "@/components/plan-selection-popup"

export default function PlansPage() {
  const router = useRouter()
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [showPopup, setShowPopup] = useState(false)
  const [popupPlan, setPopupPlan] = useState<any>(null)

  const plans = [
    {
      id: "primary",
      name: "IeX Primary",
      color: "from-purple-500 to-purple-600",
      borderColor: "border-purple-500/30",
      icon: <Zap className="w-8 h-8 text-purple-400" />,
      ideal: "Ideal para quem quer dar o primeiro passo e desbloquear o crescimento.",
      features: ["Rotina leve", "15 min/dia", "Protocolo de 45 dias", "Ganho esperado +2 a +4 cm"],
      price: "R$14,90",
      popular: false,
      protocol: "45 dias",
      expectedGain: "2 a 4 cm",
      checkoutUrl: "https://pay.hub.la/2GJFDTpngilT51bKwCaN",
      checkoutUrlWithCommunity: "https://pay.hub.la/J6IEeY4LCFVhdrOP89dq",
    },
    {
      id: "focus",
      name: "IeX Focus",
      color: "from-green-500 to-green-600",
      borderColor: "border-green-500/30",
      icon: <Target className="w-8 h-8 text-green-400" />,
      ideal: "Ideal para quem busca evolução rápida e resultados visíveis.",
      features: ["Treinos progressivos", "20 min/dia", "Protocolo de 30 dias", "Ganho esperado +3 a +6 cm"],
      price: "R$19,90",
      popular: true,
      protocol: "30 dias",
      expectedGain: "3 a 6 cm",
      checkoutUrl: "https://pay.hub.la/tGbo9vPYreDjQiJJRhhQ",
      checkoutUrlWithCommunity: "https://pay.hub.la/fjiejunsRbm9y3eo3Dqh",
    },
    {
      id: "intensive",
      name: "IeX Intensive",
      color: "from-yellow-500 to-yellow-600",
      borderColor: "border-yellow-500/30",
      icon: <Trophy className="w-8 h-8 text-yellow-400" />,
      ideal: "Ideal para quem não aceita limites e quer crescer no menor tempo.",
      features: ["Protocolo intensivo", "14 dias", "Suporte estratégico ✔️", "Ganho esperado +5 a +8 cm"],
      price: "R$29,90",
      popular: false,
      protocol: "14 dias",
      expectedGain: "5 a 8 cm",
      checkoutUrl: "https://pay.hub.la/7xDmp3LqBf1BSYWmszO6",
      checkoutUrlWithCommunity: "https://pay.hub.la/QjCXaRScHz8WMzE8sQcG",
    },
  ]

  const handlePlanSelection = (plan: any) => {
    setSelectedPlan(plan.id)
    setPopupPlan(plan)
    setShowPopup(true)
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-black to-cyan-900/30 animate-pulse" />

      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-purple-400/30 rounded-full animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d="M10,20 Q30,10 50,20 T90,20 M10,80 Q30,90 50,80 T90,80"
            stroke="url(#dnaGradient)"
            strokeWidth="0.5"
            fill="none"
            className="animate-pulse"
          />
          <defs>
            <linearGradient id="dnaGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 p-6 max-w-md mx-auto">
        <div className="flex items-center gap-4 mb-8 animate-fade-in">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.back()}
            className="text-white/70 hover:text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="text-2xl font-black text-white">
            <span className="text-purple-400">I</span>
            <span className="text-cyan-400">e</span>
            <span
              className="inline-block font-black relative"
              style={{
                color: "#00E5FF",
                background: "linear-gradient(90deg, #8A2BE2 0%, #00E5FF 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                filter: "drop-shadow(0 0 15px #8A2BE2) drop-shadow(0 0 25px #00E5FF)",
                textShadow: "0 0 30px rgba(138, 43, 226, 0.6), 0 0 50px rgba(0, 229, 255, 0.4)",
              }}
            >
              X
            </span>
          </div>
        </div>

        <div className="text-center mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <h1 className="text-3xl font-bold text-white mb-4">Planos ieX</h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            Escolha o plano ieX ideal para desbloquear sua altura real e transformar sua postura
          </p>
        </div>

        <div className="space-y-6">
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              className={`relative bg-black/90 backdrop-blur-sm rounded-2xl p-6 border ${plan.borderColor} shadow-2xl animate-fade-in-up transition-all duration-300 hover:scale-[1.02] hover:shadow-purple-500/20`}
              style={{ animationDelay: `${(index + 1) * 0.2}s` }}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-green-500 to-green-600 text-white text-sm font-bold px-4 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    Mais Popular
                  </div>
                </div>
              )}

              <div className="bg-purple-600/20 border border-purple-500/30 rounded-lg p-4 mb-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-center gap-2">
                    <Clock className="w-4 h-4 text-purple-400" />
                    <span className="text-sm text-purple-300 font-medium">Protocolo de {plan.protocol}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <User className="w-4 h-4 text-cyan-400" />
                    <span className="text-sm text-cyan-300 font-medium">Ganho esperado: {plan.expectedGain}</span>
                  </div>
                  <div className="text-center pt-2 border-t border-purple-500/20">
                    <span className="text-xs text-gray-300 font-medium">Ideal para:</span>
                  </div>
                </div>
              </div>

              <div className="text-center mb-6">
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${plan.color} mb-4`}
                >
                  {plan.icon}
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">{plan.name}</h2>
                <p className="text-gray-300 text-sm leading-relaxed">{plan.ideal}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400 text-xs">Intensidade</span>
                  <span className="text-gray-400 text-xs">
                    {plan.id === "primary" ? "40%" : plan.id === "focus" ? "70%" : "100%"}
                  </span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2 mb-4">
                  <div
                    className={`h-2 rounded-full bg-gradient-to-r ${plan.color} transition-all duration-1000 ease-out`}
                    style={{
                      width: plan.id === "primary" ? "40%" : plan.id === "focus" ? "70%" : "100%",
                      animationDelay: `${(index + 1) * 0.5}s`,
                    }}
                  />
                </div>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="text-center">
                    <div className="text-xs text-gray-400 mb-1">Velocidade</div>
                    <div className="flex justify-center space-x-1">
                      {[...Array(3)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-6 rounded-sm ${
                            (plan.id === "primary" && i < 1) ||
                            (plan.id === "focus" && i < 2) ||
                            (plan.id === "intensive" && i < 3)
                              ? `bg-gradient-to-t ${plan.color}`
                              : "bg-gray-700"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="text-xs text-gray-400 mb-1">Resultados</div>
                    <div className="flex justify-center space-x-1">
                      {[...Array(3)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-6 rounded-sm ${
                            (plan.id === "primary" && i < 1) ||
                            (plan.id === "focus" && i < 2) ||
                            (plan.id === "intensive" && i < 3)
                              ? `bg-gradient-to-t ${plan.color}`
                              : "bg-gray-700"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="text-xs text-gray-400 mb-1">Suporte</div>
                    <div className="flex justify-center space-x-1">
                      {[...Array(3)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-6 rounded-sm ${
                            (plan.id === "primary" && i < 1) ||
                            (plan.id === "focus" && i < 2) ||
                            (plan.id === "intensive" && i < 3)
                              ? `bg-gradient-to-t ${plan.color}`
                              : "bg-gray-700"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${plan.color}`} />
                    <span className="text-gray-200 text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-white mb-1">{plan.price}</div>
                <div className="text-gray-400 text-sm">pagamento único</div>
              </div>

              <Button
                className={`w-full bg-gradient-to-r ${plan.color} hover:opacity-90 text-white font-semibold py-3 rounded-xl transition-all duration-300 transform hover:scale-[1.02]`}
                onClick={() => handlePlanSelection(plan)}
              >
                {plan.id === "primary" ? "Escolher Plano Primary" : plan.id === "focus" ? "IeX Focus" : "Intensive"}
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-black/90 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/30 shadow-2xl animate-fade-in-up">
          <h3 className="text-xl font-bold text-white mb-6 text-center">Recursos</h3>

          <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-purple-500/50 scrollbar-track-gray-800/50">
            <div className="min-w-[600px]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-4 px-3 text-gray-400 font-medium min-w-[140px]">Recurso</th>
                    <th className="text-center py-4 px-3 text-purple-400 font-medium min-w-[120px]">Primary</th>
                    <th className="text-center py-4 px-3 text-green-400 font-medium min-w-[120px]">Focus</th>
                    <th className="text-center py-4 px-3 text-yellow-400 font-medium min-w-[120px]">Intensive</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-4 px-3 text-gray-300 font-medium">Duração do protocolo</td>
                    <td className="py-4 px-3 text-center text-white">45 dias</td>
                    <td className="py-4 px-3 text-center text-white">30 dias</td>
                    <td className="py-4 px-3 text-center text-white">14 dias</td>
                  </tr>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-4 px-3 text-gray-300 font-medium">Tempo diário necessário</td>
                    <td className="py-4 px-3 text-center text-white">15 min/dia</td>
                    <td className="py-4 px-3 text-center text-white">20 min/dia</td>
                    <td className="py-4 px-3 text-center text-white">20–30 min/dia</td>
                  </tr>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-4 px-3 text-gray-300 font-medium">Ganho esperado</td>
                    <td className="py-4 px-3 text-center text-white">+4 a +6 cm</td>
                    <td className="py-4 px-3 text-center text-white">+6 a +8 cm</td>
                    <td className="py-4 px-3 text-center text-white">+8 a +12 cm</td>
                  </tr>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-4 px-3 text-gray-300 font-medium">Suporte</td>
                    <td className="py-4 px-3 text-center text-white">E-mail</td>
                    <td className="py-4 px-3 text-center text-white">WhatsApp</td>
                    <td className="py-4 px-3 text-center">
                      <div className="flex items-center justify-center gap-1 text-white">
                        Estratégico <Check className="w-4 h-4 text-green-400" />
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-800/50">
                    <td className="py-4 px-3 text-gray-300 font-medium">Personalização</td>
                    <td className="py-4 px-3 text-center text-white">Básica</td>
                    <td className="py-4 px-3 text-center text-white">Intermediária</td>
                    <td className="py-4 px-3 text-center text-white">Completa</td>
                  </tr>
                  <tr>
                    <td className="py-4 px-3 text-gray-300 font-bold">Preço</td>
                    <td className="py-4 px-3 text-center text-purple-400 font-bold text-lg">R$ 14,90</td>
                    <td className="py-4 px-3 text-center text-green-400 font-bold text-lg">R$ 19,90</td>
                    <td className="py-4 px-3 text-center text-yellow-400 font-bold text-lg">R$ 29,90</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="flex justify-center mt-2">
              <div className="text-xs text-gray-500 flex items-center gap-1">
                <span>←</span>
                <span>Arraste para ver mais</span>
                <span>→</span>
              </div>
            </div>
          </div>
        </div>

        <div
          className="mt-16 bg-black/90 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/30 shadow-2xl animate-fade-in-up"
          style={{ animationDelay: "1.6s" }}
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              Resultados <span className="text-purple-400">Reais</span>
            </h3>
            <p className="text-gray-300 text-lg">Veja o que nossos alunos conseguiram com o Método IeX</p>
          </div>

          <div className="grid gap-6 mb-8">
            {/* Card 1 */}
            <div className="bg-black/60 border border-cyan-500/30 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-white font-bold text-lg">Carlos Silva, 24 anos</h4>
                  <p className="text-cyan-400 text-sm">IeX Focus</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-purple-400">+6cm</div>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-300 text-sm">
                "Em 30 dias consegui ganhar 6cm de altura. Minha postura melhorou muito e me sinto mais confiante!"
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-black/60 border border-purple-500/30 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-white font-bold text-lg">Ana Costa, 28 anos</h4>
                  <p className="text-purple-400 text-sm">IeX Primary</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-cyan-400">+4cm</div>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-300 text-sm">
                "Resultado incrível! Além da altura, minha dor nas costas desapareceu completamente."
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-black/60 border border-yellow-500/30 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-white font-bold text-lg">João Santos, 22 anos</h4>
                  <p className="text-yellow-400 text-sm">IeX Intensive</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-yellow-400">+8cm</div>
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-300 text-sm">
                "Em apenas 14 dias ganhei 8cm! O protocolo intensivo realmente funciona. Recomendo demais!"
              </p>
            </div>
          </div>

          {/* Métricas */}
          <div className="grid grid-cols-1 gap-4 text-center">
            <div className="bg-purple-600/20 border border-purple-500/30 rounded-lg p-4">
              <div className="text-2xl font-bold text-purple-400 mb-1">97%</div>
              <div className="text-gray-300 text-sm">dos usuários relataram aumento de confiança</div>
            </div>
            <div className="bg-cyan-600/20 border border-cyan-500/30 rounded-lg p-4">
              <div className="text-2xl font-bold text-cyan-400 mb-1">5.4cm</div>
              <div className="text-gray-300 text-sm">de média de ganho de altura em 30 dias</div>
            </div>
            <div className="bg-purple-600/20 border border-purple-500/30 rounded-lg p-4">
              <div className="text-2xl font-bold text-purple-400 mb-1">3.500+</div>
              <div className="text-gray-300 text-sm">pessoas transformadas pelo método</div>
            </div>
          </div>
        </div>

        <div
          className="mt-8 bg-black/90 backdrop-blur-sm rounded-2xl p-8 border border-cyan-500/30 shadow-2xl animate-fade-in-up"
          style={{ animationDelay: "1.8s" }}
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-white mb-4">
              Perguntas <span className="text-cyan-400">Frequentes</span>
            </h3>
          </div>

          <div className="space-y-4">
            <details className="group bg-black/60 border border-purple-500/30 rounded-xl">
              <summary className="flex items-center justify-between p-6 cursor-pointer text-white font-semibold hover:text-purple-400 transition-colors">
                Qual plano é o mais recomendado para iniciantes?
                <span className="text-purple-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="px-6 pb-6 text-gray-300">
                O IeX Primary é ideal para iniciantes, com rotina leve de 15 min/dia e protocolo de 45 dias. É perfeito
                para quem quer dar o primeiro passo.
              </div>
            </details>

            <details className="group bg-black/60 border border-cyan-500/30 rounded-xl">
              <summary className="flex items-center justify-between p-6 cursor-pointer text-white font-semibold hover:text-cyan-400 transition-colors">
                Quanto tempo leva para ver os primeiros resultados?
                <span className="text-cyan-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="px-6 pb-6 text-gray-300">
                Os primeiros resultados aparecem entre 7 a 14 dias, com melhora na postura e redução de dores. O ganho
                de altura começa a ser perceptível após 2-3 semanas.
              </div>
            </details>

            <details className="group bg-black/60 border border-purple-500/30 rounded-xl">
              <summary className="flex items-center justify-between p-6 cursor-pointer text-white font-semibold hover:text-purple-400 transition-colors">
                Posso mudar de plano depois de começar?
                <span className="text-purple-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="px-6 pb-6 text-gray-300">
                Sim! Você pode fazer upgrade para um plano mais intensivo a qualquer momento. Entre em contato conosco
                para fazer a mudança.
              </div>
            </details>

            <details className="group bg-black/60 border border-cyan-500/30 rounded-xl">
              <summary className="flex items-center justify-between p-6 cursor-pointer text-white font-semibold hover:text-cyan-400 transition-colors">
                Os exercícios são difíceis de executar?
                <span className="text-cyan-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="px-6 pb-6 text-gray-300">
                Não! Os exercícios são simples e podem ser feitos em casa. Começamos com movimentos básicos e evoluímos
                gradualmente conforme seu progresso.
              </div>
            </details>

            <details className="group bg-black/60 border border-purple-500/30 rounded-xl">
              <summary className="flex items-center justify-between p-6 cursor-pointer text-white font-semibold hover:text-purple-400 transition-colors">
                Preciso de equipamentos especiais?
                <span className="text-purple-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="px-6 pb-6 text-gray-300">
                Não é necessário nenhum equipamento especial. Todos os exercícios podem ser realizados apenas com o peso
                do corpo, em qualquer lugar.
              </div>
            </details>

            <details className="group bg-black/60 border border-cyan-500/30 rounded-xl">
              <summary className="flex items-center justify-between p-6 cursor-pointer text-white font-semibold hover:text-cyan-400 transition-colors">
                Os resultados são permanentes?
                <span className="text-cyan-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="px-6 pb-6 text-gray-300">
                Sim! Uma vez que você corrige sua postura e descomprime a coluna, os resultados são duradouros.
                Recomendamos exercícios de manutenção.
              </div>
            </details>

            <details className="group bg-black/60 border border-purple-500/30 rounded-xl">
              <summary className="flex items-center justify-between p-6 cursor-pointer text-white font-semibold hover:text-purple-400 transition-colors">
                Qual a diferença principal entre os planos?
                <span className="text-purple-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="px-6 pb-6 text-gray-300">
                A principal diferença está na intensidade e velocidade dos resultados. O Primary é mais gradual, o Focus
                é equilibrado, e o Intensive oferece resultados máximos no menor tempo.
              </div>
            </details>
          </div>
        </div>

        <div className="mt-12 text-center animate-fade-in-up" style={{ animationDelay: "2s" }}>
          <a href="https://wa.me/553981188931" target="_blank" rel="noopener noreferrer" className="inline-block">
            <button
              className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 text-lg"
              style={{
                filter: "drop-shadow(0 0 20px rgba(138, 43, 226, 0.4)) drop-shadow(0 0 25px rgba(0, 229, 255, 0.3))",
                boxShadow:
                  "0 0 30px rgba(138, 43, 226, 0.3), 0 0 40px rgba(0, 229, 255, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
              }}
            >
              Fale com um Especialista
            </button>
          </a>
        </div>

        <div className="mt-12 text-center animate-fade-in" style={{ animationDelay: "0.8s" }}>
          <p className="text-gray-400 text-sm">Garantia de 7 dias ou seu dinheiro de volta</p>
        </div>
      </div>

      <PlanSelectionPopup isOpen={showPopup} onClose={() => setShowPopup(false)} selectedPlan={popupPlan} />

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes fade-in-up {
          from { 
            opacity: 0; 
            transform: translateY(20px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}
