# 🚀 Teste Rápido PWA - Localhost

## Método Mais Rápido (2 minutos)

### 1. Iniciar Servidor

```bash
npm run dev
```

### 2. Acessar no Dispositivo

#### Descobrir IP do Computador

**Windows:**
```bash
ipconfig
```
Procure por "IPv4" (ex: 192.168.1.100)

**Mac/Linux:**
```bash
ifconfig
# ou
ip addr
```

#### No Dispositivo Móvel

1. Conecte o dispositivo na **mesma rede Wi-Fi** do computador
2. Abra o navegador (Chrome/Safari)
3. Digite: `http://SEU_IP:3000`
   - Exemplo: `http://192.168.1.100:3000`

### 3. Instalar PWA

**Android (Chrome):**
- Menu (3 pontos) → "Adicionar à tela inicial"

**iOS (Safari):**
- Compartilhar → "Adicionar à Tela de Início"

---

## 🔧 Troubleshooting

### Não consegue acessar

1. **Verifique firewall**: Pode estar bloqueando porta 3000
2. **Verifique rede**: Dispositivo e PC na mesma Wi-Fi
3. **Tente IP alternativo**: Use `127.0.0.1` ou outro IP mostrado

### PWA não instala

- Certifique-se de usar **HTTPS** ou **localhost**
- Para IP local, pode precisar de HTTPS (use ngrok)

---

## 🌐 Alternativa: ngrok (Recomendado para Testes Externos)

```bash
# Instalar ngrok
npm install -g ngrok

# Criar túnel
ngrok http 3000

# Usar a URL fornecida (ex: https://abc123.ngrok.io)
```

Agora você pode acessar de qualquer lugar, mesmo fora da sua rede!

