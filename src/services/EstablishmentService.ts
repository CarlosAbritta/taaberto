import { prisma } from "../../lib/prisma.js";


export const findEstablishmentService = async ()=>{
    const establishments = await prisma.establishment.findMany()
    
    return establishments;
}
    
export const createEstablishmentService = async (data:{name:string,category:string,isOpen:boolean,latitude:number,longitude:number,submitedById:string}) =>{
    const establishment = await prisma.establishment.create({
        data:{
            name:data.name,
            category:data.category,
            isOpen:data.isOpen,
            latitude:data.latitude,
            longitude:data.longitude,
            submitedById: data.submitedById
        }
    })

    await prisma.$executeRaw`UPDATE "Establishment"
    SET geom = ST_SetSRID(ST_MakePoint(${data.longitude}, ${data.latitude}), 4326) 
        WHERE id = ${establishment.id}
    `;

    return establishment;
}


export const findNearbyEstablishmentsService = async (latitude:number,longitude:number,radiusInMeters:number)=>{
    const nearby = await prisma.$queryRaw`
        SELECT e.id, e.name, e.category, e.latitude, e.longitude
        FROM "Establishment" e
        JOIN "OperatingHours" oh ON oh."establishmentId" = e.id
        WHERE ST_DWithin(
        e.geom::geography,
        ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326)::geography,
        ${radiusInMeters}
    )
    AND e.status = 'APPROVED'
    AND oh."dayOfWeek" = EXTRACT(DOW FROM CURRENT_TIMESTAMP AT TIME ZONE 'America/Sao_Paulo')
    AND (
        (oh."openTime"::time <= oh."closeTime"::time AND (CURRENT_TIMESTAMP AT TIME ZONE 'America/Sao_Paulo')::time BETWEEN oh."openTime"::time AND oh."closeTime"::time)
        OR
        (oh."openTime"::time > oh."closeTime"::time AND ((CURRENT_TIMESTAMP AT TIME ZONE 'America/Sao_Paulo')::time >= oh."openTime"::time OR (CURRENT_TIMESTAMP AT TIME ZONE 'America/Sao_Paulo')::time <= oh."closeTime"::time))
    )
`;

return nearby;

}


export const approveEstablishmentService = async (id:string)=>{
    const establishment = await prisma.establishment.update({
        where:{
            id:id
        },
        data:{
            status: "APPROVED"
        }
    })
    return establishment
}


export const addOperatingHoursService = async(establishmentId:string,dayOfWeek:number,
openTime:string,closeTime:string,userId:string,userRole:string)=>{
    const establishment = await prisma.establishment.findUnique({
        where:{
            id:establishmentId
        }
    })
    if (!establishment){throw new Error("Establishment not found")}
    if(establishment.submitedById !== userId && userRole !== "ADMIN"){throw new Error("Voce nao pode editar o horario de um estabelecimento que nao foi enviado por voce!")}

    const existingHours = await prisma.operatingHours.findFirst({
        where:{
            establishmentId:establishmentId,
            dayOfWeek:dayOfWeek
        }
    })
    if(existingHours){
        throw new Error("Voce ja cadastrou o horario para este dia!")
    }
    const operatingHours = await prisma.operatingHours.create({
        data:{
            establishmentId:establishmentId,
            dayOfWeek:dayOfWeek,
            openTime:openTime,
            closeTime:closeTime
        }
    })
    return operatingHours
}

export const deleteEstablishmentService = async (id:string,userId:string,userRole:string)=>{
    const establishmentExist = await prisma.establishment.findUnique({
        where:{id:id}
    })
    if (!establishmentExist){
        throw new Error("Establishment not found")
    }
    if (establishmentExist.submitedById !== userId && userRole !== "ADMIN"){
        throw new Error("Voce nao pode deletar um estabelecimento que nao foi enviado por voce!")
    }
    await prisma.establishment.delete({
        where:{
            id:id
        }
    })
    return "Establishment deleted successfully"
}