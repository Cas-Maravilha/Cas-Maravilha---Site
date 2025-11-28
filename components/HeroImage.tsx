'use client'

import Image from 'next/image'

interface HeroImageProps {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
  blurDataURL?: string
}

/**
 * Componente de imagem Hero otimizada para above-the-fold
 * 
 * Usa todas as otimizações do Next.js:
 * - Priority loading (carrega imediatamente)
 * - Blur placeholder para melhor UX
 * - Conversão automática para AVIF/WebP
 * - Responsive com múltiplos tamanhos
 * 
 * @example
 * <HeroImage
 *   src="/images/hero.jpg"
 *   alt="CASMARAVILHA"
 *   width={1920}
 *   height={1080}
 * />
 */
export default function HeroImage({
  src,
  alt,
  width = 1920,
  height = 1080,
  className = '',
  blurDataURL,
}: HeroImageProps) {
  // Blur placeholder padrão (1x1 pixel)
  // Para gerar um blurDataURL customizado, use:
  // - https://plaiceholder.co/
  // - https://blurha.sh/
  const defaultBlurDataURL = blurDataURL || 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQADAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=='

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority // Para imagens above-the-fold
        placeholder="blur"
        blurDataURL={defaultBlurDataURL} // Low quality placeholder
        sizes="100vw" // Full width para hero images
        quality={90} // Alta qualidade para hero
        className="w-full h-full object-cover"
        // Next.js automaticamente:
        // - Serve AVIF quando suportado pelo navegador
        // - Fallback para WebP
        // - Fallback para formato original se necessário
        // - Gera múltiplos tamanhos responsivos (640px, 750px, 828px, 1080px, 1200px, 1920px, etc.)
      />
    </div>
  )
}

