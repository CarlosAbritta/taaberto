import {Router} from "express"
import {registerEstablishmentController, findEstablishmentController,getNearbyEstablishmentsController} from "../controllers/EstablishmentController.js"

const router = Router()

router.get("/",findEstablishmentController)
router.post("/",registerEstablishmentController)
router.get("/nearby",getNearbyEstablishmentsController)

export default router