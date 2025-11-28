# 🔑 Como Obter os IDs do Google Analytics e Facebook Pixel

## 📊 Google Analytics - Measurement ID

### Passo a Passo:

1. **Acesse o Google Analytics**
   - Vá para: https://analytics.google.com/
   - Faça login com sua conta Google

2. **Crie uma Propriedade (se ainda não tiver)**
   - Clique em **Admin** (ícone de engrenagem no canto inferior esquerdo)
   - Na coluna **Propriedade**, clique em **Criar Propriedade**
   - Preencha as informações:
     - Nome da propriedade: `CASMARAVILHA Website`
     - Fuso horário: `(GMT+01:00) Luanda`
     - Moeda: `AOA - Kwanza angolano`
   - Clique em **Próximo** e complete o processo

3. **Obter o Measurement ID**
   - No **Admin**, vá em **Data Streams** (Fluxos de dados)
   - Clique no stream do seu site (ou crie um novo)
   - Você verá o **Measurement ID** no formato: `G-XXXXXXXXXX`
   - **Copie este ID**

4. **Adicionar no .env.local**
   ```env
   NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
   ```
   (Substitua `G-XXXXXXXXXX` pelo ID que você copiou)

---

## 📘 Facebook Pixel - Pixel ID

### Passo a Passo:

1. **Acesse o Facebook Business Manager**
   - Vá para: https://business.facebook.com/
   - Faça login com sua conta do Facebook

2. **Acesse o Events Manager**
   - No menu lateral, clique em **Events Manager**
   - Ou acesse diretamente: https://business.facebook.com/events_manager

3. **Criar um Pixel (se ainda não tiver)**
   - Clique em **Connect Data Sources** (Conectar Fontes de Dados)
   - Selecione **Web**
   - Escolha **Facebook Pixel**
   - Clique em **Conectar**
   - Dê um nome ao Pixel: `CASMARAVILHA Pixel`
   - Insira a URL do seu site: `https://casmaravilha.com`
   - Clique em **Continuar**

4. **Obter o Pixel ID**
   - No **Events Manager**, você verá seu Pixel listado
   - O **Pixel ID** é um número (ex: `1234567890123456`)
   - Clique no Pixel para ver os detalhes
   - O ID aparece no topo da página
   - **Copie este número**

5. **Adicionar no .env.local**
   ```env
   NEXT_PUBLIC_FB_PIXEL_ID=1234567890123456
   ```
   (Substitua `1234567890123456` pelo ID que você copiou)

---

## ✅ Verificação Rápida

Após adicionar os IDs no `.env.local`:

1. **Reinicie o servidor:**
   ```bash
   npm run dev
   ```

2. **Abra o site no navegador:**
   - Acesse: http://localhost:3000

3. **Verifique no Console do Navegador (F12):**
   ```javascript
   // Deve retornar uma função (não undefined)
   console.log(window.gtag)  // Google Analytics
   console.log(window.fbq)   // Facebook Pixel
   ```

4. **Teste um evento:**
   ```javascript
   // No console do navegador:
   window.gtag('event', 'test', { test: true })
   ```

---

## 🎯 Exemplo de .env.local Completo

```env
# ... outras variáveis ...

# ============================================
# ANALYTICS - GOOGLE ANALYTICS E FACEBOOK PIXEL
# ============================================
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-ABC123XYZ456
NEXT_PUBLIC_FB_PIXEL_ID=9876543210987654
```

---

## ⚠️ Importante

- ✅ Os IDs são **públicos** e podem ser vistos no código do site
- ✅ Não são informações sensíveis (por isso usamos `NEXT_PUBLIC_`)
- ✅ Cada site/projeto tem seus próprios IDs únicos
- ✅ Você pode ter múltiplos Pixels/Properties para diferentes sites

---

## 🆘 Precisa de Ajuda?

Se tiver dificuldade para obter os IDs:

1. **Google Analytics:**
   - Documentação: https://support.google.com/analytics/answer/9304153
   - Suporte: https://support.google.com/analytics

2. **Facebook Pixel:**
   - Documentação: https://www.facebook.com/business/help/952192354843755
   - Suporte: https://www.facebook.com/business/help

---

## 📝 Nota

Se você ainda não tem contas criadas, pode deixar os valores placeholder por enquanto. O sistema funcionará normalmente, apenas não enviará eventos para os serviços de analytics até que os IDs sejam configurados.

