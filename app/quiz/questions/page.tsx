"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useRouter } from "next/navigation"

interface Question {
  id: number
  question: string
  options: string[]
  type?: "multiple-choice" | "input"
}

const questions: Question[] = [
  {
    id: 1,
    question: "Qual a altura aproximada do seu pai e da sua mãe?",
    options: [
      "Ambos abaixo de 1,60m",
      "Ambos entre 1,60m - 1,70m",
      "Um acima e outro abaixo de 1,70m",
      "Ambos acima de 1,70m",
    ],
  },
  {
    id: 2,
    question: "Você já sentiu dores frequentes nas articulações (joelhos, tornozelos ou coluna)?",
    options: ["Sim, frequentemente", "Sim, às vezes", "Raramente", "Nunca"],
  },
  {
    id: 3,
    question: "Com que frequência você pratica exercícios físicos por semana?",
    options: ["Nunca", "1–2 vezes", "3–5 vezes", "Todos os dias"],
  },
  {
    id: 4,
    question: "Em média, quantas horas de sono você tem por noite?",
    options: ["Menos de 5h", "5–6h", "7–8h", "Mais de 8h"],
  },
  {
    id: 5,
    question: "Você costuma manter a postura ereta (ombros alinhados, peito aberto) no dia a dia?",
    options: ["Nunca", "Raramente", "Às vezes", "Sempre"],
  },
  {
    id: 6,
    question: "Você consome alimentos ricos em cálcio e proteínas (ex: leite, ovos, carnes, vegetais verdes)?",
    options: ["Nunca", "Raramente", "Algumas vezes na semana", "Todos os dias"],
  },
  {
    id: 7,
    question: "Você passa mais tempo:",
    options: [
      "Sempre sentado (8h+ por dia)",
      "Mais sentado que em pé",
      "Mais em pé que sentado",
      "Sempre ativo/em movimento",
    ],
  },
  {
    id: 8,
    question: "Para finalizar, informe sua idade e altura atual:",
    options: [],
    type: "input",
  },
]

export default function QuizQuestionsPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [showQuestion, setShowQuestion] = useState(true)
  const [showOptions, setShowOptions] = useState(false)
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; vx: number; vy: number }>>([])
  const [age, setAge] = useState("")
  const [height, setHeight] = useState("")
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const router = useRouter()
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const isValidInput = () => {
    const ageValid = age && age.length <= 2 && Number.parseInt(age) > 0
    const heightValid = height && height.length === 3 && Number.parseInt(height) > 0
    return ageValid && heightValid
  }

  useEffect(() => {
    audioRef.current = new Audio("/sounds/quiz-click.mp3")
    audioRef.current.volume = 0.3
  }, [])

  useEffect(() => {
    if (showQuestion) {
      setShowOptions(false)
      setTimeout(() => setShowOptions(true), 500)
    }
  }, [currentQuestion, showQuestion])

  useEffect(() => {
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
    }))
    setParticles(newParticles)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, 1, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(168, 85, 247, ${0.3 + Math.sin(Date.now() * 0.002 + particle.id) * 0.2})`
        ctx.fill()

        ctx.shadowBlur = 8
        ctx.shadowColor = "#A855F7"
        ctx.fill()
        ctx.shadowBlur = 0
      })

      requestAnimationFrame(animate)
    }

    animate()
  }, [particles])

  const playClickSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => {})
    }
  }

  const handleAnswer = (answer: string) => {
    playClickSound()

    const newAnswers = [...answers, answer]
    setAnswers(newAnswers)

    setShowQuestion(false)

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setShowQuestion(true)
      } else {
        router.push("/quiz/loading")
      }
    }, 300)
  }

  const handleFinalSubmit = () => {
    if (age && height && isValidInput()) {
      playClickSound()
      const finalAnswer = `Idade: ${age} anos, Altura: ${height}cm`
      const newAnswers = [...answers, finalAnswer]
      setAnswers(newAnswers)

      localStorage.setItem("userHeight", height)
      localStorage.setItem("userAge", age)

      setTimeout(() => {
        router.push(`/quiz/loading?height=${height}&age=${age}`)
      }, 300)
    }
  }

  const handleAgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value.length <= 2) {
      setAge(value)
    }
  }

  const handleHeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value.length <= 3) {
      setHeight(value)
    }
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="relative min-h-screen bg-black overflow-hidden" style={{ backgroundColor: "#0A0A0A" }}>
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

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

      <div className="absolute top-0 left-0 w-full h-2 bg-gray-900 z-10">
        <div
          className="h-full bg-gradient-to-r from-purple-600 to-cyan-600 transition-all duration-500 ease-out relative"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 animate-pulse opacity-50" />
          <div className="absolute right-0 top-0 w-4 h-full bg-white/30 blur-sm" />
        </div>
      </div>

      <div className="absolute top-8 right-6 z-20">
        <span className="text-gray-400 text-sm">{currentQuestion + 1}/8</span>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <div className="mb-16">
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">
              Scanner iEx em ação
            </h1>
            <div className="mt-2 w-32 h-1 bg-gradient-to-r from-purple-600 to-cyan-600 mx-auto rounded-full" />
          </div>

          <div
            className={`transition-all duration-700 ${
              showQuestion ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-12 animate-in fade-in duration-700">
              {questions[currentQuestion].question}
            </h2>

            {questions[currentQuestion].type === "input" ? (
              <div className="max-w-md mx-auto space-y-6">
                <div className="space-y-4">
                  <Input
                    type="number"
                    placeholder="Sua idade (ex: 25)"
                    value={age}
                    onChange={handleAgeChange}
                    className="h-14 text-lg bg-gray-900/50 border-gray-700 text-white placeholder-gray-400 focus:border-purple-500"
                  />
                  <Input
                    type="number"
                    placeholder="Sua altura em cm (ex: 175)"
                    value={height}
                    onChange={handleHeightChange}
                    className="h-14 text-lg bg-gray-900/50 border-gray-700 text-white placeholder-gray-400 focus:border-purple-500"
                  />
                </div>

                <Button
                  onClick={handleFinalSubmit}
                  disabled={!isValidInput()}
                  className="relative group bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-12 py-6 text-xl font-bold rounded-full shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="relative z-10">Calcular meu Potencial</span>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400 opacity-0 group-hover:opacity-30 animate-pulse transition-opacity duration-300" />
                </Button>
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto transition-all duration-500 ${
                  showOptions ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                {questions[currentQuestion].options.map((option, index) => (
                  <Button
                    key={index}
                    onClick={() => handleAnswer(option)}
                    className="group relative h-16 bg-transparent border-2 border-gray-700 hover:border-purple-500 text-white text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25"
                    style={{
                      animationDelay: `${index * 100}ms`,
                    }}
                  >
                    <span className="relative z-10">{option}</span>

                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-300" />
                  </Button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scan-horizontal {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes scan-horizontal-reverse {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        
        .animate-scan-horizontal {
          animation: scan-horizontal 4s linear infinite;
        }
        
        .animate-scan-horizontal-reverse {
          animation: scan-horizontal-reverse 5s linear infinite;
        }

        .animate-in {
          animation: fadeIn 700ms ease-in-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  )
}
