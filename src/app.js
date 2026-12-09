import express from "express";
import emailRoutes from "./routes/emailRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

app.disable("x-powered-by");

app.use(express.json({ limit: "10kb" }));

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Email Template Generator API is running.",
  });
});

// email API routes
app.use("/api/emails", emailRoutes);

// for undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found.",
  });
});

// error handler
app.use(errorMiddleware);

export default app;
