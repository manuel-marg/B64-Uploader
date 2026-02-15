const express = require('express');
const fs = require('fs');
const path = require('path');
const { nanoid } = require('nanoid');

const app = express();

// Set JSON body limit to 100mb to allow heavy videos
app.use(express.json({ limit: '100mb' }));

// Serve static files from the public directory
app.use(express.static('public'));

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'public', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// MIME type to file extension mapping
const mimeToExt = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/gif': '.gif',
  'image/webp': '.webp',
  'image/svg+xml': '.svg',
  'image/bmp': '.bmp',
  'image/tiff': '.tiff',
  'video/mp4': '.mp4',
  'video/webm': '.webm',
  'video/ogg': '.ogv',
  'video/quicktime': '.mov',
  'audio/mp4': '.m4a',
  'audio/mpeg': '.mp3',
  'audio/ogg': '.oga',
  'audio/wav': '.wav',
  'audio/webm': '.weba',
  'application/pdf': '.pdf',
  'text/plain': '.txt',
  'application/json': '.json',
  'application/zip': '.zip',
  'application/x-rar-compressed': '.rar'
};

// POST /upload route
app.post('/upload', (req, res) => {
  try {
    // Check if file field exists in the request
    if (!req.body.file) {
      return res.status(400).json({ error: 'Missing file field in request' });
    }

    const base64String = req.body.file;

    // Validate that the string is a data URL
    if (!base64String.startsWith('data:')) {
      return res.status(400).json({ error: 'Invalid data URL format' });
    }

    // Extract MIME type from the data URL
    const mimeTypeMatch = base64String.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9\-\+\.]+);base64,/);
    
    if (!mimeTypeMatch) {
      return res.status(400).json({ error: 'Could not extract MIME type from data URL' });
    }

    const mimeType = mimeTypeMatch[1];

    // Check if the MIME type is supported
    if (!mimeToExt[mimeType]) {
      return res.status(400).json({ error: `Unsupported MIME type: ${mimeType}` });
    }

    // Get file extension based on MIME type
    const fileExtension = mimeToExt[mimeType];

    // Extract the base64 content part
    const base64Data = base64String.replace(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9\-\+\.]+);base64,/, '');

    // Generate unique filename
    const fileName = `${nanoid()}${fileExtension}`;
    const filePath = path.join(uploadsDir, fileName);

    // Convert base64 to buffer and save to file
    const fileBuffer = Buffer.from(base64Data, 'base64');
    fs.writeFileSync(filePath, fileBuffer);

    // Construct the file URL
    // Use the RENDER_EXTERNAL_URL environment variable if available, otherwise default to localhost
    const baseUrl = process.env.RENDER_EXTERNAL_URL || `http://localhost:${process.env.PORT || 3000}`;
    const fileUrl = `${baseUrl}/uploads/${fileName}`;

    // Return the file URL
    res.json({ url: fileUrl });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Internal server error during upload' });
  }
});

// Handle 404 for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;