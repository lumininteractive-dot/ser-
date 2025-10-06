// ===== OTIMIZADOR DE IMAGENS =====
// Use: node optimize-images.js

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

console.log('🚀 Iniciando otimização de imagens...');

// Configurações de otimização
const sizes = [
  { name: 'mobile', width: 768, height: 576, quality: 85 },
  { name: 'tablet', width: 1024, height: 768, quality: 90 },
  { name: 'desktop', width: 1920, height: 1080, quality: 95 }
];

// Função principal
async function optimizeImages() {
  try {
    // Verifica se sharp está instalado
    await checkSharpInstalled();
    
    // Otimiza imagem hero
    await optimizeHeroImage();
    
    // Otimiza imagens do portfolio (se existirem)
    await optimizePortfolioImages();
    
    console.log('✅ Todas as imagens foram otimizadas com sucesso!');
    
  } catch (error) {
    console.error('❌ Erro:', error.message);
    console.log('💡 Dica: Execute: npm install sharp');
  }
}

// Verifica se sharp está instalado
async function checkSharpInstalled() {
  try {
    require.resolve('sharp');
  } catch (error) {
    throw new Error('Sharp não está instalado. Execute: npm install sharp');
  }
}

// Otimiza imagem hero principal
async function optimizeHeroImage() {
  console.log('📸 Otimizando imagem hero...');
  
  const input = 'imagens/imagehome.webp';
  const outputDir = 'imagens/optimized';
  
  // Cria pasta se não existir
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  for (const size of sizes) {
    const output = `${outputDir}/imagehome-${size.name}.webp`;
    
    await sharp(input)
      .resize(size.width, size.height, { 
        fit: 'cover',
        position: 'center'
      })
      .webp({ quality: size.quality })
      .toFile(output);
    
    console.log(`✅ ${output} criado (${size.width}x${size.height}px)`);
  }
}

// Otimiza imagens do portfolio
async function optimizePortfolioImages() {
  console.log('🎨 Otimizando imagens do portfolio...');
  
  const portfolioDir = 'imagens/modelos';
  const outputDir = 'imagens/modelos/optimized';
  
  if (!fs.existsSync(portfolioDir)) {
    console.log('⚠️  Pasta de modelos não encontrada, pulando...');
    return;
  }
  
  // Cria pasta de saída
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  // Lê arquivos da pasta
  const files = fs.readdirSync(portfolioDir)
    .filter(file => /\.(webp|jpg|jpeg|png)$/i.test(file));
  
  for (const file of files) {
    const input = path.join(portfolioDir, file);
    const name = path.parse(file).name;
    
    // Cria versões para cada tamanho
    for (const size of sizes) {
      const output = path.join(outputDir, `${name}-${size.name}.webp`);
      
      await sharp(input)
        .resize(size.width, size.height, { 
          fit: 'inside',
          withoutEnlargement: true
        })
        .webp({ quality: size.quality })
        .toFile(output);
      
      console.log(`✅ ${output} criado`);
    }
  }
}

// Executa o script
if (require.main === module) {
  optimizeImages();
}

// Exporta para uso em outros scripts
module.exports = { optimizeImages };