'use client'

import { useNetworkState } from 'react-use'

/**
 * Hook para otimização adaptativa de carregamento baseado na qualidade da conexão
 * 
 * Especialmente útil para Angola 🇦🇴 onde há variações significativas de conectividade
 * 
 * @returns Objeto com flags para controlar carregamento de assets pesados
 * 
 * @example
 * ```tsx
 * const { shouldLoadHeavyAssets, shouldPrefetch, isOnline } = useAdaptiveLoading()
 * 
 * {shouldLoadHeavyAssets ? (
 *   <video src="/high-quality.mp4" />
 * ) : (
 *   <img src="/thumbnail.jpg" alt="Vídeo" />
 * )}
 * ```
 */
export function useAdaptiveLoading() {
  const network = useNetworkState()

  // Detectar se a conexão é suficientemente rápida para assets pesados
  // '4g' e '3g' são considerados adequados para vídeos e imagens de alta qualidade
  const shouldLoadHeavyAssets = 
    network.effectiveType === '4g' || 
    network.effectiveType === '3g' ||
    // Fallback: se effectiveType não estiver disponível, assumir conexão boa se online
    (!network.effectiveType && network.online)

  // Prefetch apenas em conexões que não sejam 'slow-2g' ou '2g'
  const shouldPrefetch = 
    network.effectiveType !== 'slow-2g' && 
    network.effectiveType !== '2g' &&
    network.online

  // Detectar conexão lenta (2g ou slow-2g)
  const isSlowConnection = 
    network.effectiveType === 'slow-2g' || 
    network.effectiveType === '2g'

  // Detectar conexão média (3g)
  const isMediumConnection = network.effectiveType === '3g'

  // Detectar conexão rápida (4g)
  const isFastConnection = network.effectiveType === '4g'

  return {
    shouldLoadHeavyAssets,
    shouldPrefetch,
    isOnline: network.online,
    isSlowConnection,
    isMediumConnection,
    isFastConnection,
    effectiveType: network.effectiveType,
    downlink: network.downlink, // Mbps
    saveData: network.saveData, // Se o usuário tem "Data Saver" ativado
  }
}

