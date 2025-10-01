"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, TrendingUp, Target, Award, Zap } from "lucide-react"

export default function QuizResultsPage() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const [selectedPoint, setSelectedPoint] = useState<string | null>(null)
  const [showElements, setShowElements] = useState(false)
  const [results, setResults] = useState({
    currentHeight: 170,
    predictedHeight: 176,
    growthPotential: "6-10",
    successChance: 85,
    completionPercentage: 23,
    guaranteedGrowth: 3,
  })

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const heightFromUrl = urlParams.get("height")
    const heightFromStorage = localStorage.getItem("userHeight")

    const userHeight = heightFromUrl
      ? Number.parseInt(heightFromUrl)
      : heightFromStorage
        ? Number.parseInt(heightFromStorage)
        : 170

    const growthPotential = Math.floor(Math.random() * 6) + 5 // 5-10 cm
    const guaranteedGrowth = Math.floor(Math.random() * 4) + 2 // 2-5 cm

    setResults({
      currentHeight: userHeight,
      predictedHeight: userHeight + growthPotential,
      growthPotential: `${Math.max(5, growthPotential - 2)}-${growthPotential}`,
      successChance: 85,
      completionPercentage: 23,
      guaranteedGrowth: guaranteedGrowth,
    })

    setMounted(true)
    setTimeout(() => setShowElements(true), 300)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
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

      <div className="relative z-10 px-6 py-8 max-w-md mx-auto">
        {/* Header */}
        <div
          className={`flex items-center justify-between mb-8 transition-all duration-800 ${showElements ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}
        >
          <button
            onClick={() => router.back()}
            className="p-2 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center">
            <Award className="w-4 h-4" />
          </div>
        </div>

        {/* Title */}
        <div
          className={`text-center mb-8 transition-all duration-800 delay-200 ${showElements ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
            Seu Relatório de Crescimento
          </h1>
          <p className="text-purple-200/80 text-sm">Análise completa do seu potencial</p>
        </div>

        {/* Height Cards */}
        <div
          className={`grid grid-cols-2 gap-4 mb-6 transition-all duration-800 delay-400 ${showElements ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          {/* Current Height */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="text-center">
              <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-purple-500/30 flex items-center justify-center">
                <div className="w-3 h-3 bg-purple-400 rounded-full" />
              </div>
              <p className="text-xs text-purple-200/70 mb-1">Altura atual</p>
              <p className="text-xl font-bold">{results.currentHeight} cm</p>
            </div>
          </div>

          {/* Predicted Height */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 hover:bg-white/15 transition-all duration-300">
            <div className="text-center">
              <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-cyan-500/30 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-cyan-400" />
              </div>
              <p className="text-xs text-purple-200/70 mb-1">Altura prevista</p>
              <p className="text-xl font-bold">{results.predictedHeight} cm</p>
            </div>
          </div>
        </div>

        {/* Growth Chart */}
        <div
          className={`bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-white/20 transition-all duration-800 delay-800 ${showElements ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-purple-400" />
            Curva de Crescimento
          </h3>
          <div className="overflow-x-auto">
            <div className="relative h-32 min-w-[300px]">
              <svg className="w-full h-full" viewBox="0 0 300 120">
                <defs>
                  <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#06b6d4" />
                  </linearGradient>
                </defs>

                {/* Grid lines */}
                {[...Array(5)].map((_, i) => (
                  <line
                    key={i}
                    x1="0"
                    y1={20 + i * 20}
                    x2="300"
                    y2={20 + i * 20}
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="1"
                  />
                ))}

                <path
                  d="M 20 100 Q 80 90 150 70 T 280 40"
                  stroke="url(#curveGradient)"
                  strokeWidth="5"
                  fill="none"
                  strokeLinecap="round"
                  className="drop-shadow-lg filter drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]"
                />

                <circle
                  cx="20"
                  cy="100"
                  r="4"
                  fill="#a855f7"
                  className="cursor-pointer hover:r-6 transition-all drop-shadow-md hover:drop-shadow-[0_0_12px_rgba(168,85,247,0.8)]"
                  onClick={() => setSelectedPoint(selectedPoint === "current" ? null : "current")}
                />

                <circle
                  cx="150"
                  cy="70"
                  r="4"
                  fill="#8b5cf6"
                  className="cursor-pointer hover:r-6 transition-all drop-shadow-md hover:drop-shadow-[0_0_12px_rgba(139,92,246,0.8)]"
                  onClick={() => setSelectedPoint(selectedPoint === "middle" ? null : "middle")}
                />

                <circle
                  cx="280"
                  cy="40"
                  r="4"
                  fill="#06b6d4"
                  className="cursor-pointer hover:r-6 transition-all drop-shadow-md hover:drop-shadow-[0_0_12px_rgba(6,182,212,0.8)]"
                  onClick={() => setSelectedPoint(selectedPoint === "future" ? null : "future")}
                />
              </svg>

              {/* Labels */}
              <div className="absolute bottom-2 left-4 text-xs text-purple-200/70">Atual</div>
              <div className="absolute bottom-2 right-4 text-xs text-purple-200/70">Potencial</div>

              {selectedPoint && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 bg-black/90 backdrop-blur-sm rounded-lg p-3 border border-purple-400/50 text-center animate-in fade-in-0 zoom-in-95 duration-200">
                  {selectedPoint === "current" && (
                    <div>
                      <p className="text-sm font-semibold text-purple-300">Altura Atual</p>
                      <p className="text-lg font-bold">{results.currentHeight} cm</p>
                    </div>
                  )}
                  {selectedPoint === "middle" && (
                    <div>
                      <p className="text-sm font-semibold text-purple-300">Potencial de 1 mês de IeX</p>
                      <p className="text-lg font-bold">{results.currentHeight + results.guaranteedGrowth} cm</p>
                    </div>
                  )}
                  {selectedPoint === "future" && (
                    <div>
                      <p className="text-sm font-semibold text-cyan-300">Potencial Máximo</p>
                      <p className="text-lg font-bold">{results.predictedHeight} cm</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Growth Potential */}
        <div
          className={`bg-gradient-to-r from-purple-600/20 to-cyan-600/20 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-purple-400/30 transition-all duration-800 delay-600 ${showElements ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <div className="text-center">
            <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Potencial de Crescimento</h3>
            <p className="text-2xl font-bold text-transparent bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text">
              +{results.growthPotential.split("-")[0]} até +{results.growthPotential.split("-")[1]} cm
            </p>
            <p className="text-sm text-purple-200/70 mt-1">Você pode crescer até +6 a +10 cm</p>
          </div>
        </div>

        {/* Info Cards */}
        <div
          className={`grid grid-cols-2 gap-4 mb-8 transition-all duration-800 delay-1000 ${showElements ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          {/* Guaranteed Growth */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="text-center">
              <Target className="w-6 h-6 mx-auto mb-2 text-purple-400" />
              <p className="text-xs text-purple-200/70 mb-1">Crescimento garantido em 1 mês</p>
              <p className="text-lg font-bold text-green-400">{results.guaranteedGrowth} cm</p>
            </div>
          </div>

          {/* Maximum Potential */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="text-center">
              <div className="w-6 h-6 mx-auto mb-2 rounded-full bg-purple-500/30 flex items-center justify-center">
                <div className="w-2 h-2 bg-purple-400 rounded-full" />
              </div>
              <p className="text-xs text-purple-200/70 mb-1">Crescimento máximo</p>
              <p className="text-lg font-bold text-yellow-400">{results.predictedHeight - results.currentHeight} cm</p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div
          className={`transition-all duration-800 delay-1200 ${showElements ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          <div className="text-center mb-6">
            <p className="text-sm text-purple-200/80 leading-relaxed">
              Seu protocolo personalizado foi criado com base nas suas respostas para entregar o melhor resultado no
              menor tempo possível...
            </p>
            <p className="text-sm text-purple-200/80 mt-2 font-semibold">
              Comece agora e veja resultados em apenas 30 dias.
            </p>
          </div>

          <button
            onClick={() => router.push("/quiz/plans")}
            className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <div className="flex items-center justify-center space-x-2">
              <Zap className="w-5 h-5" />
              <span>Revele meu plano de crescimento</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
