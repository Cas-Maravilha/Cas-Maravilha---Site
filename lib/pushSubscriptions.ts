/**
 * Gerenciamento de Push Subscriptions
 * Persistência usando arquivo JSON (pode ser substituído por banco de dados)
 */

import { promises as fs } from 'fs'
import path from 'path'

const SUBSCRIPTIONS_FILE = path.join(process.cwd(), 'data', 'push-subscriptions.json')

export interface PushSubscription {
  endpoint: string
  keys: {
    p256dh: string
    auth: string
  }
  userId?: string
  createdAt: string
  lastUsed?: string
}

/**
 * Garante que o diretório data existe
 */
async function ensureDataDir() {
  const dataDir = path.dirname(SUBSCRIPTIONS_FILE)
  try {
    await fs.access(dataDir)
  } catch {
    await fs.mkdir(dataDir, { recursive: true })
  }
}

/**
 * Carrega todas as subscriptions do arquivo
 */
export async function loadSubscriptions(): Promise<PushSubscription[]> {
  try {
    await ensureDataDir()
    const data = await fs.readFile(SUBSCRIPTIONS_FILE, 'utf-8')
    return JSON.parse(data)
  } catch (error: any) {
    if (error.code === 'ENOENT') {
      return []
    }
    console.error('Erro ao carregar subscriptions:', error)
    return []
  }
}

/**
 * Salva subscriptions no arquivo
 */
export async function saveSubscriptions(
  subscriptions: PushSubscription[]
): Promise<void> {
  try {
    await ensureDataDir()
    await fs.writeFile(
      SUBSCRIPTIONS_FILE,
      JSON.stringify(subscriptions, null, 2),
      'utf-8'
    )
  } catch (error) {
    console.error('Erro ao salvar subscriptions:', error)
    throw error
  }
}

/**
 * Adiciona uma nova subscription
 */
export async function addSubscription(
  subscription: Omit<PushSubscription, 'createdAt' | 'lastUsed'>
): Promise<void> {
  const subscriptions = await loadSubscriptions()

  // Verificar se já existe (por endpoint)
  const existingIndex = subscriptions.findIndex(
    (sub) => sub.endpoint === subscription.endpoint
  )

  const newSubscription: PushSubscription = {
    ...subscription,
    createdAt: new Date().toISOString(),
    lastUsed: new Date().toISOString(),
  }

  if (existingIndex >= 0) {
    // Atualizar existente
    subscriptions[existingIndex] = {
      ...subscriptions[existingIndex],
      ...newSubscription,
      createdAt: subscriptions[existingIndex].createdAt, // Manter data original
    }
  } else {
    // Adicionar nova
    subscriptions.push(newSubscription)
  }

  await saveSubscriptions(subscriptions)
}

/**
 * Remove uma subscription
 */
export async function removeSubscription(endpoint: string): Promise<void> {
  const subscriptions = await loadSubscriptions()
  const filtered = subscriptions.filter((sub) => sub.endpoint !== endpoint)
  await saveSubscriptions(filtered)
}

/**
 * Atualiza lastUsed de uma subscription
 */
export async function updateLastUsed(endpoint: string): Promise<void> {
  const subscriptions = await loadSubscriptions()
  const subscription = subscriptions.find((sub) => sub.endpoint === endpoint)

  if (subscription) {
    subscription.lastUsed = new Date().toISOString()
    await saveSubscriptions(subscriptions)
  }
}

/**
 * Busca subscription por endpoint
 */
export async function getSubscription(
  endpoint: string
): Promise<PushSubscription | null> {
  const subscriptions = await loadSubscriptions()
  return subscriptions.find((sub) => sub.endpoint === endpoint) || null
}

/**
 * Limpa subscriptions antigas (não usadas há mais de 90 dias)
 */
export async function cleanOldSubscriptions(): Promise<number> {
  const subscriptions = await loadSubscriptions()
  const ninetyDaysAgo = Date.now() - 90 * 24 * 60 * 60 * 1000

  const activeSubscriptions = subscriptions.filter((sub) => {
    if (!sub.lastUsed) return true
    const lastUsed = new Date(sub.lastUsed).getTime()
    return lastUsed > ninetyDaysAgo
  })

  const removed = subscriptions.length - activeSubscriptions.length

  if (removed > 0) {
    await saveSubscriptions(activeSubscriptions)
  }

  return removed
}

/**
 * Conta total de subscriptions
 */
export async function countSubscriptions(): Promise<number> {
  const subscriptions = await loadSubscriptions()
  return subscriptions.length
}

