# 📱 Passo a Passo: Testar e Personalizar PWA

## ✅ Passo 1: Verificar Servidor

### Status Atual
O servidor deve estar rodando. Verifique:

1. **No terminal**, você deve ver:
   ```
   ▲ Next.js 14.2.33
   - Local:        http://localhost:3000
   ✓ Ready in X.Xs
   ```

2. **Se não estiver rodando**, execute:
   ```bash
   npm run dev
   ```

---

## 🎨 Passo 2: Ver Preview dos Ícones

### Acessar a Página de Preview

1. **Abra seu navegador** (Chrome, Edge, Firefox)

2. **Acesse:**
   ```
   http://localhost:3000/pwa-preview
   ```

3. **O que você verá:**
   - ✅ Status do Service Worker
   - ✅ Status do Manifest
   - ✅ Preview de todos os 8 ícones (72x72 até 512x512)
   - ✅ Botão de instalação (se disponível)
   - ✅ Instruções para testar em dispositivo

### Verificar Ícones

Na página de preview, você verá:
- **8 cards** mostrando cada tamanho de ícone
- **Status visual** de cada ícone (se carregou ou não)
- **Tamanhos**: 72, 96, 128, 144, 152, 192, 384, 512 pixels

**Se algum ícone não aparecer:**
- Verifique se os arquivos existem em `public/icons/`
- Regenerar: `node scripts/generate-pwa-icons.js`

---

## 📱 Passo 3: Testar em Dispositivo Móvel

### Preparação

1. **Certifique-se de que:**
   - ✅ Servidor está rodando (`npm run dev`)
   - ✅ Computador e dispositivo estão na mesma rede Wi-Fi

### Descobrir IP do Computador

**Windows:**
```bash
ipconfig
```
Procure por "IPv4" (exemplo: `192.168.1.100`)

**Mac/Linux:**
```bash
ifconfig
# ou
ip addr
```

### Acessar no Dispositivo

1. **No dispositivo móvel** (Android ou iOS):
   - Abra o navegador (Chrome ou Safari)
   - Digite: `http://SEU_IP:3000/pwa-preview`
   - Exemplo: `http://192.168.1.100:3000/pwa-preview`

2. **A página deve carregar** mostrando o preview

### Instalar PWA

#### Android (Chrome)
1. Toque no **menu** (3 pontos no canto superior direito)
2. Selecione **"Adicionar à tela inicial"**
3. Confirme o nome: "CASMARAVILHA"
4. Toque em **"Adicionar"**

#### iOS (Safari)
1. Toque no **botão de compartilhar** (quadrado com seta)
2. Role para baixo e toque em **"Adicionar à Tela de Início"**
3. Edite o nome se necessário
4. Toque em **"Adicionar"**

### Verificar Instalação

1. **Procure o ícone** na tela inicial do dispositivo
2. **Toque no ícone** para abrir
3. **Verifique:**
   - ✅ Abre em modo standalone (sem barra do navegador)
   - ✅ Ícone aparece corretamente
   - ✅ Navegação funciona
   - ✅ Design está correto

---

## ✏️ Passo 4: Personalizar Ícone (Opcional)

### Editar o SVG

1. **Abra o arquivo:**
   ```
   public/icons/icon-base.svg
   ```

2. **Edite com:**
   - **VS Code** (recomendado)
   - **Figma** (importar SVG, editar, exportar)
   - **Adobe Illustrator**
   - **Online**: https://boxy-svg.com/

### Mudanças Comuns

#### Mudar Cores
```xml
<!-- Encontre esta seção e altere as cores -->
<linearGradient id="bgGradient">
  <stop offset="0%" style="stop-color:#8B5CF6"/> <!-- Violeta -->
  <stop offset="100%" style="stop-color:#06B6D4"/> <!-- Cyan -->
</linearGradient>
```

#### Remover Texto "CAS"
```xml
<!-- Comente ou delete esta seção -->
<!-- <text>CAS</text> -->
```

#### Mudar Tamanho do Diamante
```xml
<!-- Altere o valor "90" para mudar tamanho -->
<path d="M0,-90 L52.028,-37.972 L90,0 ..." />
```

#### Usar Logo Oficial
1. Substitua todo o conteúdo do SVG pelo seu logo
2. Ou adicione uma imagem:
   ```xml
   <image href="/seu-logo.svg" x="100" y="100" width="312" height="312"/>
   ```

### Regenerar Ícones

Após editar o SVG:

1. **Execute:**
   ```bash
   node scripts/generate-pwa-icons.js
   ```

2. **Verifique:**
   - Acesse: `http://localhost:3000/pwa-preview`
   - Veja se os ícones foram atualizados

3. **Teste novamente:**
   - Instale o PWA novamente no dispositivo
   - Verifique se o novo ícone aparece

---

## 🔍 Checklist Completo

### Preview Local
- [ ] Servidor rodando (`npm run dev`)
- [ ] Acessou `http://localhost:3000/pwa-preview`
- [ ] Viu todos os 8 ícones
- [ ] Service Worker mostra "Registrado"
- [ ] Manifest mostra "Válido"

### Teste em Dispositivo
- [ ] Descobriu IP do computador
- [ ] Acessou no dispositivo (mesma Wi-Fi)
- [ ] Preview carregou no dispositivo
- [ ] Conseguiu instalar o PWA
- [ ] Ícone aparece na tela inicial
- [ ] PWA abre em modo standalone
- [ ] Navegação funciona

### Personalização (se aplicável)
- [ ] Editou `icon-base.svg`
- [ ] Regenerou ícones
- [ ] Verificou no preview
- [ ] Testou instalação novamente
- [ ] Novo ícone aparece corretamente

---

## 🆘 Problemas e Soluções

### Preview não carrega
- ✅ Verifique se servidor está rodando
- ✅ Tente acessar `http://localhost:3000` primeiro
- ✅ Limpe cache do navegador (Ctrl+Shift+R)

### Não consegue acessar do dispositivo
- ✅ Verifique se estão na mesma Wi-Fi
- ✅ Verifique firewall (pode estar bloqueando porta 3000)
- ✅ Tente usar ngrok: `ngrok http 3000`

### PWA não instala
- ✅ Certifique-se de usar HTTPS ou localhost
- ✅ Visite o site pelo menos 2 vezes
- ✅ Verifique console do navegador para erros

### Ícones não aparecem
- ✅ Verifique se arquivos existem em `public/icons/`
- ✅ Regenerar: `node scripts/generate-pwa-icons.js`
- ✅ Verifique console para erros 404

---

## 📚 Documentação Adicional

- **Guia Completo de Testes**: `docs/PWA_TESTING_GUIDE.md`
- **Personalização Detalhada**: `docs/CUSTOMIZE_ICON.md`
- **Setup Completo**: `docs/PWA_SETUP_COMPLETE.md`
- **Quick Start**: `QUICK_START.md`

---

## 🎯 Próximos Passos

Após completar os testes:

1. ✅ **Ajustar design** se necessário
2. ✅ **Fazer deploy** em produção
3. ✅ **Monitorar instalações** (Google Analytics)
4. ✅ **Coletar feedback** dos usuários

---

**Status**: Pronto para testar!
**Última atualização**: Janeiro 2024

