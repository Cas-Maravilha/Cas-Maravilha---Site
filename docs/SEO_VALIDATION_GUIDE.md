# 🔍 Guia de SEO e Validação de Dados Estruturados

Este guia explica como validar e testar as otimizações de SEO implementadas no site CASMARAVILHA.

## 📋 Índice

1. [Otimizações Implementadas](#otimizações-implementadas)
2. [Ferramentas de Validação](#ferramentas-de-validação)
3. [Passo a Passo de Validação](#passo-a-passo-de-validação)
4. [Troubleshooting](#troubleshooting)
5. [Checklist Completo](#checklist-completo)

---

## ✅ Otimizações Implementadas

### 1. Metadata Dinâmica

**Localização**: `app/layout.tsx`

- ✅ `metadataBase`: URL base configurada
- ✅ `title`: Template dinâmico com fallback
- ✅ `description`: Descrição otimizada para SEO
- ✅ `keywords`: Array de palavras-chave relevantes
- ✅ `authors`: Informações do autor
- ✅ `openGraph`: Tags completas para redes sociais
- ✅ `twitter`: Cards otimizados para Twitter
- ✅ `robots`: Configuração para indexação
- ✅ `alternates.canonical`: URL canônica

### 2. Schema.org Structured Data (JSON-LD)

**Localização**: `app/layout.tsx` (dentro do `<head>`)

- ✅ Tipo: `Organization`
- ✅ Informações da empresa
- ✅ Endereço (Angola, Luanda)
- ✅ Redes sociais
- ✅ Área de atuação
- ✅ Ponto de contato

### 3. Acessibilidade

- ✅ Idioma: `pt-AO` (Angola)
- ✅ Skip links para navegação por teclado
- ✅ ARIA labels e roles
- ✅ Estrutura semântica HTML

---

## 🧪 Ferramentas de Validação

### 1. Google Rich Results Test

**URL**: https://search.google.com/test/rich-results

**O que faz**:
- Testa se os dados estruturados são detectados corretamente
- Mostra como o site aparecerá nos resultados de busca
- Identifica erros e avisos nos dados estruturados
- Valida Schema.org JSON-LD

**Como usar**:
1. Acesse a ferramenta
2. Cole a URL do site (ou código HTML)
3. Clique em "Testar URL"
4. Revise os resultados e erros

**O que verificar**:
- ✅ Dados estruturados detectados sem erros
- ✅ Rich snippets aparecem corretamente
- ✅ Informações da organização exibidas

### 2. Schema.org Validator

**URL**: https://validator.schema.org/

**O que faz**:
- Valida a sintaxe do JSON-LD
- Verifica se está de acordo com Schema.org
- Mostra erros de estrutura e propriedades

**Como usar**:
1. Acesse o validador
2. Cole o código JSON-LD ou URL
3. Clique em "Run Test"
4. Revise os resultados

**O que verificar**:
- ✅ Sem erros de sintaxe
- ✅ Propriedades válidas
- ✅ Tipos corretos

### 3. Google Search Console

**URL**: https://search.google.com/search-console

**O que faz**:
- Monitora o desempenho nos resultados de busca
- Verifica dados estruturados após indexação
- Mostra erros e avisos
- Acompanha rich snippets

**Como usar**:
1. Adicione a propriedade (site)
2. Verifique a propriedade (HTML tag ou arquivo)
3. Aguarde a indexação (pode levar alguns dias)
4. Acesse "Melhorias" > "Dados estruturados"

**O que verificar**:
- ✅ Dados estruturados detectados
- ✅ Sem erros críticos
- ✅ Rich snippets ativos

---

## 📝 Passo a Passo de Validação

### Passo 1: Validar Localmente (Desenvolvimento)

1. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

2. **Acesse o site**: `http://localhost:3000`

3. **Visualize o código-fonte**:
   - Pressione `Ctrl+U` (ou `Cmd+U` no Mac)
   - Procure por `<script type="application/ld+json">`
   - Verifique se o JSON-LD está presente

4. **Teste com ferramentas locais**:
   - Use o Schema.org Validator com o código HTML
   - Verifique se não há erros de sintaxe

### Passo 2: Validar em Produção

1. **Faça o deploy do site**

2. **Aguarde alguns minutos** para o site estar acessível

3. **Use o Google Rich Results Test**:
   - Cole a URL de produção
   - Verifique se os dados estruturados são detectados
   - Corrija quaisquer erros encontrados

4. **Use o Schema.org Validator**:
   - Valide o JSON-LD novamente
   - Confirme que está correto

### Passo 3: Configurar Google Search Console

1. **Acesse**: https://search.google.com/search-console

2. **Adicione a propriedade**:
   - Escolha "Prefixo do URL"
   - Digite: `https://casmaravilha.com`
   - Siga as instruções de verificação

3. **Aguarde a indexação** (pode levar 1-7 dias)

4. **Monitore os dados estruturados**:
   - Acesse "Melhorias" > "Dados estruturados"
   - Verifique se há erros ou avisos
   - Corrija conforme necessário

### Passo 4: Validar Imagens e Assets

Certifique-se de que as seguintes imagens existem e estão acessíveis:

- ✅ `/og-image.jpg` (1200x630px) - Open Graph
- ✅ `/twitter-image.jpg` (1200x630px) - Twitter Card
- ✅ `/logo.png` - Logo da empresa (para Schema.org)

**Como verificar**:
```bash
# Acesse diretamente:
https://casmaravilha.com/og-image.jpg
https://casmaravilha.com/twitter-image.jpg
https://casmaravilha.com/logo.png
```

---

## 🔧 Troubleshooting

### Problema: Dados estruturados não são detectados

**Possíveis causas**:
1. JSON-LD com erro de sintaxe
2. Site ainda não indexado
3. URL não acessível publicamente

**Soluções**:
- Verifique a sintaxe do JSON no `app/layout.tsx`
- Use o Schema.org Validator para identificar erros
- Aguarde alguns dias após o deploy para indexação

### Problema: Rich snippets não aparecem

**Possíveis causas**:
1. Dados estruturados incompletos
2. Site ainda não indexado pelo Google
3. Conteúdo não atende aos critérios do Google

**Soluções**:
- Complete todas as propriedades obrigatórias
- Aguarde a indexação (pode levar semanas)
- Verifique se o conteúdo é relevante e único

### Problema: Erros no Google Search Console

**Possíveis causas**:
1. Propriedades inválidas no Schema.org
2. Valores incorretos (ex: URL quebrada)
3. Tipos de dados incorretos

**Soluções**:
- Revise os erros específicos no Search Console
- Corrija as propriedades indicadas
- Revalide após correções

---

## ✅ Checklist Completo

### Antes do Deploy

- [ ] Metadata configurada corretamente em `app/layout.tsx`
- [ ] JSON-LD Schema.org implementado
- [ ] Imagem OG criada (`/og-image.jpg` - 1200x630px)
- [ ] Imagem Twitter criada (`/twitter-image.jpg` - 1200x630px)
- [ ] Logo criado (`/logo.png`)
- [ ] Idioma configurado (`pt-AO`)
- [ ] URLs canônicas configuradas
- [ ] Testado localmente com Schema.org Validator

### Após o Deploy

- [ ] Site acessível publicamente
- [ ] Testado com Google Rich Results Test
- [ ] Validado com Schema.org Validator
- [ ] Imagens acessíveis (OG, Twitter, Logo)
- [ ] Google Search Console configurado
- [ ] Propriedade verificada no Search Console
- [ ] Aguardando indexação (1-7 dias)

### Após Indexação

- [ ] Dados estruturados aparecem no Search Console
- [ ] Sem erros críticos no Search Console
- [ ] Rich snippets funcionando (se aplicável)
- [ ] Monitoramento contínuo configurado

---

## 📚 Recursos Adicionais

- [Schema.org Documentation](https://schema.org/)
- [Google Search Central](https://developers.google.com/search)
- [Rich Results Test](https://search.google.com/test/rich-results)
- [Schema.org Validator](https://validator.schema.org/)
- [Google Search Console](https://search.google.com/search-console)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

## 🎯 Próximos Passos

1. **Criar sitemap.xml**: Facilita a indexação
2. **Criar robots.txt**: Controla o acesso dos crawlers
3. **Adicionar mais tipos de Schema**: 
   - `Service` para serviços
   - `WebSite` para o site
   - `BreadcrumbList` para navegação
4. **Monitorar performance**: Acompanhar métricas no Search Console
5. **Otimizar conteúdo**: Criar conteúdo relevante e otimizado

---

**Última atualização**: Implementação inicial de SEO e dados estruturados

