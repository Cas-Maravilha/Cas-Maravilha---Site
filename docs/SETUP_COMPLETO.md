# 🚀 Guia de Configuração Completa

Este guia explica como configurar todas as funcionalidades implementadas.

## 📋 Índice

1. [Configuração Inicial](#configuração-inicial)
2. [VAPID Keys para Push Notifications](#vapid-keys)
3. [Endpoints de API](#endpoints-de-api)
4. [Teste em Dispositivos Móveis](#teste-em-dispositivos-móveis)
5. [Verificação e Troubleshooting](#verificação)

## 🔧 Configuração Inicial

### 1. Instalar Dependências

```bash
npm install
```

### 2. Instalar Dependências Opcionais

Para Push Notifications:
```bash
npm install web-push
```

Para Rate Limiting Distribuído (opcional):
```bash
npm install @upstash/ratelimit @upstash/redis
```

## 🔑 VAPID Keys para Push Notifications

### Gerar VAPID Keys

```bash
npm run generate-vapid-keys
```

Isso irá gerar e exibir as chaves. Adicione-as ao `.env.local`:

```env
NEXT_PUBLIC_VAPID_PUBLIC_KEY=sua_chave_publica_aqui
VAPID_PRIVATE_KEY=sua_chave_privada_aqui
```

⚠️ **Importante:**
- `NEXT_PUBLIC_VAPID_PUBLIC_KEY` pode ser exposta (é pública)
- `VAPID_PRIVATE_KEY` deve ser mantida SECRETA
- Nunca commite `VAPID_PRIVATE_KEY` no Git

### Verificar Configuração

Após configurar, verifique:
```bash
curl http://localhost:3000/api/push/test
```

## 📡 Endpoints de API

### 1. Formulário de Contato

**POST** `/api/contact`

Recebe formulários de contato (online e offline).

**Body:**
```json
{
  "name": "João Silva",
  "email": "joao@example.com",
  "phone": "+244 123 456 789",
  "company": "Empresa XYZ",
  "service": "Automação de Processos",
  "message": "Gostaria de mais informações",
  "budget": "R$ 10.000 - R$ 50.000"
}
```

**Resposta:**
```json
{
  "success": true,
  "message": "Formulário recebido com sucesso. Entraremos em contato em breve."
}
```

### 2. Push Subscriptions

**POST** `/api/push/subscribe`

Registra uma subscription para push notifications.

**Body:**
```json
{
  "endpoint": "https://fcm.googleapis.com/...",
  "keys": {
    "p256dh": "...",
    "auth": "..."
  },
  "userId": "opcional"
}
```

**GET** `/api/push/subscribe`

Retorna estatísticas de subscriptions.

### 3. Enviar Push Notifications

**POST** `/api/push/send`

Envia notificações push para todas as subscriptions ou uma específica.

**Body (todos):**
```json
{
  "title": "Nova Mensagem",
  "message": "Você recebeu uma nova mensagem",
  "url": "/mensagens"
}
```

**Body (específica):**
```json
{
  "title": "Nova Mensagem",
  "message": "Você recebeu uma nova mensagem",
  "url": "/mensagens",
  "targetEndpoint": {
    "endpoint": "https://fcm.googleapis.com/...",
    "keys": {
      "p256dh": "...",
      "auth": "..."
    }
  }
}
```

**GET** `/api/push/test`

Verifica status do sistema de push notifications.

## 📱 Teste em Dispositivos Móveis

### 1. Descobrir IP Local

```bash
npm run test-mobile
```

Isso mostrará seu IP local e URL para acessar.

### 2. Iniciar Servidor

```bash
npm run dev -- -H 0.0.0.0
```

O flag `-H 0.0.0.0` faz o servidor escutar em todas as interfaces de rede.

### 3. Acessar no Dispositivo

No navegador do celular, acesse:
```
http://SEU_IP:3000
```

Exemplo: `http://192.168.1.100:3000`

### 4. Testar Funcionalidades

#### Service Worker e Cache
1. Acesse algumas páginas
2. Ative modo offline
3. Verifique se páginas ainda carregam

#### Formulários Offline
1. Vá para `/contato`
2. Preencha o formulário
3. Desative conexão
4. Envie o formulário
5. Reative conexão
6. Aguarde sincronização automática

#### Push Notifications
1. Solicite permissão de notificações
2. Registre subscription
3. Envie notificação de teste via API

## ✅ Verificação

### Checklist de Funcionalidades

#### Service Worker
- [ ] Service Worker registrado (verificar em DevTools > Application > Service Workers)
- [ ] Cache funcionando (verificar Network tab)
- [ ] Página offline aparece quando sem conexão

#### Formulários Offline
- [ ] Formulário salva quando offline
- [ ] Formulário sincroniza quando online
- [ ] IndexedDB contém formulários pendentes (DevTools > Application > IndexedDB)
- [ ] Notificação aparece quando sincronizado

#### Push Notifications
- [ ] VAPID keys configuradas
- [ ] web-push instalado
- [ ] Permissão de notificações concedida
- [ ] Subscription registrada
- [ ] Notificações são recebidas

### Testes de API

```bash
# Testar endpoint de contato
curl -X POST http://localhost:3000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Teste","email":"teste@example.com"}'

# Verificar push subscriptions
curl http://localhost:3000/api/push/subscribe

# Verificar status de push
curl http://localhost:3000/api/push/test
```

## 🐛 Troubleshooting

### Service Worker não registra
- Verifique se está usando HTTPS ou localhost
- Limpe cache do navegador
- Verifique console para erros

### Formulários não sincronizam
- Verifique se Background Sync está habilitado
- Verifique IndexedDB no DevTools
- Verifique logs do Service Worker

### Push Notifications não funcionam
- Verifique se VAPID keys estão configuradas
- Verifique se web-push está instalado
- Verifique permissão de notificações
- Verifique se Service Worker está ativo

### Não consigo acessar pelo IP
- Verifique firewall do Windows/Mac
- Certifique-se de que servidor está em 0.0.0.0
- Tente desativar temporariamente antivírus

## 📚 Documentação Adicional

- [Guia de Teste Mobile](TESTE_MOBILE.md)
- [Push Notifications](PUSH_NOTIFICATIONS.md)
- [Implementação Offline Forms](OFFLINE_FORMS_IMPLEMENTATION.md)

## 🔗 Próximos Passos

1. **Integrar com Banco de Dados Real**
   - Substituir arquivo JSON por banco de dados
   - Implementar persistência de formulários
   - Implementar persistência de subscriptions

2. **Enviar Emails**
   - Configurar serviço de email (Resend, SendGrid, etc.)
   - Enviar notificações por email quando formulário chega

3. **Dashboard Admin**
   - Visualizar formulários recebidos
   - Gerenciar subscriptions
   - Estatísticas de uso

4. **Integração com CRM**
   - Enviar leads para CRM
   - Sincronizar dados

