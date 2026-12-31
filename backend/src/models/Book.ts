import type { UUID } from "node:crypto";
import {DataTypes, Model, UUIDV4} from "sequelize";
import type {InferAttributes, InferCreationAttributes,CreationOptional,Sequelize} from "sequelize";
import type {Json} from "sequelize/lib/utils"

export class Book extends Model<InferAttributes<Book>,InferCreationAttributes<Book>> {
    //musthave
    declare BookName: string;
    declare BookDescription: string;
    declare PublishDate: Date;
    declare BookGenresIDs: string;

    //canhave
    declare id: CreationOptional<string>;
    declare ImageURL: CreationOptional<string | null>;
    declare IsLikedBy: CreationOptional<number>;
    declare BookReviewsIDs: CreationOptional<Json | null>;
    declare CommentsIDs: CreationOptional<Json | null>;
    declare BookAuthorsIDs: CreationOptional<string | null>;

    //dbhas
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;
}

export default function initBookModel(sequelize: Sequelize) {
    Book.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: UUIDV4,
                primaryKey: true
            },
            BookName: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            BookDescription: {
                type: DataTypes.TEXT,
                allowNull: false
            },
            PublishDate: {
                type: DataTypes.DATE,
                allowNull: false
            },
            ImageURL: {type: DataTypes.STRING},
            IsLikedBy: {type: DataTypes.INTEGER, defaultValue: 0},
            BookReviewsIDs: {type: DataTypes.JSON},
            CommentsIDs: {type: DataTypes.JSON},
            BookGenresIDs: {type: DataTypes.UUID},
            BookAuthorsIDs: {type: DataTypes.UUID},
            createdAt: DataTypes.DATE,
            updatedAt: DataTypes.DATE,
        },
        {
            sequelize,
            modelName: "Book"
        }
    )
    return Book;
}