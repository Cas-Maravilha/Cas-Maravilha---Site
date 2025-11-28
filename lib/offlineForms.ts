/**
 * Utilitário IndexedDB para gerenciar formulários pendentes offline
 * Armazena formulários quando offline e sincroniza quando online
 */

const DB_NAME = 'casmaravilha-offline-forms'
const DB_VERSION = 1
const STORE_NAME = 'pendingForms'

export interface PendingForm {
  id: string
  url: string
  method: string
  headers: Record<string, string>
  data: Record<string, any>
  timestamp: number
  retries: number
  maxRetries?: number
}

class OfflineFormsDB {
  private db: IDBDatabase | null = null

  /**
   * Abre conexão com IndexedDB
   */
  async open(): Promise<IDBDatabase> {
    if (this.db) {
      return this.db
    }

    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION)

      request.onerror = () => {
        reject(new Error('Erro ao abrir IndexedDB'))
      }

      request.onsuccess = () => {
        this.db = request.result
        resolve(this.db)
      }

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result

        // Criar object store se não existir
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          const objectStore = db.createObjectStore(STORE_NAME, {
            keyPath: 'id',
            autoIncrement: false,
          })

          // Índices para busca eficiente
          objectStore.createIndex('timestamp', 'timestamp', { unique: false })
          objectStore.createIndex('retries', 'retries', { unique: false })
        }
      }
    })
  }

  /**
   * Fecha conexão com IndexedDB
   */
  close() {
    if (this.db) {
      this.db.close()
      this.db = null
    }
  }

  /**
   * Salva um formulário pendente
   */
  async saveForm(form: Omit<PendingForm, 'id' | 'timestamp' | 'retries'>): Promise<string> {
    const db = await this.open()
    const id = `form_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    const pendingForm: PendingForm = {
      id,
      timestamp: Date.now(),
      retries: 0,
      maxRetries: 5,
      ...form,
    }

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite')
      const store = transaction.objectStore(STORE_NAME)
      const request = store.add(pendingForm)

      request.onsuccess = () => {
        resolve(id)
      }

      request.onerror = () => {
        reject(new Error('Erro ao salvar formulário'))
      }
    })
  }

  /**
   * Busca todos os formulários pendentes
   */
  async getAllForms(): Promise<PendingForm[]> {
    const db = await this.open()

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readonly')
      const store = transaction.objectStore(STORE_NAME)
      const request = store.getAll()

      request.onsuccess = () => {
        resolve(request.result || [])
      }

      request.onerror = () => {
        reject(new Error('Erro ao buscar formulários'))
      }
    })
  }

  /**
   * Busca um formulário por ID
   */
  async getForm(id: string): Promise<PendingForm | null> {
    const db = await this.open()

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readonly')
      const store = transaction.objectStore(STORE_NAME)
      const request = store.get(id)

      request.onsuccess = () => {
        resolve(request.result || null)
      }

      request.onerror = () => {
        reject(new Error('Erro ao buscar formulário'))
      }
    })
  }

  /**
   * Remove um formulário pendente
   */
  async removeForm(id: string): Promise<void> {
    const db = await this.open()

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite')
      const store = transaction.objectStore(STORE_NAME)
      const request = store.delete(id)

      request.onsuccess = () => {
        resolve()
      }

      request.onerror = () => {
        reject(new Error('Erro ao remover formulário'))
      }
    })
  }

  /**
   * Incrementa contador de tentativas
   */
  async incrementRetries(id: string): Promise<void> {
    const form = await this.getForm(id)
    if (!form) return

    const db = await this.open()
    const updatedForm = {
      ...form,
      retries: form.retries + 1,
    }

    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_NAME], 'readwrite')
      const store = transaction.objectStore(STORE_NAME)
      const request = store.put(updatedForm)

      request.onsuccess = () => {
        resolve()
      }

      request.onerror = () => {
        reject(new Error('Erro ao atualizar tentativas'))
      }
    })
  }

  /**
   * Limpa formulários antigos (mais de 7 dias)
   */
  async cleanOldForms(): Promise<number> {
    const forms = await this.getAllForms()
    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000
    const oldForms = forms.filter((form) => form.timestamp < sevenDaysAgo)

    for (const form of oldForms) {
      await this.removeForm(form.id)
    }

    return oldForms.length
  }

  /**
   * Conta formulários pendentes
   */
  async count(): Promise<number> {
    const forms = await this.getAllForms()
    return forms.length
  }
}

// Instância singleton
const offlineFormsDB = new OfflineFormsDB()

/**
 * Salva formulário offline
 */
export async function saveFormOffline(
  url: string,
  data: Record<string, any>,
  method: string = 'POST',
  headers: Record<string, string> = {}
): Promise<string> {
  return offlineFormsDB.saveForm({
    url,
    method,
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    data,
  })
}

/**
 * Busca todos os formulários pendentes
 */
export async function getPendingForms(): Promise<PendingForm[]> {
  return offlineFormsDB.getAllForms()
}

/**
 * Remove formulário pendente
 */
export async function removePendingForm(id: string): Promise<void> {
  return offlineFormsDB.removeForm(id)
}

/**
 * Limpa formulários antigos
 */
export async function cleanOldForms(): Promise<number> {
  return offlineFormsDB.cleanOldForms()
}

/**
 * Conta formulários pendentes
 */
export async function getPendingFormsCount(): Promise<number> {
  return offlineFormsDB.count()
}

/**
 * Verifica se há formulários pendentes
 */
export async function hasPendingForms(): Promise<boolean> {
  const count = await getPendingFormsCount()
  return count > 0
}

