import {NextFunction} from "express";
import {HttpError} from "../errorHandler/HttpError.js";
import {AuthRequest, Roles} from "../utils/workServTypes.js";


export const authorize = (pathRoute: Record<string, Roles[]>) =>
    (req: AuthRequest, res: Response, next: NextFunction) => {
        const route = req.method + req.path
        const role = req.role;
        if (!role || pathRoute[route].includes(role))
            next();
        else throw new HttpError(403, "authorize block")
    }

export const checkAccountById = (checkPathId: string[]) => {
    return (req: AuthRequest, res: Response, next: NextFunction) => {
        const route = req.method + req.path;
        const role = req.role;
        if (!role || !checkPathId.includes(route) || req.role === Roles.HR || req.role === Roles.MNG ||
            (req.role! === Roles.CREW)
            && (req.body ? req.userId == req.body.id : req.userId == req.query.id))
            next();
        else throw new HttpError(403, "You can modify only your own account")
    }
}

