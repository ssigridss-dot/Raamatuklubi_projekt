import { Sequelize, DataTypes, ConnectionTimedOutError} from "sequelize"

//modelpaths
import UserModel from "./models/User.ts"
import BookModel from "./models/Book.ts"

const sequelize = new Sequelize(
    process.env.DB_NAME!,
    process.env.DB_USERNAME!,
    process.env.DB_PASSWORD!,
    {
        host: process.env.DB_HOSTNAME!,
        dialect: "mariadb",
        logging: console.log,
        dialectOptions: {
            connectTimeout: 60000
        }
    }
)

//andmebaasiühendus
const connect = async (): Promise<void> => {
    try{
        await sequelize.authenticate();
        console.log("Connection established")
    } catch (error){
        console.log("db connection error", error)
    }
}

//mudeli registratsioon
const _User = UserModel(sequelize)
const _Book = BookModel(sequelize)

//andmebaasi instants ja seostused

const db = {
    Sequelize, sequelize,
    //(modelobj)
    users: _User,
    books: _Book
}

const sync = async(): Promise<void> => {
    await sequelize.sync({alter:true})
    console.log("Synchronization comp1337")
}

export {db, sync, connect}