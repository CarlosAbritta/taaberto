import express, { type Request, type Response } from 'express'
// routes
import establishmentRoutes from './routes/EstablishmentRoutes.js'
// middlewares
import globalErrorHandler from './middlewares/errorHandler.js';

const app = express()
const port = 3000
app.use(express.json());
app.use('/establishments',establishmentRoutes);
app.use(globalErrorHandler);

app.listen(port,()=>{
    console.log(`Servidor rodando em http://localhost:${port}`)
})