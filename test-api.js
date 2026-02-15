const fs = require('fs');
const path = require('path');

// Sample base64 string for a small PNG image (1x1 pixel transparent PNG)
const sampleBase64Image = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';

// Sample base64 string for a small MP4 video would be too large, so we'll just test with the image
const testData = {
  file: sampleBase64Image
};

console.log('Testing the /upload endpoint...');
console.log('Sample data to send:', { file: 'data:image/png;base64,<base64_data_truncated>' });

// Using fetch to test the API
async function testApi() {
  try {
    const response = await fetch('http://localhost:3000/upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });

    const result = await response.json();
    console.log('Response status:', response.status);
    console.log('Response body:', result);
    
    if (response.status === 200) {
      console.log('✅ Upload successful!');
      console.log('File URL:', result.url);
    } else {
      console.log('❌ Upload failed!');
    }
  } catch (error) {
    console.error('❌ Error testing API:', error.message);
  }
}

testApi();