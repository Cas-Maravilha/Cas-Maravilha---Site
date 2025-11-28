# 🚀 Como Iniciar o Servidor - Guia Rápido

## ⚠️ Problema: `http://localhost:3000/pwa-preview` não funciona

**Causa**: O servidor de desenvolvimento não está rodando.

## ✅ Solução (Escolha uma opção)

### Opção 1: Script Automático (Mais Fácil)

**Windows:**
- Duplo clique em `start.bat` na raiz do projeto
- Ou execute no terminal: `.\start.bat`

**PowerShell:**
- Execute: `.\start.ps1`

### Opção 2: Manual no Terminal

1. **Abra um terminal** na pasta do projeto:
   ```
   D:\Usuario\Maravilha\Desktop\Cas Maravilha - Site
   ```

2. **Execute:**
   ```bash
   npm run dev
   ```

3. **Aguarde** até ver:
   ```
   ▲ Next.js 14.2.33
   - Local:        http://localhost:3000
   ✓ Ready in 2.3s
   ```

4. **Acesse no navegador:**
   - Homepage: `http://localhost:3000`
   - Preview PWA: `http://localhost:3000/pwa-preview`

### Opção 3: VS Code

1. Abra o projeto no VS Code
2. Pressione `Ctrl + ~` para abrir o terminal
3. Execute: `npm run dev`
4. Aguarde o servidor iniciar
5. Acesse as URLs acima

## 🔍 Verificar se Está Funcionando

### Teste 1: Homepage
Acesse: `http://localhost:3000`

Se aparecer a página inicial, está funcionando!

### Teste 2: Preview PWA
Acesse: `http://localhost:3000/pwa-preview`

Deve mostrar a página de preview dos ícones.

## ⚠️ Problemas Comuns

### Porta 3000 já em uso
```bash
# Use outra porta
npm run dev -- -p 3001
# Acesse: http://localhost:3001/pwa-preview
```

### Erro "Cannot find module"
```bash
# Reinstalar dependências
npm install
npm run dev
```

### Servidor não inicia
```bash
# Limpar cache
rm -rf .next
npm run dev
```

## 📱 Acessar do Dispositivo Móvel

Após iniciar o servidor:

1. **Descubra seu IP:**
   ```bash
   ipconfig
   # Procure por "IPv4" (ex: 192.168.1.100)
   ```

2. **No dispositivo móvel** (mesma Wi-Fi):
   - Acesse: `http://192.168.1.100:3000/pwa-preview`
   - Substitua pelo seu IP real

## ✅ Checklist

- [ ] Terminal aberto na pasta do projeto
- [ ] Executou `npm run dev`
- [ ] Viu mensagem "Ready"
- [ ] Acessou `http://localhost:3000`
- [ ] Homepage carregou
- [ ] Acessou `http://localhost:3000/pwa-preview`
- [ ] Preview PWA carregou

---

**Status**: Servidor precisa ser iniciado manualmente
**Comando**: `npm run dev`
**Aguarde**: 5-10 segundos para iniciar

