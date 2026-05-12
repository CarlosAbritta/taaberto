import { type Request, type Response, type NextFunction } from "express"
import { registerUserService, loginUserService } from "../services/UserService.js"

export const registerUserController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, email, password } = req.body
        const user = await registerUserService(name, email, password)
        return res.status(201).json({ message: "Usuário cadastrado com sucesso", data: user })
    } catch (error) {
        next(error)
    }
}

export const loginUserController = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body
        const userWithToken = await loginUserService(email, password)
        return res.status(200).json({ message: "Login realizado com sucesso", data: userWithToken })
    } catch (error) {
        next(error)
    }
}