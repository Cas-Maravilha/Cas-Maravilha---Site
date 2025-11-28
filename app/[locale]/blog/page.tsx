'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Calendar, User, ArrowRight, Tag } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { Link } from '@/lib/navigation'

interface BlogPost {
  id: string
  title: string
  excerpt: string
  author: string
  date: string
  category: string
  readTime: string
  image: string
  tags: string[]
}

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'O Futuro da Automação com IA em Angola',
    excerpt: 'Exploramos como a inteligência artificial está transformando processos empresariais em Angola e as oportunidades que se apresentam.',
    author: 'Maria Silva',
    date: '2024-01-15',
    category: 'IA & Automação',
    readTime: '5 min',
    image: '🤖',
    tags: ['IA', 'Automação', 'Angola', 'Tendências'],
  },
  {
    id: '2',
    title: 'Como Escolher o Chatbot Ideal para seu Negócio',
    excerpt: 'Guia completo para selecionar e implementar chatbots inteligentes que realmente agregam valor ao seu negócio.',
    author: 'João Santos',
    date: '2024-01-10',
    category: 'Agentes IA',
    readTime: '7 min',
    image: '💬',
    tags: ['Chatbot', 'IA Conversacional', 'Guia'],
  },
  {
    id: '3',
    title: 'Marketing Digital com IA: Estratégias que Funcionam',
    excerpt: 'Descubra como usar inteligência artificial para otimizar campanhas de marketing e aumentar ROI significativamente.',
    author: 'Ana Costa',
    date: '2024-01-05',
    category: 'Marketing Digital',
    readTime: '6 min',
    image: '📈',
    tags: ['Marketing', 'IA', 'ROI', 'Estratégia'],
  },
  {
    id: '4',
    title: 'RPA vs IA: Qual a Diferença e Quando Usar Cada Um?',
    excerpt: 'Entenda as diferenças entre RPA e IA, e como combinar ambas as tecnologias para máxima eficiência.',
    author: 'Carlos Mendes',
    date: '2023-12-28',
    category: 'IA & Automação',
    readTime: '8 min',
    image: '⚙️',
    tags: ['RPA', 'IA', 'Automação', 'Comparação'],
  },
  {
    id: '5',
    title: '5 Tendências de IA que Vão Impactar 2024',
    excerpt: 'As principais tendências de inteligência artificial que empresas devem acompanhar em 2024.',
    author: 'Sofia Alves',
    date: '2023-12-20',
    category: 'IA & Automação',
    readTime: '10 min',
    image: '🔮',
    tags: ['Tendências', 'IA', '2024', 'Futuro'],
  },
  {
    id: '6',
    title: 'Como Medir o ROI de Projetos de Automação',
    excerpt: 'Métricas e KPIs essenciais para avaliar o retorno sobre investimento em projetos de automação.',
    author: 'Pedro Lima',
    date: '2023-12-15',
    category: 'IA & Automação',
    readTime: '6 min',
    image: '📊',
    tags: ['ROI', 'Métricas', 'Automação', 'KPIs'],
  },
  {
    id: '7',
    title: 'SEO com IA: Técnicas Avançadas para 2024',
    excerpt: 'Como usar inteligência artificial para otimizar estratégias de SEO e alcançar melhores rankings.',
    author: 'Ana Costa',
    date: '2023-12-10',
    category: 'Marketing Digital',
    readTime: '7 min',
    image: '🔍',
    tags: ['SEO', 'IA', 'Marketing', 'Otimização'],
  },
  {
    id: '8',
    title: 'Desenvolvimento de SaaS: Do Conceito à Escala',
    excerpt: 'Guia prático para desenvolver e escalar plataformas SaaS de sucesso, com foco em arquitetura e crescimento.',
    author: 'João Santos',
    date: '2023-12-05',
    category: 'Desenvolvimento',
    readTime: '9 min',
    image: '💻',
    tags: ['SaaS', 'Desenvolvimento', 'Escalabilidade'],
  },
]

const categories = ['Todos', 'IA & Automação', 'Agentes IA', 'Marketing Digital', 'Desenvolvimento']
const allTags = Array.from(new Set(blogPosts.flatMap((post) => post.tags)))

