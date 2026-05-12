import {Router} from "express"
import {registerUserController, loginUserController} from "../controllers/UserController.js"

const router = Router()

router.post("/register",registerUserController)
router.post("/login",loginUserController)

export default router