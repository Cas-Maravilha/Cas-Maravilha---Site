# 🚀 INICIE AQUI - Guia Rápido

## ⚡ Passo 1: Iniciar Servidor

**Execute no terminal:**
```bash
npm run dev
```

**Aguarde até ver:**
```
✓ Ready in X.Xs
- Local: http://localhost:3000
```

---

## 🎨 Passo 2: Ver Preview dos Ícones

**Abra no navegador:**
```
http://localhost:3000/pwa-preview
```

**O que você verá:**
- ✅ Status do Service Worker
- ✅ Status do Manifest  
- ✅ Preview de todos os 8 ícones (72x72 até 512x512)
- ✅ Instruções para testar em dispositivo

---

## 📱 Passo 3: Testar em Dispositivo Móvel

### 1. Descobrir IP
```bash
ipconfig
```
Procure "IPv4" (ex: `192.168.1.100`)

### 2. No Dispositivo (mesma Wi-Fi)
Acesse: `http://SEU_IP:3000/pwa-preview`

### 3. Instalar PWA
- **Android**: Menu → "Adicionar à tela inicial"
- **iOS**: Compartilhar → "Adicionar à Tela de Início"

---

## ✏️ Passo 4: Personalizar Ícone (Opcional)

### Editar
1. Abra: `public/icons/icon-base.svg`
2. Edite cores, formas, texto
3. Salve

### Regenerar
```bash
node scripts/generate-pwa-icons.js
```

### Verificar
Acesse: `http://localhost:3000/pwa-preview`

---

## ✅ Checklist

- [ ] Servidor rodando (`npm run dev`)
- [ ] Acessou `/pwa-preview`
- [ ] Viu todos os ícones
- [ ] Testou em dispositivo (opcional)
- [ ] Personalizou ícone (opcional)

---

**Próximo passo**: Execute `npm run dev` e acesse `http://localhost:3000/pwa-preview`

