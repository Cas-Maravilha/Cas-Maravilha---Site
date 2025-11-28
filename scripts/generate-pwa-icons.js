/**
 * Script para gerar ícones PWA a partir de um SVG base
 * 
 * Requisitos:
 * - Node.js instalado
 * - sharp: npm install sharp
 * 
 * Uso:
 * node scripts/generate-pwa-icons.js
 */

const fs = require('fs')
const path = require('path')

// Tamanhos necessários para PWA
const sizes = [72, 96, 128, 144, 152, 192, 384, 512]

async function generateIcons() {
  try {
    // Verificar se sharp está instalado
    let sharp
    try {
      sharp = require('sharp')
    } catch (error) {
      console.error('❌ Erro: sharp não está instalado.')
      console.log('\n📦 Instale com: npm install sharp')
      console.log('   Ou use uma das opções online mencionadas em scripts/generate-icons.md\n')
      process.exit(1)
    }

    const svgPath = path.join(__dirname, '../public/icons/icon-base.svg')
    const outputDir = path.join(__dirname, '../public/icons')

    // Verificar se SVG existe
    if (!fs.existsSync(svgPath)) {
      console.error(`❌ SVG base não encontrado em: ${svgPath}`)
      process.exit(1)
    }

    // Criar diretório se não existir
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true })
    }

    console.log('🎨 Gerando ícones PWA...\n')

    // Ler SVG
    const svgBuffer = fs.readFileSync(svgPath)

    // Gerar cada tamanho
    for (const size of sizes) {
      const outputPath = path.join(outputDir, `icon-${size}x${size}.png`)
      
      await sharp(svgBuffer)
        .resize(size, size, {
          fit: 'contain',
          background: { r: 139, g: 92, b: 246, alpha: 1 } // Cor de fallback
        })
        .png()
        .toFile(outputPath)

      console.log(`✅ Gerado: icon-${size}x${size}.png`)
    }

    // Gerar favicon também
    const faviconPath = path.join(__dirname, '../public/favicon.ico')
    await sharp(svgBuffer)
      .resize(32, 32)
      .png()
      .toFile(path.join(__dirname, '../public/favicon-32x32.png'))

    console.log('\n✅ Todos os ícones foram gerados com sucesso!')
    console.log(`📁 Localização: ${outputDir}\n`)

  } catch (error) {
    console.error('❌ Erro ao gerar ícones:', error.message)
    console.log('\n💡 Alternativa: Use uma ferramenta online:')
    console.log('   - https://www.pwabuilder.com/imageGenerator')
    console.log('   - https://realfavicongenerator.net/\n')
    process.exit(1)
  }
}

// Executar
generateIcons()

