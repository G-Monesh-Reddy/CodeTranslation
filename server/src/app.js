import express from "express";
import cors from "cors";
import routes from "./routes/index.js";
import {
    errorHandler,
    notFoundHandler,
} from "./middleware/error.middleware.js";

const app = express();

// Allow our React frontend to talk to this backend
app.use(
    cors({
        origin: ["http://localhost:5173", process.env.CLIENT_URL],
        credentials: true,
    }),
);

// Convert incoming JSON requests to JavaScript objects
app.use(express.json());

// Mount all API routes under /api
app.use("/api", routes);

// Handle errors
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
