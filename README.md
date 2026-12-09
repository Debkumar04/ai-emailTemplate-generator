# AI-Powered Email Template Generator

A small backend service that generates a short email template from a purpose, recipient name and tone using the Google Gemini API.

## Technologies

- Node.js
- Express.js
- Google Gemini API (`@google/genai`)
- dotenv

## Requirements

- Node.js 22 or later
- npm
- A Gemini API key

## Setup

1. Clone the repository.
2. Install the dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```env
   PORT=5000
   NODE_ENV=development
   GEMINI_API_KEY=your_api_key_here
   GEMINI_MODEL=your_supported_gemini_model
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

The server runs at `http://localhost:5000` by default.

## Project structure

```text
src/
├── config/
│   ├── env.js
│   └── aiConfig.js
├── controllers/
│   └── emailController.js
├── middleware/
│   └── errorMiddleware.js
├── routes/
│   └── emailRoutes.js
├── services/
│   └── emailService.js
├── app.js
└── server.js
```

## API

### Health check

`GET /health`

### Generate an email

`POST /api/emails/generate`

Header: `Content-Type: application/json`

Request:

```json
{
  "purpose": "Job application for a React Developer position",
  "recipient_name": "HR Manager",
  "tone": "Professional"
}
```

Example response (the generated wording and timing vary):

```json
{
  "success": true,
  "data": {
    "email": "Subject: Application for React Developer Position\\n\\nDear HR Manager, ..."
  },
  "responseTimeMs": 5569
}
```

The `responseTimeMs` value is the elapsed time measured around the AI service call, in milliseconds.

## Implementation

- The route maps the POST endpoint to the controller.
- The controller checks the three required fields and formats the HTTP response.
- The service builds the prompt, calls the Gemini API and measures the request duration.
- Configuration is read from environment variables.
- Centralized error middleware handles errors passed through the Express pipeline.

## Prompt design

The prompt asks the model to act as a professional email-writing assistant. It supplies the purpose, recipient name and requested tone, and asks for a concise email with a suitable subject. It also instructs the model not to invent details that were not supplied.

## Testing

The endpoint was tested using Postman:

- A request with all required fields returned HTTP `200 OK` and a generated email.
- An empty JSON body returned HTTP `400 Bad Request` and identified the missing fields.

The request can also be tested with curl:

```bash
curl -X POST http://localhost:5000/api/emails/generate \
  -H "Content-Type: application/json" \
  -d '{"purpose":"Job application for a React Developer position","recipient_name":"HR Manager","tone":"Professional"}'
```

## Environment and security

Keep the real `.env` file local. Do not commit the API key or upload it to GitHub. The `.env.example` file should contain variable names and placeholder values only.
