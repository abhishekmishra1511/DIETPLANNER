// Quick script to check if .env is properly configured
import { readFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('\n🔍 Checking Environment Configuration...\n');

const envPath = join(__dirname, '.env');

// Check if .env exists
if (!existsSync(envPath)) {
  console.log('❌ .env file NOT FOUND!');
  console.log('📝 Create a .env file in the root directory');
  console.log('📋 Copy from .env.example and add your API key\n');
  process.exit(1);
}

console.log('✓ .env file exists');

// Read .env content
const envContent = readFileSync(envPath, 'utf-8');
const lines = envContent.split('\n').filter(line => line.trim() && !line.startsWith('#'));

let hasApiKey = false;
let apiKeyValue = '';

lines.forEach(line => {
  const [key, ...valueParts] = line.split('=');
  const value = valueParts.join('=').trim();
  
  if (key.trim() === 'VITE_GROQ_API_KEY') {
    hasApiKey = true;
    apiKeyValue = value;
    
    // Check for quotes
    if (value.startsWith('"') || value.startsWith("'")) {
      console.log('⚠️  API key has QUOTES - this will cause errors!');
      console.log(`   Current: ${key}="${value}"`);
      console.log(`   Should be: ${key}=${value.replace(/['"]/g, '')}`);
      console.log('   Remove the quotes from your .env file\n');
    }
    
    // Check if it looks valid
    if (value.length < 20) {
      console.log('⚠️  API key looks too short - might be invalid');
      console.log(`   Length: ${value.length} characters\n`);
    } else {
      console.log('✓ VITE_GROQ_API_KEY is set');
      console.log(`✓ Key length: ${value.length} characters`);
    }
  }
});

if (!hasApiKey) {
  console.log('\n❌ VITE_GROQ_API_KEY not found in .env!');
  console.log('📝 Add this line to your .env file:');
  console.log('   VITE_GROQ_API_KEY=your_api_key_here\n');
  process.exit(1);
}

console.log('\n✅ Environment configuration looks good!');
console.log('\n🚀 Next steps:');
console.log('   1. Restart your dev server: npm run dev');
console.log('   2. Refresh your browser');
console.log('   3. Try generating a diet plan\n');
