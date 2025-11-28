# 🚀 Como Iniciar o Servidor

## Problema: Servidor não está rodando

Se `http://localhost:3000/pwa-preview` não está funcionando, o servidor precisa ser iniciado.

## ✅ Solução Rápida

### Opção 1: Terminal do Projeto

1. Abra um terminal na pasta do projeto
2. Execute:
   ```bash
   npm run dev
   ```

3. Aguarde a mensagem:
   ```
   ▲ Next.js 14.2.33
   - Local:        http://localhost:3000
   ```

4. Acesse: `n`

### Opção 2: VS Code

1. Abra o terminal integrado (Ctrl + `)
2. Execute: 
3. Aguarde o servidor iniciar
4. Acesse a URL

### Opção 3: PowerShell/CMD

```powershell
cd "D:\Usuario\Maravilha\Desktop\Cas Maravilha - Site"
npm run dev
```

## 🔍 Verificar se Está Rodando

### Windows
```powershell
Test-NetConnection -ComputerName localhost -Port 3000
```

### Ou simplesmente
Abra o navegador e acesse: `http://localhost:3000`

Se aparecer a homepage, o servidor está rodando!

## ⚠️ Problemas Comuns

### Porta 3000 já em uso
```bash
# Use outra porta
npm run dev -- -p 3001
# Acesse: http://localhost:3001/pwa-preview
```

### Erro ao iniciar
```bash
# Limpar cache e reinstalar
rm -rf .next node_modules
npm install
npm run dev
```

### Servidor não responde
1. Pare o servidor (Ctrl + C)
2. Limpe o cache: `rm -rf .next`
3. Inicie novamente: `npm run dev`

## 📱 Acessar do Dispositivo

Após iniciar o servidor:

1. Descubra seu IP:
   ```bash
   ipconfig  # Windows
   ```

2. No dispositivo, acesse:
   ```
   http://SEU_IP:3000/pwa-preview
   ```

---

**Status**: Servidor precisa ser iniciado manualmente
**Comando**: `npm run dev`

