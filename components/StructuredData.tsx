/**
 * Componente de Dados Estruturados (JSON-LD) para SEO
 * 
 * Implementa schemas Schema.org para melhorar a indexação e compreensão
 * do site pelos motores de busca (Google, Bing, etc.)
 * 
 * Schemas incluídos:
 * - Organization: Informações sobre a empresa
 * - Service: Serviços oferecidos (Automação IA, Agentes IA, Marketing Digital)
 * - FAQPage: Perguntas frequentes do chatbot
 * 
 * @component
 * @example
 * ```tsx
 * <StructuredData />
 * ```
 */

interface StructuredDataProps {
  locale?: string
}

export default function StructuredData({ locale = 'pt' }: StructuredDataProps) {
  const baseUrl = 'https://casmaravilha.com'
  
  // Schema Organization - Informações da empresa
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "CASMARAVILHA",
    "alternateName": "Cas Maravilha",
    "url": baseUrl,
    "logo": `${baseUrl}/logo.png`,
    "description": locale === 'pt' 
      ? "Agência especializada em automação de processos com IA, criação de agentes de IA personalizados e soluções de marketing digital inteligente em Angola."
      : "Agency specialized in AI process automation, custom AI agents creation and intelligent digital marketing solutions in Angola.",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "AO",
      "addressLocality": "Angola"
    },
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "contactType": "customer service",
        "email": "contato@casmaravilha.com",
        "availableLanguage": ["Portuguese", "English"]
      },
      {
        "@type": "ContactPoint",
        "contactType": "sales",
        "email": "vendas@casmaravilha.com",
        "availableLanguage": ["Portuguese", "English"]
      }
    ],
    "sameAs": [
      "https://www.linkedin.com/company/casmaravilha",
      "https://www.facebook.com/casmaravilha"
    ],
    "areaServed": {
      "@type": "Country",
      "name": "Angola"
    },
    "foundingDate": "2020",
    "numberOfEmployees": {
      "@type": "QuantitativeValue",
      "value": "10-50"
    }
  }

  // Schema Service - Serviços oferecidos
  const servicesSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": "Automação de Processos com IA",
      "name": locale === 'pt' 
        ? "Automação de Processos com Inteligência Artificial"
        : "AI Process Automation",
      "description": locale === 'pt'
        ? "Automação de processos empresariais usando RPA, workflows inteligentes e integração de sistemas com IA para reduzir custos e aumentar eficiência."
        : "Business process automation using RPA, intelligent workflows and AI system integration to reduce costs and increase efficiency.",
      "provider": {
        "@type": "Organization",
        "name": "CASMARAVILHA"
      },
      "areaServed": {
        "@type": "Country",
        "name": "Angola"
      },
      "offers": {
        "@type": "Offer",
        "priceCurrency": "AOA",
        "availability": "https://schema.org/InStock"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": "Agentes de IA Personalizados",
      "name": locale === 'pt'
        ? "Agentes de Inteligência Artificial Personalizados"
        : "Custom AI Agents",
      "description": locale === 'pt'
        ? "Criação de chatbots inteligentes, assistentes virtuais e sistemas de análise preditiva personalizados para seu negócio."
        : "Creation of intelligent chatbots, virtual assistants and custom predictive analytics systems for your business.",
      "provider": {
        "@type": "Organization",
        "name": "CASMARAVILHA"
      },
      "areaServed": {
        "@type": "Country",
        "name": "Angola"
      },
      "offers": {
        "@type": "Offer",
        "priceCurrency": "AOA",
        "availability": "https://schema.org/InStock"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": "Marketing Digital Inteligente",
      "name": locale === 'pt'
        ? "Marketing Digital com Inteligência Artificial"
        : "AI-Powered Digital Marketing",
      "description": locale === 'pt'
        ? "Campanhas de marketing automatizadas, análise de dados avançada, SEO com IA e otimização de conversão para maximizar ROI."
        : "Automated marketing campaigns, advanced data analytics, AI-powered SEO and conversion optimization to maximize ROI.",
      "provider": {
        "@type": "Organization",
        "name": "CASMARAVILHA"
      },
      "areaServed": {
        "@type": "Country",
        "name": "Angola"
      },
      "offers": {
        "@type": "Offer",
        "priceCurrency": "AOA",
        "availability": "https://schema.org/InStock"
      }
    }
  ]

  // Schema FAQPage - Perguntas frequentes do chatbot
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": locale === 'pt'
          ? "Quanto custa implementar automação com IA?"
          : "How much does it cost to implement AI automation?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": locale === 'pt'
            ? "Investimentos variam entre 200.000 e 1.000.000+ AOA, dependendo da complexidade e escopo do projeto. Oferecemos uma avaliação técnica gratuita para apresentar um orçamento preciso para seu caso específico."
            : "Investments range from 200,000 to 1,000,000+ AOA, depending on the complexity and scope of the project. We offer a free technical assessment to present an accurate quote for your specific case."
        }
      },
      {
        "@type": "Question",
        "name": locale === 'pt'
          ? "Quanto tempo leva para implementar uma solução de automação?"
          : "How long does it take to implement an automation solution?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": locale === 'pt'
            ? "O tempo de implementação varia de 2 a 12 semanas, dependendo da complexidade. Projetos simples podem ser concluídos em 2-4 semanas, enquanto soluções mais complexas podem levar até 12 semanas."
            : "Implementation time varies from 2 to 12 weeks, depending on complexity. Simple projects can be completed in 2-4 weeks, while more complex solutions can take up to 12 weeks."
        }
      },
      {
        "@type": "Question",
        "name": locale === 'pt'
          ? "Vocês oferecem suporte após a implementação?"
          : "Do you offer support after implementation?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": locale === 'pt'
            ? "Sim, oferecemos suporte técnico contínuo, manutenção e atualizações. Nossos planos de suporte incluem monitoramento 24/7, atualizações de segurança e otimizações contínuas."
            : "Yes, we offer ongoing technical support, maintenance and updates. Our support plans include 24/7 monitoring, security updates and continuous optimizations."
        }
      },
      {
        "@type": "Question",
        "name": locale === 'pt'
          ? "Quais tipos de processos podem ser automatizados?"
          : "What types of processes can be automated?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": locale === 'pt'
            ? "Podemos automatizar processos repetitivos como processamento de documentos, atendimento ao cliente, análise de dados, geração de relatórios, integração de sistemas e muito mais. Se é repetitivo e baseado em regras, pode ser automatizado."
            : "We can automate repetitive processes such as document processing, customer service, data analysis, report generation, system integration and much more. If it's repetitive and rule-based, it can be automated."
        }
      },
      {
        "@type": "Question",
        "name": locale === 'pt'
          ? "Como funciona o chatbot inteligente?"
          : "How does the intelligent chatbot work?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": locale === 'pt'
            ? "Nosso chatbot utiliza inteligência artificial avançada para entender contexto, qualificar leads automaticamente e fornecer respostas precisas. Ele aprende com cada interação e pode ser integrado com seus sistemas existentes."
            : "Our chatbot uses advanced artificial intelligence to understand context, automatically qualify leads and provide accurate answers. It learns from each interaction and can be integrated with your existing systems."
        }
      },
      {
        "@type": "Question",
        "name": locale === 'pt'
          ? "Vocês trabalham apenas em Angola?"
          : "Do you only work in Angola?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": locale === 'pt'
            ? "Embora tenhamos foco no mercado angolano, oferecemos serviços para empresas de toda a África e internacionalmente. Nossas soluções podem ser implementadas remotamente ou com suporte local."
            : "Although we focus on the Angolan market, we offer services to companies throughout Africa and internationally. Our solutions can be implemented remotely or with local support."
        }
      }
    ]
  }

  return (
    <>
      {/* Organization Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      
      {/* Services Schema */}
      {servicesSchema.map((service, index) => (
        <script
          key={`service-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
        />
      ))}
      
      {/* FAQPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  )
}

