import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'

const app=express()


const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:3001",
  "http://localhost:3002",
  "http://localhost:3003",
  "http://localhost:5173",
  "http://127.0.0.1:3000",
  "http://127.0.0.1:3001",
  "http://127.0.0.1:3002",
  "http://127.0.0.1:3003"
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (
      allowedOrigins.indexOf(origin) !== -1 || 
      origin.startsWith("http://localhost:") || 
      origin.startsWith("http://127.0.0.1:")
    ) {
      return callback(null, true);
    } else {
      return callback(new Error('The CORS policy for this site does not allow access from the specified Origin.'), false);
    }
  },
  credentials: true
}));

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))
app.use(cookieParser()) 

app.get("/", (req, res) => {
  res.status(200).send("<h1>BullRise API is running successfully</h1>");
});

app.get("/api", (req, res) => {
  res.status(200).send("<h1>BullRise API is running successfully</h1>");
});

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", uptime: process.uptime(), timestamp: new Date() });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "OK", uptime: process.uptime(), timestamp: new Date() });
});

import authRouts from "./routes/auth.routes.js"
import courseRoutes from "./routes/course.routes.js"
import paymentRoutes from "./routes/payment.routes.js"
import blogRoutes from "./routes/blog.routes.js"

app.use("/api/auth",authRouts)   
app.use("/api/courses",courseRoutes)   
app.use("/api/payments",paymentRoutes)   
app.use("/api/blogs", blogRoutes)

// Global error handler middleware
app.use((err, req, res, next) => {
  console.error("--- Express Global Error Handler ---");
  console.error(err);
  
  if (err.error) {
    console.error("Caught Nested Error Details:", err.error);
  }
  if (err.response) {
    console.error("Caught Response Details:", err.response);
  }
  
  // Send clean JSON error response
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
    error: typeof err === "object" ? JSON.stringify(err) : String(err)
  });
});

export default app 