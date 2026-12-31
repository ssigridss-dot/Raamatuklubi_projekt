import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts";
import BooksController from "../controllers/BooksController.ts";
import jwtAuth from "../controllers/middleware/jwtAuth.ts"

const router = express.Router();

router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, BooksController.create)
//getall
//getbyid
//modifybyid
//deletebyid

export default router