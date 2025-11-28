# 📱 Guia de Teste em Dispositivos Móveis

Este guia explica como testar as funcionalidades PWA, offline e push notifications em dispositivos móveis reais.

## 📋 Pré-requisitos

1. **Servidor rodando e acessível na rede local**
   - Verifique o IP do seu computador
   - Certifique-se de que o firewall permite conexões na porta do servidor
   - Use HTTPS ou HTTP local (alguns recursos PWA requerem HTTPS)

2. **Dispositivo móvel na mesma rede Wi-Fi**

3. **Navegador moderno** (Chrome, Edge, Safari iOS 11.3+)

## 🚀 Passo a Passo

### 1. Preparar o Servidor

#### Opção A: Usar IP Local (HTTP)
```bash
# No terminal, execute:
npm run dev -- -H 0.0.0.0

# Ou se usar Next.js diretamente:
next dev -H 0.0.0.0
```

#### Opção B: Usar HTTPS (Recomendado para PWA completo)
```bash
# Instalar mkcert para certificados locais
# Windows (com Chocolatey):
choco install mkcert

# Gerar certificado:
mkcert -install
mkcert localhost 192.168.1.XXX  # Substitua pelo seu IP

# Configurar Next.js para HTTPS (criar next.config.js customizado)
```

### 2. Encontrar seu IP

**Windows:**
```powershell
ipconfig
# Procure por "IPv4 Address" na sua conexão Wi-Fi/Ethernet
```

**Mac/Linux:**
```bash
ifconfig
# ou
ip addr show
```

### 3. Acessar no Dispositivo Móvel

1. Abra o navegador no celular
2. Digite: `http://SEU_IP:3000` (ou porta configurada)
3. Exemplo: `http://192.168.1.100:3000`

### 4. Testar Service Worker e Cache

#### ✅ Teste 1: Instalação PWA
1. No navegador móvel, abra o menu (3 pontos)
2. Procure por "Adicionar à tela inicial" ou "Instalar app"
3. Confirme a instalação
4. Verifique se o ícone aparece na tela inicial
5. Abra o app instalado

**Resultado esperado:** App abre em modo standalone, sem barra do navegador

#### ✅ Teste 2: Funcionamento Offline
1. Acesse algumas páginas do site (home, contato, serviços)
2. Abra o DevTools (se possível) ou use Chrome Remote Debugging
3. Vá em Network > Throttling > Offline
4. Tente navegar para uma página não visitada
5. Verifique se aparece a página `/offline`

**Resultado esperado:** Página offline é exibida quando não há conexão

#### ✅ Teste 3: Cache de Assets
1. Com conexão, carregue a página inicial
2. Ative modo offline
3. Recarregue a página
4. Verifique se imagens, CSS e JS ainda carregam

**Resultado esperado:** Assets estáticos carregam do cache

### 5. Testar Formulários Offline

#### ✅ Teste 4: Salvar Formulário Offline
1. Vá para `/contato`
2. Preencha o formulário
3. Ative modo offline (ou desative Wi-Fi)
4. Envie o formulário
5. Verifique se aparece mensagem de "salvo offline"

**Resultado esperado:** Formulário é salvo no IndexedDB

#### ✅ Teste 5: Sincronização Automática
1. Com formulário salvo offline
2. Reative a conexão
3. Aguarde alguns segundos
4. Verifique se o formulário foi enviado automaticamente

**Resultado esperado:** Formulário é enviado quando conexão volta

#### ✅ Teste 6: Verificar IndexedDB
1. No Chrome Mobile, abra DevTools (via USB debugging)
2. Vá em Application > IndexedDB > `casmaravilha-offline-forms`
3. Verifique se há formulários pendentes

### 6. Testar Push Notifications

#### ✅ Teste 7: Solicitar Permissão
1. No app, implemente botão para ativar notificações
2. Clique no botão
3. Confirme a permissão no navegador

**Resultado esperado:** Permissão é solicitada e concedida

#### ✅ Teste 8: Receber Notificação
1. Com permissão concedida
2. Envie uma notificação de teste do servidor
3. Verifique se a notificação aparece

**Resultado esperado:** Notificação push é exibida

#### ✅ Teste 9: Click em Notificação
1. Receba uma notificação
2. Clique nela
3. Verifique se o app abre na URL correta

**Resultado esperado:** App abre na página especificada

## 🔧 Chrome Remote Debugging (Android)

Para debug avançado no Android:

1. **Habilitar USB Debugging no Android:**
   - Configurações > Sobre o telefone > Toque 7x em "Número da compilação"
   - Configurações > Opções do desenvolvedor > Ativar depuração USB

2. **Conectar via USB:**
   ```bash
   # No computador, verificar se dispositivo aparece:
   adb devices
   ```

3. **Abrir DevTools:**
   - Chrome no computador: `chrome://inspect`
   - Selecione seu dispositivo
   - Clique em "Inspect"

## 🍎 Safari Web Inspector (iOS)

Para debug no iPhone/iPad:

1. **Habilitar Web Inspector:**
   - Configurações > Safari > Avançado > Web Inspector (ativar)

2. **Conectar iPhone ao Mac via USB**

3. **Abrir Safari no Mac:**
   - Desenvolver > [Seu iPhone] > [Página aberta]

## 📊 Checklist de Testes

### Funcionalidades Básicas
- [ ] PWA instalável
- [ ] Ícone na tela inicial
- [ ] Modo standalone funciona
- [ ] Service Worker registrado
- [ ] Cache de páginas funciona
- [ ] Página offline aparece quando sem conexão

### Formulários Offline
- [ ] Formulário salva quando offline
- [ ] Formulário sincroniza quando online
- [ ] Notificação de sucesso aparece
- [ ] IndexedDB armazena corretamente
- [ ] Múltiplos formulários funcionam

### Push Notifications
- [ ] Permissão é solicitada
- [ ] Notificações são recebidas
- [ ] Click em notificação abre app
- [ ] Notificações funcionam em background

### Performance
- [ ] Carregamento rápido
- [ ] Cache reduz requisições
- [ ] Imagens carregam do cache
- [ ] Assets estáticos em cache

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
- Verifique permissão de notificações
- Verifique se Service Worker está ativo

### Não consigo acessar pelo IP
- Verifique firewall do Windows/Mac
- Verifique se servidor está escutando em 0.0.0.0
- Tente desativar temporariamente antivírus

## 📝 Notas Importantes

1. **HTTPS é obrigatório para:**
   - Service Worker em produção
   - Push Notifications
   - Algumas APIs do navegador

2. **HTTP funciona apenas para:**
   - localhost
   - Desenvolvimento local
   - Testes básicos

3. **iOS Safari:**
   - Service Worker suportado desde iOS 11.3
   - Push Notifications requerem iOS 16.4+
   - Algumas funcionalidades podem ter limitações

4. **Android Chrome:**
   - Suporte completo a todas as funcionalidades
   - Melhor experiência de teste

## 🔗 Recursos Úteis

- [PWA Checklist](https://web.dev/pwa-checklist/)
- [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Push API](https://developer.mozilla.org/en-US/docs/Web/API/Push_API)
- [IndexedDB API](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)

## 📞 Suporte

Se encontrar problemas, verifique:
1. Console do navegador (F12)
2. Service Worker logs (Application > Service Workers)
3. Network tab para requisições
4. IndexedDB para dados armazenados

