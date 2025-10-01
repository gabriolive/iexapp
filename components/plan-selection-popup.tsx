"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { X, Crown, Users, Star, Zap, Shield } from "lucide-react"

interface PlanSelectionPopupProps {
  isOpen: boolean
  onClose: () => void
  selectedPlan: {
    id: string
    name: string
    price: string
    color: string
    checkoutUrl: string
    checkoutUrlWithCommunity: string
  } | null
}

export default function PlanSelectionPopup({ isOpen, onClose, selectedPlan }: PlanSelectionPopupProps) {
  const [wantsCommunity, setWantsCommunity] = useState(false)

  if (!isOpen || !selectedPlan) return null

  const communityPrice = "9,90"
  const planPrice = Number.parseFloat(selectedPlan.price.replace("R$", "").replace(",", "."))
  const communityPriceNum = Number.parseFloat(communityPrice.replace(",", "."))
  const totalPrice = (planPrice + communityPriceNum).toFixed(2).replace(".", ",")

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-black/95 backdrop-blur-md rounded-2xl border border-purple-500/30 shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-6">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Crown className="w-6 h-6 text-purple-400" />
              <h2 className="text-2xl font-bold text-white">Excelente escolha!</h2>
            </div>
            <p className="text-gray-300">
              Você selecionou o <span className="text-purple-400 font-semibold">{selectedPlan.name}</span>
            </p>
          </div>

          {/* Main offer */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">
              Acelere Sua{" "}
              <span className="text-transparent bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text">
                Transformação
              </span>
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Junte-se à nossa comunidade exclusiva e potencialize seus resultados com suporte coletivo e conteúdos
              únicos
            </p>
          </div>

          {/* Community benefits */}
          <div className="bg-purple-900/20 border border-purple-500/30 rounded-xl p-5 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-purple-400" />
              <h4 className="text-lg font-bold text-white">Comunidade IeX Vitalícia</h4>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Star className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium text-sm">Acesso vitalício sem mensalidades</p>
                  <p className="text-gray-400 text-xs">pague uma vez, tenha para sempre</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Zap className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium text-sm">Desafios mensais e conteúdos exclusivos</p>
                  <p className="text-gray-400 text-xs">para acelerar seus resultados</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-medium text-sm">Mentorias coletivas e troca de experiências</p>
                  <p className="text-gray-400 text-xs">com outros membros</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing breakdown */}
          <div className="bg-gray-900/50 border border-gray-700/50 rounded-xl p-4 mb-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-300">{selectedPlan.name}</span>
                <span className="text-white font-medium">{selectedPlan.price}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-300">Comunidade IeX</span>
                <span className="text-purple-400 font-medium">+ R$ {communityPrice}</span>
              </div>
              <div className="border-t border-gray-700 pt-2">
                <div className="flex justify-between items-center">
                  <span className="text-white font-bold">Total</span>
                  <span className="text-cyan-400 font-bold text-lg">R$ {totalPrice}</span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3">
            <Button
              className="w-full bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white font-bold py-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg"
              onClick={() => {
                window.open(selectedPlan.checkoutUrlWithCommunity, "_blank")
                onClose()
              }}
            >
              <Zap className="w-5 h-5 mr-2" />
              QUERO A COMUNIDADE IeX
            </Button>

            <Button
              variant="ghost"
              className="w-full text-gray-400 hover:text-white hover:bg-white/5 py-3 rounded-xl transition-all duration-300"
              onClick={() => {
                window.open(selectedPlan.checkoutUrl, "_blank")
                onClose()
              }}
            >
              Seguir apenas com meu {selectedPlan.name}
            </Button>
          </div>

          {/* Features */}
          <div className="flex justify-center items-center gap-6 mt-6 pt-4 border-t border-gray-800">
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              Acesso imediato
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <div className="w-2 h-2 bg-green-400 rounded-full" />
              Sem mensalidade
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <Shield className="w-3 h-3 text-green-400" />
              Garantia 30 dias
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
