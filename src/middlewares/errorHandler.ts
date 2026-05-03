import { type Request, type Response, type NextFunction } from "express";
const globalErrorHandler = (err:any,req: Request, res: Response, next: NextFunction) => {
    console.error("ERRO NO MIDDLEWARE:", err)
    res.status(500).json({ message: "Ocorreu um erro interno. Tente novamente mais tarde" })
}

export default globalErrorHandler;