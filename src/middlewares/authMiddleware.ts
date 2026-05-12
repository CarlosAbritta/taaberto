import type {Request, Response, NextFunction} from 'express';
import jwt from 'jsonwebtoken'
export interface AuthRequest extends Request{
    user?:{
        id?: string,
        role?: string
    }
}
export const isLoggedInMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization
    if(!authHeader){
        return res.status(401).json({message:"token nao fornecido"})
    }
    const token = authHeader.split(" ")[1]
    if(!token){
        return res.status(401).json({message:"token invalido"})
    }
    if(!process.env.JWT_SECRET){
        throw new Error("JWT_SECRET não definido")
    }
    const validatedToken = jwt.verify(token,process.env.JWT_SECRET)
    if(!validatedToken){
        return res.status(401).json({message:"Token invalido"})
    }
    req.user = validatedToken as {id?:string,role?:string}
    next()
}

export const isAdminMiddleware = (req:AuthRequest,res:Response,next:NextFunction)=>{
    if(!req.user){
        return res.status(401).json({message:"token nao fornecido"})
    }
    if(req.user.role !== "ADMIN"){
        return res.status(401).json({message:"Usuario não tem permissão"})
    }
    next()
}