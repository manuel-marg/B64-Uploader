# Base64 File Upload API

A Node.js Express API that allows uploading Base64-encoded files and serves them statically.

## Features

- Accepts Base64-encoded files via POST `/upload` endpoint
- Automatically detects MIME type and assigns appropriate file extension
- Stores files in `./public/uploads/` with unique filenames
- Serves uploaded files statically through the `/uploads/` route
- Supports large files up to 100MB
- Compatible with deployment platforms like Render

## Supported File Types

- Images: JPEG, PNG, GIF, WebP, SVG, BMP, TIFF
- Videos: MP4, WebM, OGG, QuickTime (MOV)
- Audio: MP3, M4A, OGG, WAV, WebM
- Documents: PDF, TXT, JSON
- Archives: ZIP, RAR

## Installation

1. Clone or download this repository
2. Install dependencies:
```bash
npm install
```

## Usage

### Local Development

Start the server:
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in the `PORT` environment variable).

### Uploading a File

Send a POST request to `/upload` with a JSON payload containing a `file` field:

```json
{
  "file": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg=="
}
```

The API will respond with the URL of the uploaded file:

```json
{
  "url": "https://your-app.onrender.com/uploads/abc123xyz.png"
}
```

### Environment Variables

- `PORT` - Port number for the server (defaults to 3000)
- `RENDER_EXTERNAL_URL` - External URL when deployed to Render (used to construct file URLs)

## API Endpoint

### POST `/upload`

Uploads a Base64-encoded file.

#### Request Body

```json
{
  "file": "data:[mime-type];base64,[base64-content]"
}
```

#### Response

Success (Status: 200):
```json
{
  "url": "https://your-domain.com/uploads/filename.ext"
}
```

Error (Status: 400):
```json
{
  "error": "Error message"
}
```

## Deployment

### Deploy to Render

1. Connect your GitHub repository to Render
2. Create a new Web Service
3. Set the build command to `npm install`
4. Set the start command to `npm start`
5. The server will automatically use the correct external URL

## Project Structure

```
├── index.js          # Main application file
├── package.json      # Dependencies and scripts
├── public/           # Static files directory
│   └── uploads/      # Uploaded files storage
└── README.md         # This file
```

## Dependencies

- [Express](https://expressjs.com/) - Web framework for Node.js
- [nanoid](https://github.com/ai/nanoid) - Secure URL-friendly unique ID generator

## License

ISC