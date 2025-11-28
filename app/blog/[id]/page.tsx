'use client'

import { notFound } from 'next/navigation'
import { motion } from 'framer-motion'
import { Calendar, User, ArrowLeft, Tag } from 'lucide-react'
import Link from 'next/link'

// Em produção, isso viria de uma API ou banco de dados
const blogPosts: Record<string, any> = {
  '1': {
    title: 'O Futuro da Automação com IA em Angola',
    content: `
      <p>A inteligência artificial está transformando rapidamente o cenário empresarial em Angola. 
      Empresas de todos os tamanhos estão descobrindo o potencial da automação com IA para otimizar 
      processos, reduzir custos e aumentar a produtividade.</p>
      
      <h2>Oportunidades no Mercado Angolano</h2>
      <p>O mercado angolano apresenta características únicas que tornam a automação com IA especialmente 
      relevante. Com uma economia em crescimento e digitalização acelerada, há uma demanda crescente 
      por soluções que melhorem a eficiência operacional.</p>
      
      <h2>Casos de Uso Práticos</h2>
      <p>Desde automação de processos financeiros até chatbots para atendimento ao cliente, as 
      aplicações são diversas e impactantes. Empresas que adotam essas tecnologias estão vendo 
      resultados mensuráveis em termos de ROI e satisfação do cliente.</p>
    `,
    author: 'Maria Silva',
    date: '2024-01-15',
    category: 'IA & Automação',
    readTime: '5 min',
    image: '🤖',
    tags: ['IA', 'Automação', 'Angola', 'Tendências'],
  },
}

export default function BlogPostPage({ params }: { params: { id: string } }) {
  const post = blogPosts[params.id]

  if (!post) {
    notFound()
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', { year: 'numeric', month: 'long', day: 'numeric' })
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 section-padding">
        <div className="container-custom">
          <Link href="/blog" className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 mb-6">
            <ArrowLeft className="w-5 h-5" />
            <span>Voltar ao Blog</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="text-6xl mb-6">{post.image}</div>
            <div className="mb-4">
              <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                {post.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{post.title}</h1>
            <div className="flex items-center space-x-6 text-gray-600">
              <div className="flex items-center space-x-2">
                <User className="w-5 h-5" />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>{formatDate(post.date)}</span>
              </div>
              <span>{post.readTime} de leitura</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <article className="max-w-3xl mx-auto prose prose-lg">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </article>

          {/* Tags */}
          <div className="max-w-3xl mx-auto mt-12 pt-8 border-t border-gray-200">
            <div className="flex items-center space-x-2 mb-4">
              <Tag className="w-5 h-5 text-gray-600" />
              <span className="font-semibold text-gray-700">Tags:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag: string) => (
                <Link
                  key={tag}
                  href={`/blog?tag=${tag}`}
                  className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-primary-100 hover:text-primary-700 transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6">Gostou do Artigo?</h2>
            <p className="text-xl mb-8 text-white/90">
              Entre em contato e descubra como podemos ajudar sua empresa com automação e IA.
            </p>
            <Link href="/contato" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-xl">
              Fale Conosco
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

