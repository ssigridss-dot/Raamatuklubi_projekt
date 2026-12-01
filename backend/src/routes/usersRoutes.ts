import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import jwtAuth from "../controllers/middleware/jwtAuth.ts";
import UsersController from "../controllers/UsersController.ts";

const router = express.Router()

router.post("/", checkRequestBody, UsersController.create)

export default router