import {ObjectSchema} from 'joi'
import {Response, Request,NextFunction} from "express";
import {HttpError} from "../errorHandler/HttpError.js";


export const bodyValidation = (schema:ObjectSchema) =>
    (req:Request, res:Response, next:NextFunction) => {

        if(!req.body) throw new HttpError(400, "Body required")
        const {error} = schema.validate(req.body)
        if(error) throw new HttpError(400, error.message)
        next();
    }


export const queryValidation = (schema:ObjectSchema) =>
    (req:Request, res:Response, next:NextFunction) => {

        if(!req.query) throw new HttpError(400, "Query required")
        const {error} = schema.validate(req.query)
        if(error) throw new HttpError(400, error.message)
        next();
    }