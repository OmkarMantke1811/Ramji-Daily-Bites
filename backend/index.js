import express from "express";
import { connetDB } from "./db/connectDB.js";
import dotenv from "dotenv";
import route from "./routes/authroutes.js";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";

dotenv.config();

const app = express();

// ✅ CORS must be first — before all other middleware and routes
const corsOptions = {
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,       // ✅ Required — your app sets cookies
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(helmet());
app.use(morgan("combined"));

const PORT = process.env.PORT;

app.use('/api/auth', route);

app.listen(PORT, () => {
  connetDB();
  console.log(`Server is running on Port: ${PORT}`);
});