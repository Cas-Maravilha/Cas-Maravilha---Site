# 🔄 Instruções para Reiniciar o Servidor e Verificar

## ✅ Alterações Realizadas

1. ✅ **Nome atualizado**: "Claudio dos Santos"
2. ✅ **Cargo atualizado**: "CEO & Fundador"  
3. ✅ **Anos de experiência**: "5 anos" (atualizado de 15+)
4. ✅ **Código da imagem**: Configurado para exibir `/images/team/claudio-dos-santos.jpg`

## 📋 Como Reiniciar o Servidor

### Se o servidor estiver rodando:

1. **No terminal onde o servidor está rodando:**
   - Pressione `Ctrl + C` para parar o servidor

2. **Inicie novamente:**
   ```bash
   npm run dev
   ```

### Se o servidor não estiver rodando:

1. **Inicie o servidor:**
   ```bash
   npm run dev
   ```

2. **Aguarde a mensagem:**
   ```
   ✓ Ready in X seconds
   ○ Local: http://localhost:3000
   ```

## 🌐 Como Acessar a Página "Sobre"

1. **Abra o navegador**
2. **Acesse:**
   - Local: `http://localhost:3000/sobre`
   - Ou: `http://192.168.1.37:3000/sobre` (se estiver usando o IP)

## 📸 Verificar a Imagem

### Se a imagem foi adicionada:
- ✅ A foto do Claudio dos Santos aparecerá automaticamente
- ✅ Formato circular com borda azul
- ✅ Tamanho: 128x128 pixels

### Se a imagem NÃO foi adicionada ainda:
- ⚠️ Aparecerá um emoji 👨‍💼 como fallback
- 📝 Adicione a imagem em: `public/images/team/claudio-dos-santos.jpg`

## 🔍 Verificar se a Imagem Existe

Para verificar se a imagem está na pasta correta:

**Windows PowerShell:**
```powershell
Test-Path "public\images\team\claudio-dos-santos.jpg"
```

**Se retornar `True`**: A imagem existe ✅
**Se retornar `False`**: A imagem precisa ser adicionada ⚠️

## 🛠️ Solução de Problemas

### Imagem não aparece:
1. Verifique se o arquivo existe: `public/images/team/claudio-dos-santos.jpg`
2. Verifique o nome do arquivo (deve ser exatamente `claudio-dos-santos.jpg`)
3. Limpe o cache do navegador: `Ctrl + F5`
4. Reinicie o servidor completamente

### Erro no console:
- Abra o DevTools (F12)
- Verifique a aba "Console" para erros
- Verifique a aba "Network" para ver se a imagem está sendo carregada

## 📝 Checklist Final

- [ ] Servidor reiniciado
- [ ] Página "Sobre" acessada
- [ ] Nome "Claudio dos Santos" aparece
- [ ] Cargo "CEO & Fundador" aparece
- [ ] Bio mostra "5 anos de experiência"
- [ ] Imagem aparece (ou emoji se ainda não foi adicionada)

