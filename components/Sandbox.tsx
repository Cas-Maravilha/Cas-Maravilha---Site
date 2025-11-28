'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Loader2, CheckCircle, FileText, Zap, ArrowRight } from 'lucide-react'

interface ExtractedData {
  resumo: string
  pontosChave: string[]
  entidades: string[]
  sentimento: 'positivo' | 'neutro' | 'negativo'
  palavrasChave: string[]
}

/**
 * Sandbox interativo de processamento de texto com IA
 * 
 * Demonstração interativa que permite aos usuários colar textos e ver
 * o processamento inteligente em tempo real, incluindo resumo, extração
 * de entidades, análise de sentimento e palavras-chave.
 * 
 * @component
 * @example
 * ```tsx
 * <Sandbox />
 * ```
 * 
 * @returns {JSX.Element} Interface interativa com área de input e visualização de resultados
 * 
 * @remarks
 * - Processamento simulado localmente (não usa API real)
 * - Requer mínimo de 50 caracteres para processar
 * - Mostra etapas de processamento em tempo real
 * - Extrai: resumo, pontos-chave, entidades, palavras-chave e sentimento
 * - Animações suaves para feedback visual
 * - Texto de exemplo disponível para demonstração rápida
 * 
 * @processingSteps
 * 1. Analisando texto...
 * 2. Extraindo informações...
 * 3. Identificando padrões...
 * 4. Gerando resumo...
 * 5. Finalizando...
 * 
 * @features
 * - Contador de caracteres em tempo real
 * - Botão para usar texto de exemplo
 * - Visualização organizada dos resultados
 * - Análise de sentimento (positivo/neutro/negativo)
 * - Tags visuais para entidades e palavras-chave
 * - CTAs para conversão no final
 */
