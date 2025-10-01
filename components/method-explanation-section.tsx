"use client"

import { Button } from "@/components/ui/button"
import { Dna, Zap, Target } from "lucide-react"
import Link from "next/link"

export default function MethodExplanationSection() {
  const pillars = [
    {
      icon: <Dna className="w-8 h-8" />,
      title: "Descompressão Axial",
      description: "Libera a pressão acumulada nos discos intervertebrais, recuperando altura natural.",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Reativação Cartilaginosa",
      description: "Estimula a cartilagem residual, despertando um potencial adormecido.",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "Fixação Neuromuscular",
      description: "Reprograma o sistema nervoso para consolidar os ganhos e torná-los permanentes.",
    },
  ]

  return (
    <section className="relative z-10 py-24 px-6 bg-black">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20" />

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
            O Método IeX é fundamentado em <span className="text-cyan-300 font-extrabold">3 Pilares Científicos</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Um protocolo biomecânico avançado que desbloqueia centímetros ocultos da sua altura real.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-4 mb-8">
              <p className="text-lg text-white leading-relaxed">
                O Método IeX foi desenvolvido para descomprimir sua coluna e articulações, corrigindo desalinhamentos e
                ativando o potencial máximo da sua genética.
              </p>
              <p className="text-lg text-white leading-relaxed">Ele funciona em 3 pilares principais:</p>
            </div>

            {pillars.map((pillar, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-6 hover:border-purple-400/40 transition-all duration-300 group"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center text-purple-400 group-hover:text-cyan-400 transition-colors duration-300">
                    {pillar.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors duration-300">
                      {pillar.title}
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{pillar.description}</p>
                  </div>
                </div>
              </div>
            ))}

            <div className="pt-8">
              <Link href="/quiz">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-8 py-4 text-lg font-bold rounded-full shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300"
                >
                  REVELAR MEU POTENCIAL
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="relative w-full h-96 lg:h-[600px] flex items-center justify-center overflow-hidden rounded-2xl">
              <img
                src="/images/new-posture-transformation.png"
                alt="Comparação de postura mostrando o ganho de altura com o Método IeX"
                className="w-full h-full object-contain mix-blend-screen opacity-90 filter brightness-110"
              />
              {/* Overlay sutil para integrar melhor com o fundo */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 to-cyan-900/10 pointer-events-none rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
