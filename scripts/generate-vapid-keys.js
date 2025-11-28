/**
 * Script para gerar VAPID keys para Push Notifications
 * 
 * Uso:
 *   node scripts/generate-vapid-keys.js
 * 
 * Ou com npm:
 *   npm run generate-vapid-keys
 * 
 * Requer web-push instalado: npm install web-push
 */

let webpush
try {
  webpush = require('web-push')
} catch (error) {
  console.error('\n❌ Erro: web-push não está instalado\n')
  console.log('📦 Instale com: npm install web-push\n')
  process.exit(1)
}

// Gerar keys usando web-push
const vapidKeys = webpush.generateVAPIDKeys()

const publicKeyBase64Url = vapidKeys.publicKey
const privateKey = vapidKeys.privateKey

console.log('\n🔑 VAPID Keys Geradas:\n')
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
console.log('\n📋 Adicione estas variáveis ao seu arquivo .env.local:\n')
console.log(`NEXT_PUBLIC_VAPID_PUBLIC_KEY=${publicKeyBase64Url}`)
console.log(`VAPID_PRIVATE_KEY=${privateKey}`)
console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
console.log('\n⚠️  IMPORTANTE:')
console.log('   - NEXT_PUBLIC_VAPID_PUBLIC_KEY pode ser exposta (é pública)')
console.log('   - VAPID_PRIVATE_KEY deve ser mantida SECRETA (nunca commitar no Git)')
console.log('   - Adicione VAPID_PRIVATE_KEY ao .gitignore se necessário')
console.log('\n✅ Próximos passos:')
console.log('   1. Copie as variáveis acima para .env.local')
console.log('   2. Reinicie o servidor Next.js')
console.log('   3. Use registerPushNotifications() no cliente\n')

// Salvar em arquivo .env.example (opcional)
const fs = require('fs')
const path = require('path')

const envExamplePath = path.join(process.cwd(), '.env.example')
let envExample = ''

if (fs.existsSync(envExamplePath)) {
  envExample = fs.readFileSync(envExamplePath, 'utf8')
}

// Adicionar apenas se não existir
if (!envExample.includes('VAPID_PUBLIC_KEY')) {
  envExample += `\n# Push Notifications VAPID Keys\n`
  envExample += `NEXT_PUBLIC_VAPID_PUBLIC_KEY=your_public_key_here\n`
  envExample += `VAPID_PRIVATE_KEY=your_private_key_here\n`
  
  fs.writeFileSync(envExamplePath, envExample)
  console.log('📝 .env.example atualizado com placeholders\n')
}

