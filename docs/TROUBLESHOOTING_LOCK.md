# 🔧 Solução de Problemas: Erro de Lock do Next.js

## Problema

Erro: `Unable to acquire lock at .next/dev/lock, is another instance of next dev running?`

## Causa

Este erro ocorre quando:
- Múltiplas instâncias do servidor Next.js estão rodando simultaneamente
- Um processo anterior não foi encerrado corretamente
- Há processos Node.js em background que não foram detectados

## Soluções

### Solução Rápida (Recomendada)

Use o script de limpeza automática:

```bash
npm run dev:kill
```

Depois, inicie o servidor normalmente:

```bash
npm run dev
```

### Solução Manual

1. **Parar todos os processos Node.js:**

```powershell
Get-Process -Name node | Stop-Process -Force
```

2. **Remover o cache:**

```powershell
Remove-Item -Path ".next" -Recurse -Force
```

3. **Iniciar o servidor:**

```bash
npm run dev
```

### Solução Segura (Com Confirmação)

Use o script seguro que verifica processos antes de iniciar:

```bash
npm run dev:safe
```

Este script:
- Verifica se há processos Node.js rodando
- Pergunta se deseja parar os processos existentes
- Remove locks automaticamente
- Inicia o servidor de forma segura

### Verificar Processos Ativos

Para ver quais processos Node.js estão rodando:

```powershell
Get-Process -Name node | Select-Object Id, ProcessName, StartTime
```

Para ver processos usando portas específicas:

```powershell
netstat -ano | findstr ":3000"
netstat -ano | findstr ":3001"
```

### Prevenção

1. **Sempre pare o servidor antes de iniciar um novo:**
   - Use `Ctrl+C` no terminal onde o servidor está rodando
   - Aguarde alguns segundos antes de iniciar novamente

2. **Use apenas uma instância do servidor:**
   - Não execute `npm run dev` em múltiplos terminais simultaneamente
   - Feche todas as abas/terminais do VS Code que possam estar rodando o servidor

3. **Use o script seguro:**
   ```bash
   npm run dev:safe
   ```

## Scripts Disponíveis

- `npm run dev` - Inicia o servidor normalmente
- `npm run dev:safe` - Inicia com verificação de processos
- `npm run dev:kill` - Para todos os processos Node.js e limpa cache
- `npm run dev:clean` - Limpeza completa e inicia servidor

## Se o Problema Persistir

1. Feche **TODAS** as instâncias do VS Code
2. Feche **TODOS** os terminais abertos
3. Execute o script de limpeza:
   ```bash
   npm run dev:kill
   ```
4. Aguarde 5 segundos
5. Inicie o servidor:
   ```bash
   npm run dev
   ```

## Notas

- O Next.js pode usar portas alternativas (3001, 3002, etc.) se a porta 3000 estiver em uso
- O lock é criado durante a inicialização do servidor
- Múltiplas instâncias podem causar conflitos de compilação

