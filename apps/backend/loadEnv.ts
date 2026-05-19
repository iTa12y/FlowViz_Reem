import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env BEFORE anything else
dotenv.config({ path: join(__dirname, '.env') });

console.log('📝 Environment loaded:');
console.log('   CONFLUENCE_URL:', process.env.CONFLUENCE_URL || '❌ NOT SET');
console.log('   OPENAI_API_KEY:', process.env.OPENAI_API_KEY ? '✅ Set' : '❌ NOT SET');