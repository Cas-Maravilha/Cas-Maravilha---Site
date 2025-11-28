# 🚀 Como Iniciar o Servidor para Testes

## ⚠️ Importante

O servidor Next.js precisa estar rodando **antes** de testar os endpoints.

## 📋 Passo a Passo

### 1. Abrir Terminal

Abra um terminal PowerShell ou CMD na raiz do projeto:
```
D:\Usuario\Maravilha\Desktop\Cas Maravilha - Site
```

### 2. Iniciar Servidor

Execute o comando:

```bash
npm run dev -- -H 0.0.0.0
```

**Ou se o comando acima não funcionar no PowerShell:**

```powershell
$env:PORT=3000; npm run dev
```

### 3. Aguardar Inicialização

Aguarde até aparecer no terminal:

```
✓ Ready in Xs
○ Local:        http://localhost:3000
○ Network:      http://172.18.16.1:3000
```

### 4. Testar Endpoints

**Em outro terminal**, execute os testes:

```powershell
# Opção 1: Script automatizado
npm run test-endpoints

# Opção 2: Testes manuais
# 1. Push Status
Invoke-WebRequest -Uri "http://localhost:3000/api/push/test" -UseBasicParsing

# 2. Subscriptions
Invoke-WebRequest -Uri "http://localhost:3000/api/push/subscribe" -UseBasicParsing

# 3. Contato
$body = @{ name = "Teste"; email = "teste@example.com" } | ConvertTo-Json
Invoke-WebRequest -Uri "http://localhost:3000/api/contact" -Method POST -Body $body -ContentType "application/json" -UseBasicParsing
```

## 🔍 Verificar se Servidor Está Rodando

### Método 1: Verificar Porta

```powershell
netstat -ano | findstr :3000
```

Se aparecer algo como:
```
TCP    0.0.0.0:3000           0.0.0.0:0              LISTENING
```
O servidor está rodando!

### Método 2: Testar no Navegador

Abra no navegador:
- http://localhost:3000/api/push/test

Se aparecer JSON, o servidor está funcionando!

### Método 3: Verificar Processos Node

```powershell
Get-Process node -ErrorAction SilentlyContinue
```

## 🐛 Troubleshooting

### Erro: "Porta 3000 já está em uso"

**Solução 1:** Parar processos Node
```powershell
Get-Process node | Stop-Process -Force
```

**Solução 2:** Usar outra porta
```bash
npm run dev -- -H 0.0.0.0 -p 3001
```

### Erro: "Cannot find module"

**Solução:** Instalar dependências
```bash
npm install
```

### Servidor não inicia

1. Verifique se está na pasta correta
2. Verifique se `node_modules` existe
3. Verifique se há erros no terminal
4. Tente limpar cache:
   ```bash
   rm -rf .next
   npm run dev -- -H 0.0.0.0
   ```

## 📝 Comandos Úteis

### Parar Servidor
Pressione `Ctrl+C` no terminal onde o servidor está rodando

### Ver Logs em Tempo Real
O servidor Next.js mostra logs automaticamente no terminal

### Reiniciar Servidor
1. Parar com `Ctrl+C`
2. Executar `npm run dev -- -H 0.0.0.0` novamente

## ✅ Checklist

Antes de testar endpoints, verifique:

- [ ] Servidor está rodando (`npm run dev -- -H 0.0.0.0`)
- [ ] Apareceu "Ready" no terminal
- [ ] Porta 3000 está em uso (verificar com `netstat`)
- [ ] Pode acessar http://localhost:3000 no navegador
- [ ] `.env.local` existe com VAPID keys

## 🎯 Próximos Passos

Após o servidor estar rodando:

1. ✅ Testar endpoints (ver `TESTAR_ENDPOINTS.md`)
2. ✅ Testar em dispositivo móvel (ver `docs/TESTE_MOBILE.md`)
3. ✅ Testar formulários offline
4. ✅ Testar push notifications

