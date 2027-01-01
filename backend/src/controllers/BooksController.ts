import * as express from "express"
import {db} from "../db.ts"
import Utilities from "./Utilities.ts"
import {v7 as uuidv7} from "uuid"
import { Book } from "../models/Book.ts"

const BooksController = {
    async create(req: express.Request, res: express.Response) {
        //must be admin
        if(!res.locals.userId) {
            return res.status(403).send({error: "Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error: "Access Denied, missing credentials"})
        }

        //check content
        const requiredFields = ["BookName", "BookDescription", "PublishDate", "BookGenresIDs"]
        const missingFields = requiredFields.filter(field => !req.body[field])

        if (missingFields.length > 0) {
            return res.status(400).send({
                error:"Missing parameters, please review data",
                missing: missingFields
            })
        }

        const newBook = {
            id: uuidv7(),
            BookName: req.body.BookName,
            BookDescription: req.body.BookDescription,
            PublishDate: req.body.PublishDate,
            BookGenresIDs: req.body.BookGenresIDs,
            BookAuthorsIDs: req.body.BookAuthorsIDs,
            ImageURL: req.body.ImageURL,
            IsLikedBy: 0,
            createdAt: new Date(),
            updatedAt: new Date(),
        }

        const createdBook = await db.books.create(newBook)

        return res
        .location(`${Utilities.getBaseURL(req)}/books/${createdBook.id}`)
        .send({"OK":"OK"})
        .status(201);

    },
    async getall(req: express.Request, res: express.Response) {
        const books = await db.books.findAll();
        return res.status(200).send(
            books.map(
                ({id, BookName, IsLikedBy, ImageURL}) =>
                    {return{id, BookName, IsLikedBy, ImageURL}}
            )
        )
    },
    async getById(req: express.Request, res: express.Response) {
        const book = await BooksController.getBook(req, res)
        if (!book) {
            return
        }
        return res.status(200).send(book)
    },
    async getBook(req: express.Request, res: express.Response) {
        let bookID: string = req.params.id as string
        const book = await db.books.findByPk(bookID)
        if (!book) {
            res.status(404).send({error:`Book with this ID is not found. ${bookID}`})
            return null
        }
        return book
    }
}

export default BooksController