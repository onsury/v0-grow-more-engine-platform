require('dotenv').config();
const { createClient } = require('@deepgram/sdk');
const fs = require('fs');

async function testDeepgram() {
  try {
    console.log('Testing Deepgram...');
    const deepgram = createClient(process.env.DEEPGRAM_API_KEY);
    
    // Test with a simple text-to-speech first
    const { result } = await deepgram.listen.prerecorded.transcribeUrl(
      {
        url: 'https://static.deepgram.com/examples/interview_speech-analytics.wav'
      },
      {
        model: 'nova-2',
        smart_format: true,
      }
    );
    
    console.log('✅ Deepgram works!');
    console.log('Transcript:', result.results.channels[0].alternatives[0].transcript.substring(0, 100) + '...');
    
  } catch (error) {
    console.error('❌ Deepgram test failed:', error);
  }
}

testDeepgram();