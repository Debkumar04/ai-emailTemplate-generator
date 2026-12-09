import "dotenv/config";

const port = Number(process.env.PORT || 5000);

if (!Number.isInteger(port)) {
  throw new Error("Invalid PORT configuration.");
}

export const env = Object.freeze({
  port,
  nodeEnv: process.env.NODE_ENV || "development",
  geminiApiKey: process.env.GEMINI_API_KEY?.trim() || "",
  geminiModel: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
});
