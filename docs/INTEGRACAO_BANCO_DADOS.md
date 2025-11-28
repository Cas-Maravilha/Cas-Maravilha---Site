# 🗄️ Guia de Integração com Banco de Dados

Este guia explica como integrar o sistema de formulários offline e push notifications com um banco de dados real.

## 📋 Opções de Banco de Dados

### Recomendado para Produção
- **PostgreSQL** - Robusto, escalável, open-source
- **MySQL/MariaDB** - Popular, bem suportado
- **MongoDB** - NoSQL, flexível
- **SQLite** - Simples, sem servidor (desenvolvimento)

### Serviços Gerenciados
- **Vercel Postgres** - Integração nativa com Vercel
- **Supabase** - PostgreSQL gerenciado + features extras
- **PlanetScale** - MySQL gerenciado
- **MongoDB Atlas** - MongoDB gerenciado

## 🔧 Configuração Básica

### 1. Instalar ORM/Driver

#### Prisma (Recomendado)
```bash
npm install @prisma/client prisma
npx prisma init
```

#### Drizzle ORM
```bash
npm install drizzle-orm drizzle-kit
```

#### TypeORM
```bash
npm install typeorm mysql2  # ou pg, sqlite3, etc
```

#### Mongoose (MongoDB)
```bash
npm install mongoose
```

### 2. Configurar Variáveis de Ambiente

Adicione ao `.env.local`:

```env
# PostgreSQL
DATABASE_URL=postgresql://user:password@localhost:5432/casmaravilha

# MySQL
DATABASE_URL=mysql://user:password@localhost:3306/casmaravilha

# MongoDB
MONGODB_URI=mongodb://localhost:27017/casmaravilha

# SQLite
DATABASE_URL=file:./data.db
```

## 📝 Schema de Banco de Dados

### Tabela: contact_forms

Armazena formulários de contato recebidos.

```sql
CREATE TABLE contact_forms (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50),
  company VARCHAR(255),
  service VARCHAR(255),
  message TEXT,
  budget VARCHAR(100),
  status VARCHAR(50) DEFAULT 'pending', -- pending, processed, archived
  source VARCHAR(50) DEFAULT 'online', -- online, offline
  synced_at TIMESTAMP, -- Quando foi sincronizado (se veio offline)
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_contact_forms_email ON contact_forms(email);
CREATE INDEX idx_contact_forms_status ON contact_forms(status);
CREATE INDEX idx_contact_forms_created_at ON contact_forms(created_at);
```

### Tabela: push_subscriptions

Armazena subscriptions de push notifications.

```sql
CREATE TABLE push_subscriptions (
  id SERIAL PRIMARY KEY,
  endpoint TEXT NOT NULL UNIQUE,
  p256dh_key TEXT NOT NULL,
  auth_key TEXT NOT NULL,
  user_id VARCHAR(255), -- Opcional: ID do usuário
  user_agent TEXT,
  ip_address VARCHAR(45),
  last_used TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_push_subscriptions_endpoint ON push_subscriptions(endpoint);
CREATE INDEX idx_push_subscriptions_user_id ON push_subscriptions(user_id);
CREATE INDEX idx_push_subscriptions_last_used ON push_subscriptions(last_used);
```

## 🔄 Migração do Sistema Atual

### 1. Migrar Formulários do IndexedDB

O IndexedDB continua funcionando para armazenamento offline. Quando sincronizar, os dados são enviados para o banco.

**Não é necessário migrar dados do IndexedDB** - eles são enviados automaticamente quando sincronizados.

### 2. Migrar Push Subscriptions

Criar script de migração:

```typescript
// scripts/migrate-subscriptions.ts
import { loadSubscriptions } from '@/lib/pushSubscriptions'
import { db } from '@/lib/db' // Seu cliente de banco

async function migrateSubscriptions() {
  const subscriptions = await loadSubscriptions()
  
  for (const sub of subscriptions) {
    await db.pushSubscription.create({
      data: {
        endpoint: sub.endpoint,
        p256dhKey: sub.keys.p256dh,
        authKey: sub.keys.auth,
        userId: sub.userId,
        lastUsed: sub.lastUsed ? new Date(sub.lastUsed) : null,
        createdAt: sub.createdAt ? new Date(sub.createdAt) : new Date(),
      },
    })
  }
  
  console.log(`Migrados ${subscriptions.length} subscriptions`)
}
```

## 💻 Implementação com Prisma

### 1. Schema Prisma

```prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql" // ou mysql, sqlite, etc
  url      = env("DATABASE_URL")
}

model ContactForm {
  id        Int      @id @default(autoincrement())
  name      String
  email     String
  phone     String?
  company   String?
  service   String?
  message   String?  @db.Text
  budget    String?
  status    String   @default("pending")
  source    String   @default("online")
  syncedAt  DateTime?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([email])
  @@index([status])
  @@index([createdAt])
}

model PushSubscription {
  id        Int      @id @default(autoincrement())
  endpoint  String   @unique
  p256dhKey String
  authKey   String
  userId    String?
  userAgent String?
  ipAddress String?
  lastUsed  DateTime?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([endpoint])
  @@index([userId])
  @@index([lastUsed])
}
```

