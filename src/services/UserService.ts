import { prisma } from "../../lib/prisma.js"
import argon2 from "argon2"
import jwt from "jsonwebtoken"


export const registerUserService = async(name:string,email:string,password:string)=>{
    const passwordHashed = await argon2.hash(password)
    const user = await prisma.user.create({
        data:{
            name:name,
            email:email,
            password:passwordHashed,
        }
    })
    return {name:user.name,email:user.email};
}

export const loginUserService = async(email:string,password:string)=>{
    
    const user = await prisma.user.findUnique({
        where:{
            email:email,
        }
    })
    if(!user){ throw new Error("Credenciais invalidas")}

    const verifyPass = await argon2.verify(user.password,password)
    if(!verifyPass){ throw new Error("Credenciais invalidas")}
    const secret = process.env.JWT_SECRET
    if(!secret){ throw new Error("Falha de configuração interna: JWT_SECRET não definido")}
    const token = jwt.sign({id:user.id,role:user.role},secret,{expiresIn:"12h"})
    return {token:token,user:{id:user.id,name:user.name,email:user.email}}
    
}