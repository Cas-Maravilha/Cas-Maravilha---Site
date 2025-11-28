# 📊 Variáveis de Ambiente - Analytics

## 🔑 Variáveis Necessárias

Para habilitar o sistema de analytics, adicione as seguintes variáveis no arquivo `.env.local`:

### Google Analytics

```env
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

**Como obter:**
1. Acesse [Google Analytics](https://analytics.google.com/)
2. Crie uma propriedade (ou use uma existente)
3. Vá em **Admin** > **Data Streams** > Selecione seu stream
4. Copie o **Measurement ID** (formato: `G-XXXXXXXXXX`)

### Facebook Pixel

```env
NEXT_PUBLIC_FB_PIXEL_ID=1234567890123456
```

**Como obter:**
1. Acesse [Facebook Business Manager](https://business.facebook.com/)
2. Vá em **Events Manager** > **Data Sources** > **Pixels**
3. Crie um novo Pixel ou selecione um existente
4. Copie o **Pixel ID** (número)

## 📝 Exemplo Completo

```env
# Google Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-ABC123XYZ

# Facebook Pixel
NEXT_PUBLIC_FB_PIXEL_ID=1234567890123456
```

## ✅ Verificação

Após adicionar as variáveis:

1. **Reinicie o servidor:**
   ```bash
   npm run dev
   ```

2. **Verifique no console do navegador:**
   - Abra o DevTools (F12)
   - Vá na aba **Console**
   - Em desenvolvimento, você verá logs: `📊 Analytics Event: ...`

3. **Verifique se os scripts foram carregados:**
   ```javascript
   // No console do navegador:
   console.log(window.gtag) // Deve retornar uma função
   console.log(window.fbq)  // Deve retornar uma função
   ```

4. **Teste um evento:**
   ```javascript
   // No console do navegador:
   window.gtag('event', 'test_event', { test: true })
   ```

## 🔍 Verificar no Google Analytics

1. Acesse [Google Analytics](https://analytics.google.com/)
2. Vá em **Reports** > **Realtime**
3. Veja eventos em tempo real

## 🔍 Verificar no Facebook Pixel

1. Acesse [Facebook Events Manager](https://business.facebook.com/events_manager)
2. Selecione seu Pixel
3. Vá em **Test Events**
4. Veja eventos em tempo real

## ⚠️ Importante

- ✅ Use `NEXT_PUBLIC_` apenas para IDs públicos (não sensíveis)
- ✅ Essas variáveis são expostas no frontend (por isso o prefixo `NEXT_PUBLIC_`)
- ✅ Os scripts são carregados apenas se as variáveis estiverem configuradas
- ✅ Em desenvolvimento, eventos são logados no console
- ✅ Em produção, eventos são enviados para os serviços configurados

## 📚 Mais Informações

- Veja `docs/CUSTOM_ANALYTICS.md` para guia completo de uso
- Veja `CONFIGURAR_ENV.md` para todas as variáveis de ambiente

