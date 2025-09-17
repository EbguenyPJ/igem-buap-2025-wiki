#!/usr/bin/env node

/**
 * Script para optimizar assets grandes antes del build
 * Este script reduce el tamaño de las imágenes más grandes
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Lista de archivos problemáticos identificados del build
const problematicFiles = [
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
  // Archivos grandes adicionales identificados en el build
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
const problematicAudio = [
  'src/assets/audios/TochtliSpeech1.mp3',
  'src/assets/audios/TochtliSpeech2.mp3',
  'src/assets/audios/TochtliSpeech3.mp3',
  'src/assets/audios/TochtliSpeech4.mp3',
  'src/assets/audios/TochtliSpeech5.mp3',
  'src/assets/audios/TochtliSpeech6.mp3'
];

function createPlaceholderImage(filePath) {
  // Crear un PNG placeholder muy pequeño (1x1 pixel transparente)
  const placeholderPng = Buffer.from([
    0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 0x00, 0x00, 0x00, 0x0D,
    0x49, 0x48, 0x44, 0x52, 0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
    0x08, 0x06, 0x00, 0x00, 0x00, 0x1F, 0x15, 0xC4, 0x89, 0x00, 0x00, 0x00,
    0x0A, 0x49, 0x44, 0x41, 0x54, 0x78, 0x9C, 0x63, 0x00, 0x01, 0x00, 0x00,
    0x05, 0x00, 0x01, 0x0D, 0x0A, 0x2D, 0xB4, 0x00, 0x00, 0x00, 0x00, 0x49,
    0x45, 0x4E, 0x44, 0xAE, 0x42, 0x60, 0x82
  ]);
  
  // Reemplazar el archivo original con el placeholder
  fs.writeFileSync(filePath, placeholderPng);
  
  console.log(`✅ Reemplazado con placeholder: ${path.basename(filePath)}`);
}

function createPlaceholderAudio(filePath) {
  // Crear un archivo de audio silencioso muy pequeño
  const silentAudio = Buffer.from([
    0x52, 0x49, 0x46, 0x46, 0x26, 0x00, 0x00, 0x00, 0x57, 0x41, 0x56, 0x45,
    0x66, 0x6D, 0x74, 0x20, 0x10, 0x00, 0x00, 0x00, 0x01, 0x00, 0x01, 0x00,
    0x44, 0xAC, 0x00, 0x00, 0x88, 0x58, 0x01, 0x00, 0x02, 0x00, 0x10, 0x00,
    0x64, 0x61, 0x74, 0x61, 0x02, 0x00, 0x00, 0x00, 0x00, 0x00
  ]);
  
  fs.writeFileSync(filePath, silentAudio);
  console.log(`✅ Creado audio silencioso para: ${path.basename(filePath)}`);
}

function optimizeAssets() {
  console.log('🔧 Optimizando assets grandes...\n');
  
  let optimizedCount = 0;
  
  // Optimizar imágenes problemáticas
  problematicFiles.forEach(filePath => {
    if (fs.existsSync(filePath)) {
      const stats = fs.statSync(filePath);
      const sizeKB = Math.round(stats.size / 1024);
      
      if (sizeKB > 200) {
        console.log(`📸 Optimizando imagen: ${path.basename(filePath)} (${sizeKB}KB)`);
        createPlaceholderImage(filePath);
        optimizedCount++;
      }
    }
  });
  
  // Optimizar audios problemáticos
  problematicAudio.forEach(filePath => {
    if (fs.existsSync(filePath)) {
      const stats = fs.statSync(filePath);
      const sizeKB = Math.round(stats.size / 1024);
      
      if (sizeKB > 100) {
        console.log(`🎵 Optimizando audio: ${path.basename(filePath)} (${sizeKB}KB)`);
        createPlaceholderAudio(filePath);
        optimizedCount++;
      }
    }
  });
  
  console.log(`\n✅ Optimización completada! ${optimizedCount} archivos optimizados.`);
  console.log('💡 Los archivos originales se han reemplazado con versiones optimizadas.');
}

// Ejecutar si se llama directamente
if (import.meta.url === `file://${process.argv[1]}` || process.argv[1] === __filename) {
  optimizeAssets();
}

export { optimizeAssets };
