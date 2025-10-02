import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

async function testGeminiAPI() {
  console.log('🧪 Testing Gemini API...');
  
  if (!process.env.GEMINI_API_KEY) {
    console.error('❌ GEMINI_API_KEY not found in .env file');
    return;
  }
  
  console.log('✅ API Key found');
  
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  
  // Test different model names
  const modelsToTest = [
    'gemini-1.5-flash',
    'gemini-1.5-pro',
    'gemini-pro',
    'models/gemini-1.5-flash',
    'models/gemini-1.5-pro',
    'models/gemini-pro'
  ];
  
  for (const modelName of modelsToTest) {
    try {
      console.log(`\n🔄 Testing model: ${modelName}`);
      const model = genAI.getGenerativeModel({ model: modelName });
      
      const result = await model.generateContent('Say "Hello World" in JSON format: {"message": "Hello World"}');
      const response = await result.response;
      const text = response.text();
      
      console.log(`✅ Model ${modelName} works!`);
      console.log(`📝 Response: ${text.substring(0, 100)}...`);
      return; // Exit on first successful model
      
    } catch (error) {
      console.log(`❌ Model ${modelName} failed: ${error.message}`);
    }
  }
  
  console.log('\n❌ No working models found. Please check your API key and region access.');
}

testGeminiAPI().catch(console.error);
