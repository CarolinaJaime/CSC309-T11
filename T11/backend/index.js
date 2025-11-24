import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import routes from "./routes.js";

const app = express();

// Load frontend URL from environment variable, with default for development
// Remove trailing slash if present to ensure exact origin match
const FRONTEND_URL = (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/$/, "");

// Configure CORS to only accept requests from the frontend
app.use(cors({
    origin: FRONTEND_URL
}));

app.use(express.json());
app.use('', routes);

export default app;