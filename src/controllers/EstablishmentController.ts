import { type Request, type Response, type NextFunction } from "express"
import { createEstablishmentService, findEstablishmentService, findNearbyEstablishmentsService } from "../services/EstablishmentService.js"
import {redis} from "../redis.js"

export const findEstablishmentController = async (req: Request, res: Response) => {
    const establishments = await findEstablishmentService()
    return res.status(200).json(establishments)
}


export const registerEstablishmentController = async (req: Request, res: Response, next: NextFunction) => {
    try{
        const data = req.body as { name: string, category: string, isOpen: boolean, latitude: number, longitude: number }
        const establishment = await createEstablishmentService(data)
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