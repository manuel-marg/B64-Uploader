const testDataWithoutMimeType = {
  file: "invalid_base64_string_without_mime_type"
};

console.log('Testing the /upload endpoint with invalid data...');

// Using fetch to test the API with invalid data
async function testApiInvalid() {
  try {
    const response = await fetch('http://localhost:3000/upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testDataWithoutMimeType)
    });

    const result = await response.json();
    console.log('Response status:', response.status);
    console.log('Response body:', result);
    
    if (response.status === 400) {
      console.log('✅ Correctly rejected invalid data!');
    } else {
      console.log('❌ Should have rejected invalid data!');
    }
  } catch (error) {
    console.error('❌ Error testing API:', error.message);
  }
}

testApiInvalid();