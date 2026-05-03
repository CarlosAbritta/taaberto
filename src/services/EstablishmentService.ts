import { prisma } from "../../lib/prisma.js";


export const findEstablishmentService = async ()=>{
    const establishments = await prisma.establishment.findMany()
    
    return establishments;
}
    
export const createEstablishmentService = async (data:{name:string,category:string,isOpen:boolean,latitude:number,longitude:number}) =>{
    const establishment = await prisma.establishment.create({
        data:{
            name:data.name,
            category:data.category,
            isOpen:data.isOpen,
            latitude:data.latitude,
            longitude:data.longitude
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
  SELECT id, name, category, "isOpen", latitude, longitude
  FROM "Establishment"
  WHERE ST_DWithin(
    geom::geography,
    ST_SetSRID(ST_MakePoint(${longitude}, ${latitude}), 4326)::geography,
    ${radiusInMeters}
  )
  AND "isOpen" = true
`;
return nearby;

}



