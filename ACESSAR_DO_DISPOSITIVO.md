# 📱 Como Acessar do Dispositivo Móvel

## ✅ Status do Servidor

O servidor está sendo iniciado. Aguarde alguns segundos até ver "Ready" no terminal.

---

## 📍 Seu IP
```
192.168.1.37
```

## 🚀 Passo a Passo

### 1. Verificar Servidor

**No terminal, você deve ver:**
```
▲ Next.js 14.2.33
- Local:        http://localhost:3000
✓ Ready in X.Xs
```

**Se não estiver rodando:**
- Uma nova janela do PowerShell foi aberta com o servidor
- Aguarde 10-15 segundos para compilar

### 2. Preparar Dispositivo

**Certifique-se de que:**
- ✅ Dispositivo está na mesma rede Wi-Fi do computador
- ✅ Wi-Fi está conectada e funcionando
- ✅ Navegador está aberto (Chrome ou Safari)

### 3. Acessar no Dispositivo

**No navegador do dispositivo, digite:**
```
http://192.168.1.37:3000/pwa-preview
```

**Ou acesse a homepage primeiro:**
```
http://192.168.1.37:3000
```

### 4. O Que Você Verá

A página `/pwa-preview` mostra:
- ✅ **Status Cards**: Service Worker, Manifest, Instalável
- ✅ **Preview dos Ícones**: 8 tamanhos diferentes
- ✅ **Instruções**: Como instalar o PWA
- ✅ **Botão de Instalação**: Se disponível

---

## 📱 Instalar PWA

### Android (Chrome)

1. **Toque no menu** (3 pontos no canto superior direito)
2. **Selecione**: "Adicionar à tela inicial"
3. **Confirme o nome**: "CASMARAVILHA"
4. **Toque em**: "Adicionar"

### iOS (Safari)

1. **Toque no botão de compartilhar** (quadrado com seta)
2. **Role para baixo** e toque em "Adicionar à Tela de Início"
3. **Edite o nome** se necessário
4. **Toque em**: "Adicionar"

---

## 🔍 Verificar Instalação

Após instalar:

1. **Procure o ícone** na tela inicial do dispositivo
2. **Toque no ícone** para abrir
3. **Verifique:**
   - ✅ Abre em modo standalone (sem barra do navegador)
   - ✅ Ícone aparece corretamente
   - ✅ Navegação funciona normalmente
   - ✅ Design está correto

---

## ⚠️ Problemas Comuns

### Não carrega no dispositivo

**Soluções:**
1. ✅ Verifique se servidor está rodando
2. ✅ Verifique se estão na mesma Wi-Fi
3. ✅ Verifique firewall (pode estar bloqueando porta 3000)
4. ✅ Tente desativar temporariamente o firewall do Windows

**Teste rápido:**
- No computador, acesse: `http://localhost:3000`
- Se funcionar, o problema é de rede/firewall

### PWA não instala

**Soluções:**
1. ✅ Certifique-se de usar HTTP (localhost) ou HTTPS
2. ✅ Visite o site pelo menos 2 vezes
3. ✅ Verifique console do navegador para erros
4. ✅ Tente em outro navegador

### Ícones não aparecem

**Soluções:**
1. ✅ Verifique se arquivos existem em `public/icons/`
2. ✅ Regenerar: `node scripts/generate-pwa-icons.js`
3. ✅ Limpe cache do navegador

---

## 🎯 Checklist

- [ ] Servidor rodando e mostrando "Ready"
- [ ] Dispositivo na mesma Wi-Fi
- [ ] Acessou `http://192.168.1.37:3000/pwa-preview`
- [ ] Preview carregou no dispositivo
- [ ] Conseguiu instalar PWA
- [ ] Ícone aparece na tela inicial
- [ ] PWA abre corretamente

---

## 📚 URLs Importantes

### No Computador
- Homepage: `http://localhost:3000`
- Preview: `http://localhost:3000/pwa-preview`

### No Dispositivo
- Homepage: `http://192.168.1.37:3000`
- Preview: `http://192.168.1.37:3000/pwa-preview`

---

## ✏️ Personalizar Ícone (Opcional)

Se quiser ajustar o ícone:

1. **Edite**: `public/icons/icon-base.svg`
2. **Regenerar**: `node scripts/generate-pwa-icons.js`
3. **Verificar**: `http://localhost:3000/pwa-preview`

---

**IP do seu computador**: `192.168.1.37`
**URL para dispositivo**: `http://192.168.1.37:3000/pwa-preview`

**Status**: Aguardando servidor iniciar...

