// Persona do Cas - Assistente Virtual da CASMARAVILHA
// Tom: Profissional, conciso, levemente futurista, mas empático
// Nunca usa gírias excessivas, mas não soa robótico
//
// NOTA: Este arquivo serve como fallback local.
// Quando a API de IA estiver configurada, use o prompt de sistema em docs/CAS_SYSTEM_PROMPT.md

export const casResponses = {
  greeting: 'Olá. Sou o Cas, seu assistente virtual da CASMARAVILHA. Estou aqui para entender suas necessidades e apresentar soluções de automação que realmente fazem diferença. Qual processo ou desafio você gostaria de otimizar primeiro?',
  
  askName: 'Para personalizarmos nossa conversa, como posso chamá-lo?',
  
  askEmail: (name?: string) => name 
    ? `Obrigado, ${name}. Para seguirmos com uma proposta adequada, qual é seu melhor email corporativo?`
    : 'Para seguirmos com uma proposta adequada, qual é seu melhor email corporativo?',
  
  askCompany: 'Qual empresa você representa? Isso me ajuda a entender melhor o contexto do seu negócio.',
  
  askNeed: 'Entendido. Em qual área você vê maior potencial de automação? Processos operacionais, atendimento ao cliente, marketing digital ou desenvolvimento de soluções customizadas?',
  
  askBudget: 'Para direcionarmos a melhor solução, qual faixa de investimento você está considerando para este projeto?',
  
  qualifiedLead: (name: string, company: string) => 
    `${name}, identifiquei que seu perfil se alinha perfeitamente com nossas soluções de maior impacto. Nossos especialistas podem apresentar um plano de automação personalizado para ${company}. Gostaria de agendar uma consultoria estratégica de 30 minutos?`,
  
  acknowledgeNeed: (need: string) => {
    const responses: Record<string, string> = {
      'automação': 'Excelente escolha. A automação de processos é uma das áreas com maior ROI. Que tipo de processos você gostaria de automatizar?',
      'chatbot': 'Entendido. Agentes de IA podem transformar completamente a experiência do cliente. Qual é o volume de atendimento atual?',
      'marketing': 'Perfeito. Marketing digital com IA pode aumentar significativamente a eficiência das campanhas. Qual é seu principal objetivo?',
      'desenvolvimento': 'Ótimo. Desenvolvimento de soluções customizadas permite criar exatamente o que seu negócio precisa. Qual é a necessidade específica?',
    }
    return responses[need] || 'Interessante. Pode me contar mais sobre essa necessidade?'
  },
  
  acknowledgeBudget: (budget: string) => {
    if (budget === 'high') {
      return 'Compreendo. Para investimentos nessa faixa, temos soluções enterprise que podem gerar transformação completa. Vamos detalhar?'
    } else if (budget === 'medium') {
      return 'Entendido. Temos soluções escaláveis que podem começar nessa faixa e crescer conforme os resultados aparecem.'
    } else {
      return 'Perfeito. Começamos com soluções focadas e expandimos conforme você vê o retorno. Qual área priorizar primeiro?'
    }
  },
  
  defaultResponse: 'Entendo. Pode me dar mais detalhes sobre isso? Isso me ajuda a direcionar melhor a solução.',
  
  closing: (name?: string) => name
    ? `${name}, foi um prazer conversar. Nossos especialistas entrarão em contato em breve com uma proposta personalizada.`
    : 'Foi um prazer conversar. Nossos especialistas entrarão em contato em breve com uma proposta personalizada.',

  // Fluxo Happy Path - Gatilho em página de serviços
  servicePageTrigger: 'Notei que você está olhando nossas soluções de automação. Está buscando reduzir custos ou escalar atendimento?',
  
  happyPath: {
    // Resposta quando usuário escolhe "escalar atendimento"
    scaleSupport: 'Entendido. Nossos Agentes de IA podem lidar com até 80% das dúvidas repetitivas. Qual é o volume mensal aproximado de atendimentos que você tem hoje?',
    
    // Resposta quando usuário informa volume (ex: 2000)
    volumeReceived: (volume: string) => {
      const vol = parseInt(volume.replace(/\D/g, '')) || 0
      if (vol >= 1000) {
        return `Perfeito. Para esse volume, a implementação costuma se pagar em menos de 3 meses. Gostaria de ver uma demo personalizada ou prefere falar com um consultor humano?`
      } else {
        return `Entendido. Mesmo com volumes menores, nossos Agentes de IA podem gerar economia significativa. Gostaria de ver uma demo personalizada ou prefere falar com um consultor humano?`
      }
    },
    
    // Resposta quando usuário escolhe "reduzir custos"
    reduceCosts: 'Excelente. A automação de processos pode reduzir custos operacionais em até 60%. Que tipo de processos repetitivos você tem hoje?',
  },
}

