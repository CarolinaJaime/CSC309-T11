import express from "express";
import routes from "./routes.js";

// TODO: complete me (loading the necessary packages)
import cors from "cors";

const app = express();

// TODO: complete me (CORS)
app.use(cors({
    origin: FRONTEND_URL,
    credentials: true
}));

app.use(express.json());
app.use('', routes);

export default app;