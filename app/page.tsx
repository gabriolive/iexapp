"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import InteractiveGrowthChart from "@/components/interactive-growth-chart"
import AnimatedFlaskHero from "@/components/animated-flask-hero"
import MethodExplanationSection from "@/components/method-explanation-section"
import SocialProofSection from "@/components/social-proof-section"
import Link from "next/link"

export default function HomePage() {
  const [displayedText, setDisplayedText] = useState("")
  const [showSubheadline, setShowSubheadline] = useState(false)
  const [showCTA, setShowCTA] = useState(false)
  const [showSecondFold, setShowSecondFold] = useState(false)
  const [postureHeadlineText, setPostureHeadlineText] = useState("")
  const [showPostureContent, setShowPostureContent] = useState(false)
  const [showPostureImage, setShowPostureImage] = useState(false)

  const fullText = "Método IeX"
  const postureHeadline = "Você nunca alcançou sua altura real"

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(timer)
        setTimeout(() => setShowSubheadline(true), 500)
        setTimeout(() => setShowCTA(true), 1000)
        setTimeout(() => setShowSecondFold(true), 1500)
      }
    }, 80)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (showSecondFold) {
      let index = 0
      const timer = setInterval(() => {
        if (index < postureHeadline.length) {
          setPostureHeadlineText(postureHeadline.slice(0, index + 1))
          index++
        } else {
          clearInterval(timer)
          setTimeout(() => setShowPostureContent(true), 500)
          setTimeout(() => setShowPostureImage(true), 1000)
        }
      }, 50)

      return () => clearInterval(timer)
    }
  }, [showSecondFold])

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

      <header className="relative z-10 p-6">
        <div className="text-2xl font-black text-white">
          <span className="text-purple-400">I</span>
          <span className="text-cyan-400">e</span>
          <span className="text-white">X</span>
        </div>
      </header>

      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight">
            <span className="text-white font-black">Método </span>
            <span className="text-white font-black">Ie</span>
            <span
              className="inline-block text-5xl md:text-7xl lg:text-9xl font-black relative animate-x-entrance tracking-tighter"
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
            <span className="animate-pulse text-purple-400">|</span>
          </h1>

          <div
            className={`transition-all duration-1000 ${showSubheadline ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto text-balance font-bold tracking-wide">
              Sua coluna pode estar escondendo centímetros da sua altura real. Com o IeX, você pode liberar até 3cm já
              no primeiro mês e ativar todo o seu potencial genético em 30 dias.
            </p>
          </div>

          <div
            className={`transition-all duration-1000 space-y-4 ${showCTA ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
          >
            <Link href="/quiz">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-8 py-4 text-lg font-bold rounded-full shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 animate-pulse"
              >
                Revele meu potencial
              </Button>
            </Link>
            <p className="text-gray-400 text-sm">potencial analisado em 2 minutos</p>

            <div className="mt-8">
              <div className="flex justify-center items-center space-x-8 md:space-x-16 py-8">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-red-500">3-10 cm</div>
                  <div className="text-gray-400 text-sm mt-1">Ganho de altura</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-red-500">20 min</div>
                  <div className="text-gray-400 text-sm mt-1">Por dia</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-red-500">30 dias</div>
                  <div className="text-gray-400 text-sm mt-1">Programa completo</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className={`relative z-10 py-20 px-6 transition-all duration-1000 ${showSecondFold ? "opacity-100" : "opacity-0"}`}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-16">
            {postureHeadlineText}
            <span className="animate-pulse text-purple-400">|</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div
              className={`flex items-center justify-center transition-all duration-1000 order-1 md:order-2 ${showPostureImage ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
            >
              <div className="relative w-full h-96 flex items-center justify-center overflow-hidden">
                <img
                  src="/images/new-height-measurement.png"
                  alt="Comparação de altura mostrando ganho de 7cm com o método IeX"
                  className="w-full h-full object-contain mix-blend-screen opacity-90 filter brightness-110"
                />
                {/* Overlay sutil para integrar melhor com o fundo */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 to-cyan-900/10 pointer-events-none" />
              </div>
            </div>

            <div
              className={`space-y-6 transition-all duration-1000 order-2 md:order-1 ${showPostureContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            >
              <p className="text-lg md:text-xl text-white leading-relaxed">
                Você foi enganado: não é que seu corpo parou de crescer —{" "}
                <span className="text-purple-400">
                  é que sua coluna e articulações foram comprimidas ao longo dos anos.
                </span>
              </p>
              <p className="text-lg md:text-xl text-white leading-relaxed">
                O Método IeX atua na <span className="text-purple-400">descompressão da sua estrutura corporal,</span>{" "}
                corrige desalinhamentos e libera até 3cm já no primeiro mês,{" "}
                <span className="text-purple-400">ativando o potencial máximo da sua genética em apenas 30 dias.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <AnimatedFlaskHero />

      <section className="relative z-10 py-20 px-6">
        <div className="max-w-7xl mx-auto text-center space-y-12">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Visualize seu potencial de crescimento</h2>
            <p className="text-gray-300 text-lg max-w-3xl mx-auto">
              Ajuste os controles abaixo para ver como o Método IeX pode impactar sua altura ao longo do tempo
            </p>
          </div>

          <InteractiveGrowthChart />
        </div>
      </section>

      <SocialProofSection />

      <MethodExplanationSection />
    </div>
  )
}
