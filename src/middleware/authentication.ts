import {AccountingService} from "../services/accountService.js";
import {NextFunction, Request, Response} from "express";
import bcrypt from "bcryptjs";
import {HttpError} from "../errorHandler/HttpError.js";
import jwt, {JwtPayload} from "jsonwebtoken";
import {configuration} from "../config/servConfig.js";
import {AuthRequest, Roles} from "../utils/workServTypes.js";


const BASIC = "Basic ";
const BEARER = "Bearer"

async function getBasicAuth(authHeader: string, service: AccountingService, req: AuthRequest, res: Response) {

    const auth = Buffer.from(authHeader.substring(BASIC.length), "base64").toString("ascii");

    const [id, password] = auth.split(":");

    if (id == process.env.OWNER! && password === process.env.OWNER_PASS) {
        req.userId = "10000000";
        req.role = Roles.SUP;
    } else {
        try {
            const account = await service.getEmployeeById(id);
            if (bcrypt.compareSync(password, account.passHash)) {
                req.userId = account._id;
                req.userName = account.firstName;
                req.role = account.role;
                console.log("AUTHENTICATED")
            } else {
                console.log("NOT AUTHENTICATED")

            }
        } catch (e) {
            console.log("NOT AUTHENTICATED because Internal Http Errors")
        }
    }
}

function jwtAuth(authHeader: string, req: AuthRequest) {
    const token = authHeader.substring(BEARER.length);
    try {
        const payload = jwt.verify(token, configuration.jwt.secret) as JwtPayload;
        req.userId = payload.sub!;
        req.role = JSON.parse(payload.roles) as Roles;
        req.userName = "Anonymous"
    } catch (e) {
        console.log("reader not AUTHENTICATED by JWToken")
    }
}

export const authenticate = (service: AccountingService) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        const authHeader = req.header('Authorization');
        if (authHeader && authHeader.startsWith(BASIC))
            await getBasicAuth(authHeader, service, req, res);
        else if (authHeader && authHeader.startsWith(BEARER))
            jwtAuth(authHeader, req)
        next();
    }
}

export const skipRoutes = (skipRoutes: string[]) =>
    (req: AuthRequest, res: Response, next: NextFunction) => {
        const route = req.method + req.path
        if (!skipRoutes.includes(route) && !req.userId)
            throw new HttpError(401, "skipRoutes sent throw this error")
        next();
    }