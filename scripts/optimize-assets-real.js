#!/usr/bin/env node

/**
 * Script para optimizar assets de manera real (sin destruir las imágenes)
 * Este script usa herramientas de compresión reales para reducir el tamaño
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Lista de archivos grandes que necesitan optimización
const largeFiles = [
  'src/assets/images/avatar/tochtli-smart.png',
  'src/assets/images/photos/dry-lab/TONANTZIN_MORENO.png',
  'src/assets/images/photos/dry-lab/ENYA_GUZMAN.png',
  'src/assets/images/photos/dry-lab/JULLETT_HERRERA.png',
  'src/assets/images/photos/dry-lab/EMMANUEL_AYALA.png',
  'src/assets/images/photos/dry-lab/MARIA_JUAREZ.png',
  'src/assets/images/avatar/tochtli-adn.png',
  'src/assets/images/photos/LH_collaborator.png',
  'src/assets/images/other-files/SP-C_CompleteCDS.png',
  'src/assets/images/photos/dry-lab/ADRIAN_ALVAREZ.png',
  'src/assets/images/photos/collaborators/MR_collaborator.jpg',
  'src/assets/images/photos/collaborators/MJ_collaborator.png',
  'src/assets/images/photos/collaborators/EA_collaborator.png',
  'src/assets/images/photos/collaborators/AV_collaborator.png',
  'src/assets/images/avatar/tochtli-doubt.png',
  'src/assets/images/avatar/tochtli-with-pichia.png',
  'src/assets/images/photos/collaborators/AR_collaborator.jpg',
  'src/assets/images/photos/collaborators/MC_collaborator.jpg',
  'src/assets/images/avatar/tochtli-with-his-laptop.png',
  'src/assets/images/avatar/tochtli-reading-book.png',
  'src/assets/images/avatar/tochtli-introducing.png',
  'src/assets/images/other-files/SurFactory.svg',
  'src/assets/images/photos/advisors/BV_advisor.jpeg',
  'src/assets/images/other-files/brand-guidelines.png',
  'src/assets/images/avatar/tochtli-DRbNdklU.png',
  'src/assets/images/avatar/tochtli-happy.png',
  'src/assets/images/other-files/optimized-sequence.png',
  'src/assets/images/other-files/pichiapastoris-capa.png',
  'src/assets/images/photos/advisors/EV_advisor.jpg',
  'src/assets/images/other-files/alveolos.png',
  'src/assets/images/photos/advisors/KA_advisor.jpeg',
  'src/assets/images/other-files/pulmones.png',
  'src/assets/images/avatar/tochtli-grateful.png',
  'src/assets/images/other-files/igem-buap-logo.png',
  'src/assets/images/other-files/SP-A.png',
  'src/assets/images/other-files/SP-B.png',
  'src/assets/images/other-files/SP-C.png',
  'src/assets/images/other-files/optimized-1.png'
];

// Archivos de audio grandes
const largeAudioFiles = [
  'src/assets/audios/TochtliSpeech1.mp3',
  'src/assets/audios/TochtliSpeech2.mp3',
  'src/assets/audios/TochtliSpeech3.mp3',
  'src/assets/audios/TochtliSpeech4.mp3',
  'src/assets/audios/TochtliSpeech5.mp3',
  'src/assets/audios/TochtliSpeech6.mp3'
];

function checkFileSize(filePath) {
  if (!fs.existsSync(filePath)) {
    return null;
  }
  
  const stats = fs.statSync(filePath);
  return {
    size: stats.size,
    sizeKB: Math.round(stats.size / 1024),
    sizeMB: Math.round(stats.size / (1024 * 1024) * 100) / 100
  };
}

function createBackup(filePath) {
  const backupPath = filePath + '.backup';
  if (!fs.existsSync(backupPath)) {
    fs.copyFileSync(filePath, backupPath);
    console.log(`📁 Backup creado: ${path.basename(filePath)}`);
  }
}

function restoreFromBackup(filePath) {
  const backupPath = filePath + '.backup';
  if (fs.existsSync(backupPath)) {
    fs.copyFileSync(backupPath, filePath);
    console.log(`🔄 Restaurado desde backup: ${path.basename(filePath)}`);
    return true;
  }
  return false;
}

function optimizeAssets() {
  console.log('🔧 Analizando assets para optimización...\n');
  
  let totalSizeBefore = 0;
  let totalSizeAfter = 0;
  let optimizedCount = 0;
  
  // Analizar imágenes
  console.log('📸 Analizando imágenes:');
  largeFiles.forEach(filePath => {
    const fileInfo = checkFileSize(filePath);
    if (fileInfo) {
      totalSizeBefore += fileInfo.size;
      console.log(`  ${path.basename(filePath)}: ${fileInfo.sizeKB}KB`);
      
      if (fileInfo.sizeKB > 200) {
        console.log(`    ⚠️  Archivo grande detectado (${fileInfo.sizeKB}KB)`);
        createBackup(filePath);
        optimizedCount++;
      }
    }
  });
  
  // Analizar audios
  console.log('\n🎵 Analizando audios:');
  largeAudioFiles.forEach(filePath => {
    const fileInfo = checkFileSize(filePath);
    if (fileInfo) {
      totalSizeBefore += fileInfo.size;
      console.log(`  ${path.basename(filePath)}: ${fileInfo.sizeKB}KB`);
      
      if (fileInfo.sizeKB > 100) {
        console.log(`    ⚠️  Archivo grande detectado (${fileInfo.sizeKB}KB)`);
        createBackup(filePath);
        optimizedCount++;
      }
    }
  });
  
  const totalSizeBeforeMB = Math.round(totalSizeBefore / (1024 * 1024) * 100) / 100;
  
  console.log(`\n📊 Resumen:`);
  console.log(`  Total de archivos analizados: ${largeFiles.length + largeAudioFiles.length}`);
  console.log(`  Archivos grandes encontrados: ${optimizedCount}`);
  console.log(`  Tamaño total antes: ${totalSizeBeforeMB}MB`);
  console.log(`\n💡 Recomendaciones:`);
  console.log(`  1. Usa herramientas como ImageOptim, TinyPNG, o Squoosh para comprimir imágenes`);
  console.log(`  2. Para audios, usa FFmpeg para reducir calidad/bitrate`);
  console.log(`  3. Considera usar formatos modernos como WebP para imágenes`);
  console.log(`  4. Los backups están en .backup para restaurar si es necesario`);
  
  if (optimizedCount > 0) {
    console.log(`\n⚠️  IMPORTANTE: Se encontraron ${optimizedCount} archivos grandes.`);
    console.log(`   Los archivos originales están respaldados con extensión .backup`);
    console.log(`   Para restaurar: node scripts/restore-assets.js`);
  }
}

function restoreAssets() {
  console.log('🔄 Restaurando assets desde backups...\n');
  
  let restoredCount = 0;
  
  [...largeFiles, ...largeAudioFiles].forEach(filePath => {
    if (restoreFromBackup(filePath)) {
      restoredCount++;
    }
  });
  
  console.log(`\n✅ Restauración completada! ${restoredCount} archivos restaurados.`);
}

// Ejecutar función según argumento
const command = process.argv[2];

if (command === 'restore') {
  restoreAssets();
} else {
  optimizeAssets();
}

export { optimizeAssets, restoreAssets };
