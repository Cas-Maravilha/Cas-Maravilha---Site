/**
 * Utilitário para testar em dispositivos móveis
 * 
 * Uso:
 *   node scripts/test-mobile.js
 * 
 * Este script ajuda a configurar o servidor para acesso via rede local
 */

const os = require('os')
const { execSync } = require('child_process')

function getLocalIP() {
  const interfaces = os.networkInterfaces()
  
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      // Ignorar endereços internos e não IPv4
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address
      }
    }
  }
  
  return 'localhost'
}

function getPort() {
  return process.env.PORT || 3000
}

const localIP = getLocalIP()
const port = getPort()

console.log('\n📱 Configuração para Teste em Dispositivos Móveis\n')
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
console.log('\n🌐 Seu IP Local:', localIP)
console.log('🔌 Porta:', port)
console.log('\n📲 URL para acessar no dispositivo móvel:')
console.log(`   http://${localIP}:${port}`)
console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
console.log('\n📋 Passos para testar:\n')
console.log('1. Certifique-se de que o servidor está rodando:')
console.log('   npm run dev\n')
console.log('2. Se necessário, inicie o servidor escutando em todas as interfaces:')
console.log('   npm run dev -- -H 0.0.0.0\n')
console.log('3. No dispositivo móvel, abra o navegador e acesse:')
console.log(`   http://${localIP}:${port}\n`)
console.log('4. Para testar offline:')
console.log('   - Acesse algumas páginas primeiro')
console.log('   - Ative modo avião ou desative Wi-Fi')
console.log('   - Tente navegar para novas páginas\n')
console.log('5. Para testar formulários offline:')
console.log('   - Vá para /contato')
console.log('   - Preencha o formulário')
console.log('   - Desative conexão')
console.log('   - Envie o formulário')
console.log('   - Reative conexão e aguarde sincronização\n')
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
console.log('\n⚠️  Troubleshooting:\n')
console.log('• Se não conseguir acessar pelo IP:')
console.log('  - Verifique firewall do Windows/Mac')
console.log('  - Certifique-se de que servidor está em 0.0.0.0')
console.log('  - Tente desativar temporariamente antivírus\n')
console.log('• Para debug avançado:')
console.log('  - Android: Chrome Remote Debugging (chrome://inspect)')
console.log('  - iOS: Safari Web Inspector (Mac + iPhone via USB)\n')
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n')

// Tentar abrir QR code (se qrcode-terminal estiver instalado)
try {
  const qrcode = require('qrcode-terminal')
  const url = `http://${localIP}:${port}`
  console.log('📱 QR Code para acesso rápido:\n')
  qrcode.generate(url, { small: true })
  console.log(`\nURL: ${url}\n`)
} catch (error) {
  // qrcode-terminal não instalado, ignorar
}