export default function BlogPage() {
  const t = useTranslations('blog')
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [selectedTag, setSelectedTag] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === 'Todos' || post.category === selectedCategory
    const matchesTag = selectedTag === '' || post.tags.includes(selectedTag)
    const matchesSearch =
      searchQuery === '' ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))

    return matchesCategory && matchesTag && matchesSearch
  })

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('pt-BR', { year: 'numeric', month: 'long', day: 'numeric' })
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-accent-50 section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">{t('hero.title')}</span> {t('hero.titleHighlight')}
            </h1>
            <p className="text-xl text-gray-600">
              {t('hero.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="section-padding bg-white border-b border-gray-200">
        <div className="container-custom">
          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t('filters.search')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="mb-6">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                    selectedCategory === category
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Tag Filter */}
          {selectedTag && (
            <div className="mb-4 text-center">
              <span className="text-gray-600">{t('filters.filteredBy')} </span>
              <button
                onClick={() => setSelectedTag('')}
                className="inline-flex items-center space-x-2 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold hover:bg-primary-200"
              >
                <span>{selectedTag}</span>
                <span>×</span>
              </button>
            </div>
          )}

          {/* Results Count */}
          <div className="text-center text-gray-600">
            {filteredPosts.length} {filteredPosts.length !== 1 ? t('filters.resultsPlural') : t('filters.results')}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-primary-50">
        <div className="container-custom">
          <AnimatePresence mode="wait">
            {filteredPosts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post, index) => (
                  <motion.article
                    key={post.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
                  >
                    <Link href={`/blog/${post.id}`}>
                      {/* Image/Icon */}
                      <div className="h-48 bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center text-6xl">
                        {post.image}
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        {/* Category */}
                        <div className="mb-3">
                          <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-semibold">
                            {post.category}
                          </span>
                        </div>

                        {/* Title */}
                        <h2 className="text-2xl font-bold mb-3 hover:text-primary-600 transition-colors">
                          {post.title}
                        </h2>

                        {/* Excerpt */}
                        <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>

                        {/* Meta */}
                        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                          <div className="flex items-center space-x-2">
                            <User className="w-4 h-4" />
                            <span>{post.author}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(post.date)}</span>
                          </div>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {post.tags.slice(0, 3).map((tag) => (
                            <button
                              key={tag}
                              onClick={(e) => {
                                e.preventDefault()
                                setSelectedTag(tag)
                              }}
                              className="flex items-center space-x-1 px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs hover:bg-gray-200 transition-colors"
                            >
                              <Tag className="w-3 h-3" />
                              <span>{tag}</span>
                            </button>
                          ))}
                        </div>

                        {/* Read More */}
                        <div className="flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                          <span>{t('readMore')}</span>
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </div>
                      </div>
                    </Link>
                  </motion.article>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12"
              >
                <p className="text-xl text-gray-600">{t('noResults')}</p>
                <button
                  onClick={() => {
                    setSelectedCategory('Todos')
                    setSelectedTag('')
                    setSearchQuery('')
                  }}
                  className="mt-4 text-primary-600 hover:text-primary-700 font-semibold"
                >
                  {t('filters.clear')}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Related Services Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">
              {t('related.title')} <span className="gradient-text">{t('related.titleHighlight')}</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t('related.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
            {[
              {
                title: 'Automação de Processos',
                description: 'Implemente automação inteligente no seu negócio',
                href: '/servicos/automacao-ia',
                color: 'from-primary-600 to-secondary-500',
              },
              {
                title: 'Agentes de IA',
                description: 'Crie assistentes virtuais personalizados',
                href: '/servicos/agentes-ia',
                color: 'from-primary-500 to-secondary-400',
              },
              {
                title: 'Marketing Digital',
                description: 'Potencialize suas campanhas com IA',
                href: '/servicos/marketing-digital',
                color: 'from-secondary-500 to-tertiary-500',
              },
            ].map((service, index) => (
              <motion.div
                key={service.href}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link
                  href={service.href}
                  className="block bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border-2 border-gray-200 hover:border-primary-300 transition-all duration-300 hover:shadow-lg group"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${service.color} rounded-lg mb-4`}></div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="flex items-center text-primary-600 font-semibold group-hover:translate-x-2 transition-transform">
                    <span>{t('related.explore')}</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Link
              href="/casos"
              className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold text-lg"
            >
              <span>{t('related.viewCases')}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold mb-6">{t('newsletter.title')}</h2>
            <p className="text-xl mb-8 text-white/90">
              {t('newsletter.subtitle')}
            </p>
            <div className="max-w-md mx-auto flex gap-3 mb-6">
              <input
                type="email"
                placeholder={t('newsletter.placeholder')}
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-white focus:outline-none"
              />
              <button className="bg-white text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                {t('newsletter.subscribe')}
              </button>
            </div>
            <Link
              href="/contato"
              className="inline-block bg-white/10 text-white border-2 border-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/20 transition-colors"
            >
              {t('newsletter.contact')}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