export default function Sandbox() {
  const [inputText, setInputText] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [results, setResults] = useState<ExtractedData | null>(null)
  const [processingStep, setProcessingStep] = useState(0)

  const processingSteps = [
    'Analisando texto...',
    'Extraindo informações...',
    'Identificando padrões...',
    'Gerando resumo...',
    'Finalizando...',
  ]

  const processText = async () => {
    if (!inputText.trim() || inputText.length < 50) {
      alert('Por favor, cole um texto com pelo menos 50 caracteres para demonstrar o poder da IA.')
      return
    }

    setIsProcessing(true)
    setResults(null)
    setProcessingStep(0)

    // Simular processamento em etapas
    for (let i = 0; i < processingSteps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 800))
      setProcessingStep(i + 1)
    }

    // Simular processamento de IA
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Gerar resultados simulados baseados no texto
    const wordCount = inputText.split(/\s+/).length
    const sentences = inputText.split(/[.!?]+/).filter((s) => s.trim().length > 0)
    
    // Resumo (primeiras 2-3 frases)
    const resumo = sentences.slice(0, 3).join('. ') + '.'
    
    // Pontos-chave (extrair frases importantes)
    const pontosChave = sentences
      .filter((s) => s.length > 30 && s.length < 150)
      .slice(0, 4)
      .map((s) => s.trim() + '.')
    
    // Entidades (palavras em maiúscula ou nomes próprios)
    const entidades = Array.from(
      new Set(
        inputText
          .match(/\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*\b/g) || []
      )
    ).slice(0, 5)
    
    // Palavras-chave (palavras mais frequentes, excluindo stop words)
    const stopWords = new Set(['o', 'a', 'os', 'as', 'um', 'uma', 'de', 'do', 'da', 'dos', 'das', 'em', 'no', 'na', 'nos', 'nas', 'para', 'com', 'por', 'que', 'e', 'ou', 'mas', 'se', 'não', 'é', 'são', 'foi', 'ser', 'ter', 'tem', 'há', 'como', 'mais', 'muito', 'mais', 'pela', 'pelo', 'pelos', 'pelas'])
    const words = inputText
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .filter((w) => w.length > 4 && !stopWords.has(w))
    
    const wordFreq: Record<string, number> = {}
    words.forEach((w) => {
      wordFreq[w] = (wordFreq[w] || 0) + 1
    })
    
    const palavrasChave = Object.entries(wordFreq)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([word]) => word)
    
    // Determinar sentimento (simplificado)
    const positiveWords = ['bom', 'ótimo', 'excelente', 'sucesso', 'melhor', 'positivo', 'bem', 'ótima']
    const negativeWords = ['ruim', 'péssimo', 'problema', 'erro', 'falha', 'negativo', 'mal']
    const lowerText = inputText.toLowerCase()
    const positiveCount = positiveWords.filter((w) => lowerText.includes(w)).length
    const negativeCount = negativeWords.filter((w) => lowerText.includes(w)).length
    
    let sentimento: 'positivo' | 'neutro' | 'negativo' = 'neutro'
    if (positiveCount > negativeCount) sentimento = 'positivo'
    else if (negativeCount > positiveCount) sentimento = 'negativo'

    setResults({
      resumo,
      pontosChave,
      entidades,
      sentimento,
      palavrasChave,
    })

    setIsProcessing(false)
    setProcessingStep(0)
  }

  const exampleText = `A automação de processos com inteligência artificial está revolucionando a forma como as empresas operam. Empresas que implementam soluções de IA conseguem reduzir custos operacionais em até 60% e aumentar a produtividade em três vezes. A CASMARAVILHA é especializada em criar soluções personalizadas de automação que se adaptam às necessidades específicas de cada negócio. Nossos clientes relatam melhorias significativas em eficiência, precisão e satisfação do cliente. A tecnologia de processamento de linguagem natural permite que sistemas automatizados compreendam e processem grandes volumes de documentos em segundos, algo que levaria horas ou dias para uma equipe humana. Investir em automação não é mais uma opção, é uma necessidade para empresas que querem permanecer competitivas no mercado atual.`

  return (
    <section className="section-padding bg-gradient-to-br from-primary-50 via-white to-secondary-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-600 to-secondary-500 rounded-2xl mb-6 shadow-lg">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Veja a <span className="gradient-text">IA trabalhar</span> em tempo real
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experimente nosso processamento inteligente de texto. Cole um documento e veja a mágica acontecer.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Side */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
                <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center space-x-2">
                  <FileText className="w-5 h-5 text-violet-600" />
                  <span>Cole seu texto aqui</span>
                </label>
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Cole um texto longo, documento, artigo ou qualquer conteúdo que deseja processar..."
                  className="w-full h-64 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-transparent resize-none text-sm"
                  disabled={isProcessing}
                />
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs text-gray-500">
                    {inputText.length} caracteres
                  </span>
                  <button
                    onClick={() => setInputText(exampleText)}
                    className="text-xs text-violet-600 hover:text-violet-700 font-medium"
                    disabled={isProcessing}
                  >
                    Usar texto de exemplo
                  </button>
                </div>
              </div>

              <button
                onClick={processText}
                disabled={isProcessing || !inputText.trim()}
                className="w-full relative px-6 py-4 rounded-lg font-bold text-white overflow-hidden group shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  background: 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)',
                }}
              >
                {isProcessing ? (
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Processando...</span>
                  </span>
                ) : (
                  <span className="relative z-10 flex items-center justify-center space-x-2">
                    <Zap className="w-5 h-5" />
                    <span>Resumir e Extrair Dados</span>
                  </span>
                )}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-secondary-400 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  initial={false}
                />
              </button>

              {/* Processing Steps */}
              <AnimatePresence>
                {isProcessing && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-white rounded-xl shadow-lg p-6 border border-gray-200"
                  >
                    <div className="space-y-3">
                      {processingSteps.map((step, index) => (
                        <motion.div
                          key={step}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{
                            opacity: index < processingStep ? 1 : 0.5,
                            x: 0,
                          }}
                          className="flex items-center space-x-3"
                        >
                          {index < processingStep ? (
                            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          ) : index === processingStep - 1 ? (
                            <Loader2 className="w-5 h-5 text-violet-600 animate-spin flex-shrink-0" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0" />
                          )}
                          <span
                            className={`text-sm ${
                              index < processingStep
                                ? 'text-gray-900 font-medium'
                                : 'text-gray-500'
                            }`}
                          >
                            {step}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Results Side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <AnimatePresence mode="wait">
                {results ? (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-xl shadow-lg p-6 border border-gray-200 space-y-6"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
                        <CheckCircle className="w-6 h-6 text-green-500" />
                        <span>Resultados Processados</span>
                      </h3>
                      <div className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                        Processado em {processingSteps.length * 0.8}s
                      </div>
                    </div>

                    {/* Resumo */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-violet-600" />
                        <span>Resumo</span>
                      </h4>
                      <p className="text-sm text-gray-700 leading-relaxed bg-violet-50 p-3 rounded-lg">
                        {results.resumo}
                      </p>
                    </div>

                    {/* Pontos-chave */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Pontos-chave</h4>
                      <ul className="space-y-2">
                        {results.pontosChave.map((ponto, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="text-sm text-gray-700 flex items-start space-x-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary-600 to-secondary-500 mt-2 flex-shrink-0"></span>
                            <span>{ponto}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    {/* Entidades */}
                    {results.entidades.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Entidades Identificadas</h4>
                        <div className="flex flex-wrap gap-2">
                          {results.entidades.map((entidade, idx) => (
                            <motion.span
                              key={idx}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: idx * 0.05 }}
                              className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full text-xs font-medium"
                            >
                              {entidade}
                            </motion.span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Palavras-chave */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Palavras-chave</h4>
                      <div className="flex flex-wrap gap-2">
                        {results.palavrasChave.map((palavra, idx) => (
                          <motion.span
                            key={idx}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.05 }}
                            className="px-3 py-1 bg-violet-100 text-violet-700 rounded-full text-xs font-medium"
                          >
                            {palavra}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Sentimento */}
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Análise de Sentimento</h4>
                      <div
                        className={`px-4 py-2 rounded-lg text-sm font-medium ${
                          results.sentimento === 'positivo'
                            ? 'bg-green-100 text-green-700'
                            : results.sentimento === 'negativo'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {results.sentimento === 'positivo' && '✓ Positivo'}
                        {results.sentimento === 'negativo' && '✗ Negativo'}
                        {results.sentimento === 'neutro' && '○ Neutro'}
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="bg-white rounded-xl shadow-lg p-12 border-2 border-dashed border-gray-300 flex flex-col items-center justify-center text-center min-h-[400px]"
                  >
                    <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full flex items-center justify-center mb-4">
                      <Sparkles className="w-10 h-10 text-violet-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      Resultados aparecerão aqui
                    </h3>
                    <p className="text-gray-600 text-sm max-w-xs">
                      Cole um texto e clique em "Resumir e Extrair Dados" para ver a IA em ação
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Mensagem Final */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-12 text-center"
          >
            <div className="bg-gradient-to-r from-primary-600 to-secondary-500 rounded-2xl p-8 text-white shadow-2xl">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Imagine isso aplicado a milhares de documentos da sua empresa
              </h3>
              <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
                Nossas soluções de IA processam milhares de documentos em minutos, 
                extraindo insights valiosos e automatizando tarefas que levariam semanas.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/servicos/automacao-ia"
                  className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-white text-violet-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                >
                  <span>Ver Soluções de Automação</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="/contato"
                  className="inline-flex items-center justify-center space-x-2 px-6 py-3 bg-white/10 text-white border-2 border-white rounded-lg font-semibold hover:bg-white/20 transition-colors"
                >
                  <span>Falar com Especialista</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