### 2. Cliente Prisma

```typescript
// lib/db.ts
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db
```

### 3. Atualizar Endpoint de Contato

```typescript
// app/api/contact/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validar dados
    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: 'Nome e email são obrigatórios' },
        { status: 400 }
      )
    }

    // Salvar no banco
    const contactForm = await db.contactForm.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone,
        company: body.company,
        service: body.service,
        message: body.message,
        budget: body.budget,
        source: body.source || 'online', // 'offline' se veio do IndexedDB
        syncedAt: body.source === 'offline' ? new Date() : null,
      },
    })

    // Enviar email de notificação (opcional)
    // await sendEmailNotification(contactForm)

    return NextResponse.json({
      success: true,
      message: 'Formulário recebido com sucesso',
      id: contactForm.id,
    })
  } catch (error: any) {
    console.error('Erro ao salvar formulário:', error)
    return NextResponse.json(
      { error: 'Erro ao processar formulário' },
      { status: 500 }
    )
  }
}
```

### 4. Atualizar Push Subscriptions

```typescript
// lib/pushSubscriptions.ts (versão com banco)
import { db } from '@/lib/db'

export async function addSubscription(
  subscription: Omit<PushSubscription, 'createdAt' | 'lastUsed'>
): Promise<void> {
  await db.pushSubscription.upsert({
    where: { endpoint: subscription.endpoint },
    update: {
      p256dhKey: subscription.keys.p256dh,
      authKey: subscription.keys.auth,
      userId: subscription.userId,
      lastUsed: new Date(),
      updatedAt: new Date(),
    },
    create: {
      endpoint: subscription.endpoint,
      p256dhKey: subscription.keys.p256dh,
      authKey: subscription.keys.auth,
      userId: subscription.userId,
      lastUsed: new Date(),
    },
  })
}

export async function removeSubscription(endpoint: string): Promise<void> {
  await db.pushSubscription.delete({
    where: { endpoint },
  })
}

export async function loadSubscriptions(): Promise<PushSubscription[]> {
  const subs = await db.pushSubscription.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return subs.map((sub) => ({
    endpoint: sub.endpoint,
    keys: {
      p256dh: sub.p256dhKey,
      auth: sub.authKey,
    },
    userId: sub.userId || undefined,
    createdAt: sub.createdAt.toISOString(),
    lastUsed: sub.lastUsed?.toISOString(),
  }))
}
```

## 🔍 Queries Úteis

### Buscar Formulários Pendentes

```typescript
const pendingForms = await db.contactForm.findMany({
  where: { status: 'pending' },
  orderBy: { createdAt: 'desc' },
})
```

### Estatísticas de Formulários

```typescript
const stats = await db.contactForm.groupBy({
  by: ['status'],
  _count: true,
})
```

### Limpar Subscriptions Antigas

```typescript
const thirtyDaysAgo = new Date()
thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

await db.pushSubscription.deleteMany({
  where: {
    lastUsed: {
      lt: thirtyDaysAgo,
    },
  },
})
```

## 🚀 Deploy

### Vercel + Vercel Postgres

1. Conectar Vercel Postgres no dashboard
2. Variável `DATABASE_URL` é configurada automaticamente
3. Executar migrations no build:

```json
// package.json
{
  "scripts": {
    "build": "prisma generate && prisma migrate deploy && next build"
  }
}
```

### Outros Provedores

1. Configurar banco de dados no provedor
2. Adicionar `DATABASE_URL` nas variáveis de ambiente
3. Executar migrations manualmente ou via CI/CD

## 📊 Dashboard Admin (Opcional)

Criar página admin para visualizar dados:

```typescript
// app/admin/contacts/page.tsx
'use client'

import { useEffect, useState } from 'react'
import { db } from '@/lib/db'

export default function AdminContacts() {
  const [contacts, setContacts] = useState([])

  useEffect(() => {
    fetch('/api/admin/contacts')
      .then(res => res.json())
      .then(data => setContacts(data))
  }, [])

  return (
    <div>
      <h1>Formulários de Contato</h1>
      <table>
        {/* Renderizar tabela */}
      </table>
    </div>
  )
}
```

## 🔒 Segurança

1. **Autenticação Admin**
   - Proteger rotas admin com autenticação
   - Usar NextAuth.js ou similar

2. **Validação de Dados**
   - Validar todos os inputs
   - Sanitizar dados antes de salvar

3. **Rate Limiting**
   - Limitar requisições por IP
   - Prevenir spam de formulários

4. **Backup**
   - Fazer backup regular do banco
   - Testar restauração de backups

## 📚 Recursos

- [Prisma Docs](https://www.prisma.io/docs)
- [Next.js Database](https://nextjs.org/docs/app/building-your-application/data-fetching)
- [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres)

