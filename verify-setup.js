#!/usr/bin/env node

/**
 * Setup Verification Script
 * Run this after npm install to verify everything is working
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying Melody Player setup...\n');

// Check if node_modules exists
if (!fs.existsSync('node_modules')) {
  console.log('❌ node_modules not found. Please run "npm install" first.');
  process.exit(1);
}

// Check package.json
if (!fs.existsSync('package.json')) {
  console.log('❌ package.json not found.');
  process.exit(1);
}

// Check key directories
const requiredDirs = ['app', 'components', 'lib'];
const missingDirs = requiredDirs.filter(dir => !fs.existsSync(dir));

if (missingDirs.length > 0) {
  console.log(`❌ Missing required directories: ${missingDirs.join(', ')}`);
  process.exit(1);
}

// Check key files
const requiredFiles = [
  'app/page.tsx',
  'app/layout.tsx',
  'components/music-player.tsx',
  'next.config.mjs',
  'tailwind.config.ts'
];

const missingFiles = requiredFiles.filter(file => !fs.existsSync(file));

if (missingFiles.length > 0) {
  console.log(`❌ Missing required files: ${missingFiles.join(', ')}`);
  process.exit(1);
}

console.log('✅ All required files and directories found!');
console.log('✅ Dependencies installed successfully!');
console.log('\n🚀 You can now run:');
console.log('   npm run dev    # Start development server');
console.log('   npm run build  # Build for production');
console.log('\n🎵 Happy coding!');
