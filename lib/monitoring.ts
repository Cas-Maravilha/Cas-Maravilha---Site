/**
 * Sistema de Monitoramento e Alertas
 * 
 * Registra métricas e pode enviar alertas para:
 * - Console (desenvolvimento)
 * - Webhook (produção)
 * - Email (opcional)
 */

interface Metric {
  timestamp: number
  type: 'request' | 'error' | 'rate_limit' | 'auth_failure' | 'api_usage'
  data: Record<string, any>
}

interface AlertThreshold {
  type: 'error_rate' | 'rate_limit_hits' | 'api_cost' | 'response_time'
  threshold: number
  windowMs: number
}

class MonitoringService {
  private metrics: Metric[] = []
  private maxMetricsInMemory = 1000
  private alertThresholds: AlertThreshold[] = []
  private webhookUrl: string | null = null

  constructor() {
    this.loadConfiguration()
  }

  /**
   * Carrega configuração de variáveis de ambiente
   */
  private loadConfiguration() {
    this.webhookUrl = process.env.MONITORING_WEBHOOK_URL || null

    // Configurar thresholds padrão
    this.alertThresholds = [
      {
        type: 'error_rate',
        threshold: 0.1, // 10% de erro
        windowMs: 60000, // 1 minuto
      },
      {
        type: 'rate_limit_hits',
        threshold: 50, // 50 bloqueios
        windowMs: 60000,
      },
    ]
  }

  /**
   * Registra uma métrica
   */
  recordMetric(type: Metric['type'], data: Record<string, any> = {}) {
    const metric: Metric = {
      timestamp: Date.now(),
      type,
      data,
    }

    this.metrics.push(metric)

    // Limitar tamanho do array
    if (this.metrics.length > this.maxMetricsInMemory) {
      this.metrics = this.metrics.slice(-this.maxMetricsInMemory)
    }

    // Verificar alertas
    this.checkAlerts(metric)
  }

  /**
   * Registra uma requisição
   */
  recordRequest(data: {
    path: string
    method: string
    statusCode: number
    responseTime: number
    clientId?: string
  }) {
    this.recordMetric('request', data)
  }

  /**
   * Registra um erro
   */
  recordError(data: {
    error: string
    path: string
    statusCode?: number
    clientId?: string
  }) {
    this.recordMetric('error', data)
  }

  /**
   * Registra bloqueio de rate limit
   */
  recordRateLimit(data: {
    clientId: string
    path: string
  }) {
    this.recordMetric('rate_limit', data)
  }

  /**
   * Registra falha de autenticação
   */
  recordAuthFailure(data: {
    clientId?: string
    reason: string
    path: string
  }) {
    this.recordMetric('auth_failure', data)
  }

  /**
   * Registra uso da API (custos)
   */
  recordApiUsage(data: {
    provider: string
    model: string
    tokens: number
    cost?: number
  }) {
    this.recordMetric('api_usage', data)
  }

  /**
   * Verifica se deve enviar alerta
   */
  private async checkAlerts(metric: Metric) {
    const now = Date.now()

    for (const threshold of this.alertThresholds) {
      const windowStart = now - threshold.windowMs
      const recentMetrics = this.metrics.filter((m) => m.timestamp >= windowStart)

      let shouldAlert = false
      let alertData: any = {}

      switch (threshold.type) {
        case 'error_rate':
          const errors = recentMetrics.filter((m) => m.type === 'error').length
          const requests = recentMetrics.filter((m) => m.type === 'request').length
          const errorRate = requests > 0 ? errors / requests : 0
          shouldAlert = errorRate >= threshold.threshold
          alertData = { errorRate, errors, requests }
          break

        case 'rate_limit_hits':
          const rateLimitHits = recentMetrics.filter((m) => m.type === 'rate_limit').length
          shouldAlert = rateLimitHits >= threshold.threshold
          alertData = { hits: rateLimitHits }
          break
      }

      if (shouldAlert) {
        await this.sendAlert(threshold.type, alertData)
      }
    }
  }

  /**
   * Envia alerta
   */
  private async sendAlert(type: string, data: any) {
    const alert = {
      type,
      timestamp: new Date().toISOString(),
      data,
      environment: process.env.NODE_ENV || 'development',
    }

    // Log no console (sempre)
    console.warn('🚨 ALERTA:', alert)

    // Enviar webhook se configurado
    if (this.webhookUrl) {
      try {
        await fetch(this.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(alert),
        })
      } catch (error) {
        console.error('Erro ao enviar alerta:', error)
      }
    }
  }

  /**
   * Obtém estatísticas
   */
  getStats(windowMs: number = 60000): {
    requests: number
    errors: number
    rateLimitHits: number
    authFailures: number
    avgResponseTime: number
    errorRate: number
  } {
    const now = Date.now()
    const windowStart = now - windowMs
    const recentMetrics = this.metrics.filter((m) => m.timestamp >= windowStart)

    const requests = recentMetrics.filter((m) => m.type === 'request')
    const errors = recentMetrics.filter((m) => m.type === 'error')
    const rateLimitHits = recentMetrics.filter((m) => m.type === 'rate_limit')
    const authFailures = recentMetrics.filter((m) => m.type === 'auth_failure')

    const responseTimes = requests
      .map((m) => m.data.responseTime)
      .filter((t): t is number => typeof t === 'number')
    const avgResponseTime =
      responseTimes.length > 0
        ? responseTimes.reduce((a, b) => a + b, 0) / responseTimes.length
        : 0

    const errorRate = requests.length > 0 ? errors.length / requests.length : 0

    return {
      requests: requests.length,
      errors: errors.length,
      rateLimitHits: rateLimitHits.length,
      authFailures: authFailures.length,
      avgResponseTime,
      errorRate,
    }
  }
}

// Instância singleton
let monitoringInstance: MonitoringService | null = null

/**
 * Obtém instância do serviço de monitoramento
 */
export function getMonitoring(): MonitoringService {
  if (!monitoringInstance) {
    monitoringInstance = new MonitoringService()
  }
  return monitoringInstance
}

/**
 * Helper para medir tempo de resposta
 */
export async function measureResponseTime<T>(
  fn: () => Promise<T>
): Promise<{ result: T; duration: number }> {
  const start = Date.now()
  const result = await fn()
  const duration = Date.now() - start
  return { result, duration }
}

