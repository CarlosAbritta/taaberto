import { type Request, type Response, type NextFunction } from "express"
import { createEstablishmentService, findEstablishmentService, findNearbyEstablishmentsService,approveEstablishmentService,addOperatingHoursService, deleteEstablishmentService } from "../services/EstablishmentService.js"
import {redis} from "../redis.js"
import { type AuthRequest } from "../middlewares/authMiddleware.js"
import type { Role } from "../../generated/prisma/enums.js"

export const findEstablishmentController = async (req: Request, res: Response) => {
    const establishments = await findEstablishmentService()
    return res.status(200).json(establishments)
}


export const registerEstablishmentController = async (req: AuthRequest, res: Response, next: NextFunction) => {
    try{
        const data = req.body as { name: string, category: string, isOpen: boolean, latitude: number, longitude: number}
        const userId = req.user?.id as string
        if(!userId) throw new Error("Usuario nao autenticado")
        const establishment = await createEstablishmentService({...data,submitedById:userId})
        return res.status(201).json({ message: "Estabelecimento registrado com sucesso",establishment })
    } catch(err){
        next(err)
    }
}

export const getNearbyEstablishmentsController = async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const latitude = Number(req.query.latitude)
        const longitude = Number(req.query.longitude)
        const radius = Number(req.query.radiusInMeters)


        if (isNaN(latitude) || isNaN(longitude)) {
            throw new Error("Latitude e longitude devem ser números válidos")
        }

        if (isNaN(radius)) {
            throw new Error("Raio deve ser um número válido")
        }

        const cacheKey = `nearby:${latitude}:${longitude}:${radius}`
        const cachedResult = await redis.get(cacheKey)
        
        if (cachedResult) {
            return res.status(200).json(JSON.parse(cachedResult))
        }
        
        const nearby = await findNearbyEstablishmentsService(latitude,longitude,radius)
        await redis.set(cacheKey, JSON.stringify(nearby), "EX", 60 )
        return res.status(200).json(nearby)
    }catch(err){
        next(err)
    }
}

export const approveEstablishmentController = async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const id = req.params.id as string
        const establishment = await approveEstablishmentService(id)
        return res.status(200).json({message:"Estabelecimento aprovado com sucesso",establishment})

    }catch(err){
        next(err)
    }
}

export const addOperatingHoursController = async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const establishmentId = req.params.id as string
        const {dayOfWeek,openTime,closeTime} = req.body as {dayOfWeek:number,openTime:string,closeTime:string}
        const userId = req.user?.id as string
        const userRole = req.user?.role as Role
        const operatingHours = await addOperatingHoursService(establishmentId,dayOfWeek,openTime,closeTime,userId,userRole)
        return res.status(201).json({message:"Horario adicionado com sucesso",operatingHours})
    }catch(err){
        next(err)
    }
}

export const deleteEstablishmentController = async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const id = req.params.id as string
        const userId = req.user?.id as string
        const userRole = req.user?.role as Role
        const establishment = await deleteEstablishmentService(id,userId,userRole)
        return res.status(200).json({message:"Estabelecimento deletado com sucesso",establishment})
    }catch(err){
        next(err)
    }
}