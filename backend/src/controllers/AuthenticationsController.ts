import * as express from "express"
import {db} from "../db.ts"
import Utilities from "./Utilities.ts"
import JWT from "jsonwebtoken"

const AuthenticationsController = {
    async newToken(req: express.Request, res: express.Response) {

        //kas info on?
        const requiredFields = ["EmailAddress", "Password"]
        const missingFields = requiredFields.filter(field => !req.body?.[field])

        //kui ei, karju
        if (missingFields.length > 0) {
            return res.status(400).send({error: "Some or all parameters missing"})
        }
        //paneme andmed muutujasse
        const {EmailAddress, Password} = req.body

        //kui andmed ei ole õiged, karjume valjemini
        if (typeof EmailAddress !== "string" || typeof Password !== "string") {
            return res.status(400).send({error: "Some or all parameters missing"})            
        }
        //a kui on siis otsime kasutajat
        const user = await db.users.findOne({ 
            where: {
                EmailAddress: EmailAddress
            }
        })
        //kaerju ka kasutaja puudumisel
        if (!user) {
            return res.status(401).send({
                error: "Some or all parameters missing"
            })            
        }
        const passwordMatches = await Utilities.letMeIn(Password, user.PasswordHASH)

        //karju ka vale parooli korral
        if (!passwordMatches) {
            return res.status(401).send({
                error: "Some or all parameters missing"
            })            
        }

        //otsi saladus
        const secret = process.env.JWT_SECRET
        //kui pole, server karjub
        if (!secret) {
            return res.status(500).send({
                error: "JWT secret is not configured, contact local codemonkey - jyri.vaitmaa@techno.ee"
            })
        }
        //genereerime tokkeni
        const newToken = JWT.sign(
            {},
            secret,{
                subject: user.id,
                expiresIn: "1h",
                algorithm: "HS256"
            }
        )
        res.cookie("accessToken", newToken, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
            maxAge: 60*60*1000,
            path: "/"
        })
        return res.status(200).send({
            message: "Login Successful.",
            user: {
                id: user.id,
                UserName: user.UserName,
                EmailAddress: user.EmailAddress,
                UserStatus: user.UserStatus
            }
        })
    },
    async refreshToken (req: express.Request, res: express.Response) {
        const user = await db.users.findByPk(res.locals.userId)

        if (!user) {
            return res.status(401).send({error: "User who this session belonged to, no longer exists"})
        }
        return res.status(200).send({
            id: user.id,
            UserName: user.UserName,
            EmailAddress: user.EmailAddress,
            UserStatus: user.UserStatus
        })
    },
    async invalidateToken(req: express.Request, res:express.Response) {
        res.clearCookie(
            "accessToken", {
                httpOnly: true,
                secure: false,
                sameSite: "strict",
                path: "/"
            }
        )
        return res.status(200).send({message:"You have been logged out."})
    }
}

export default AuthenticationsController