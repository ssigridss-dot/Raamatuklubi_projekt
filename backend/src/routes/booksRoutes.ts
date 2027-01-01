import express from "express";
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts";
import BooksController from "../controllers/BooksController.ts";
import jwtAuth from "../controllers/middleware/jwtAuth.ts"

const router = express.Router();

router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, BooksController.create)
router.get("/", (req, res, next) => {next()}, BooksController.getall)
router.get("/:id",(req, res, next) => {next()}, BooksController.getById)
router.put("/:id", (req, res, next) => {next()}, jwtAuth, checkRequestBody, BooksController.modifyById)
router.delete("/:id", (req, res, next) => {next()}, jwtAuth, BooksController.deleteById)

export default router