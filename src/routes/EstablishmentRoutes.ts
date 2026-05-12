import {Router} from "express"
import {registerEstablishmentController, findEstablishmentController,getNearbyEstablishmentsController, approveEstablishmentController,addOperatingHoursController,deleteEstablishmentController} from "../controllers/EstablishmentController.js"
import {isLoggedInMiddleware,isAdminMiddleware} from "../middlewares/authMiddleware.js"
const router = Router()

router.get("/",findEstablishmentController)
router.post("/",isLoggedInMiddleware,registerEstablishmentController)
router.get("/nearby",getNearbyEstablishmentsController)
router.patch("/:id/approve",isLoggedInMiddleware,isAdminMiddleware,approveEstablishmentController)
router.delete("/:id",isLoggedInMiddleware,isAdminMiddleware,deleteEstablishmentController)
router.post("/:id/operating-hours",isLoggedInMiddleware,addOperatingHoursController)
export default router