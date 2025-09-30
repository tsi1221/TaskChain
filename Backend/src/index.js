import express from 'express';
import userRouter from './routers/user.js';
import workerRouter from './routers/worker.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares to parse JSON
app.use(express.json());

// Routes
app.use("/v1/user", userRouter);
app.use("/v1/worker", workerRouter);

// Root route
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
