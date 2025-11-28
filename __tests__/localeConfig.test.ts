/**
 * Testes para funções de formatação de locale
 */

import { formatPhone, formatDate, getDefaultCurrency, getLocaleConfigSync } from '@/lib/localeConfig'
import type { Locale } from '@/i18n'

describe('localeConfig', () => {
  describe('formatPhone', () => {
    it('deve formatar telefone com prefixo do locale pt', () => {
      const result = formatPhone('923456789', 'pt')
      expect(result).toBe('+244 923456789')
    })

    it('deve formatar telefone com prefixo do locale en', () => {
      const result = formatPhone('923456789', 'en')
      expect(result).toBe('+1 923456789')
    })

    it('não deve adicionar prefixo se o telefone já tiver prefixo', () => {
      const result = formatPhone('+244923456789', 'pt')
      expect(result).toBe('+244923456789')
    })

    it('deve limpar caracteres não numéricos antes de formatar', () => {
      const result = formatPhone('923-456-789', 'pt')
      expect(result).toBe('+244 923456789')
    })

    it('deve funcionar com números com espaços', () => {
      const result = formatPhone('923 456 789', 'pt')
      expect(result).toBe('+244 923456789')
    })
  })

  describe('formatDate', () => {
    it('deve formatar data no formato pt (dd/MM/yyyy)', () => {
      const date = new Date('2024-11-27')
      const result = formatDate(date, 'pt')
      expect(result).toBe('27/11/2024')
    })

    it('deve formatar data no formato en (MM/dd/yyyy)', () => {
      const date = new Date('2024-11-27')
      const result = formatDate(date, 'en')
      expect(result).toBe('11/27/2024')
    })

    it('deve funcionar com string de data', () => {
      const result = formatDate('2024-11-27', 'pt')
      expect(result).toBe('27/11/2024')
    })

    it('deve usar formato customizado quando fornecido', () => {
      const date = new Date('2024-11-27')
      const result = formatDate(date, 'pt', 'dd/MM/yyyy')
      expect(result).toBe('27/11/2024')
    })

    it('deve formatar corretamente datas com um dígito no dia/mês', () => {
      const date = new Date('2024-01-05')
      const result = formatDate(date, 'pt')
      expect(result).toBe('05/01/2024')
    })
  })

  describe('getDefaultCurrency', () => {
    it('deve retornar AOA para locale pt', () => {
      const result = getDefaultCurrency('pt')
      expect(result).toBe('AOA')
    })

    it('deve retornar USD para locale en', () => {
      const result = getDefaultCurrency('en')
      expect(result).toBe('USD')
    })
  })

  describe('getLocaleConfigSync', () => {
    it('deve retornar configurações corretas para locale pt', () => {
      const config = getLocaleConfigSync('pt')
      expect(config.currency).toBe('AOA')
      expect(config.phonePrefix).toBe('+244')
      expect(config.dateFormat).toBe('dd/MM/yyyy')
      expect(config.timeFormat).toBe('HH:mm')
      expect(config.country).toBe('Angola')
      expect(config.countryCode).toBe('AO')
    })

    it('deve retornar configurações corretas para locale en', () => {
      const config = getLocaleConfigSync('en')
      expect(config.currency).toBe('USD')
      expect(config.phonePrefix).toBe('+1')
      expect(config.dateFormat).toBe('MM/dd/yyyy')
      expect(config.timeFormat).toBe('h:mm a')
      expect(config.country).toBe('Angola')
      expect(config.countryCode).toBe('AO')
    })

    it('deve incluir todas as propriedades necessárias', () => {
      const config = getLocaleConfigSync('pt')
      expect(config).toHaveProperty('currency')
      expect(config).toHaveProperty('phonePrefix')
      expect(config).toHaveProperty('dateFormat')
      expect(config).toHaveProperty('timeFormat')
      expect(config).toHaveProperty('datetimeFormat')
      expect(config).toHaveProperty('country')
      expect(config).toHaveProperty('countryCode')
    })
  })

  describe('Edge Cases', () => {
    it('deve lidar com telefone vazio', () => {
      const result = formatPhone('', 'pt')
      expect(result).toBe('+244 ')
    })

    it('deve lidar com telefone apenas com prefixo', () => {
      const result = formatPhone('+244', 'pt')
      expect(result).toBe('+244')
    })

    it('deve formatar data de hoje corretamente', () => {
      const today = new Date()
      const result = formatDate(today, 'pt')
      // Verifica se o formato está correto (dd/MM/yyyy)
      expect(result).toMatch(/^\d{2}\/\d{2}\/\d{4}$/)
    })

    it('deve manter consistência entre formatPhone e getLocaleConfigSync', () => {
      const config = getLocaleConfigSync('pt')
      const phone = formatPhone('923456789', 'pt')
      expect(phone).toContain(config.phonePrefix)
    })
  })
})

