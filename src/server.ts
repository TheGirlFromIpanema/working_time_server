import express from "express"
import {errorHandler} from "./errorHandler/errorHandler.ts";
import morgan from "morgan";
import * as fs from "node:fs";
import dotenv from "dotenv";
import {accountRouter} from "./routes/accountRouter.js";
import {configuration} from "./config/servConfig.js";
import {authenticate, skipRoutes} from "./middleware/authentication.js";
import {accountServiceMongo} from "./services/accountServiceImplMongo.js";
import {authorize, checkAccountById} from "./middleware/authorization.js";
import {Roles} from "./utils/workServTypes.js";
import {shiftRouter} from "./routes/shiftRouter.js";

export const launchServer = () => {
    //=====load environments======
    dotenv.config();

    const app = express();
    app.listen(configuration.port, () => console.log(`Server runs at http://localhost:${configuration.port}`));
    const logStream = fs.createWriteStream('logs.txt', {flags: "a"});
    //=========Middleware=============
    // app.use(authenticate(accountServiceMongo));
    // app.use(skipRoutes(configuration.skipRoutes));
    // app.use(authorize(configuration.pathRoles as Record<string, Roles[]>));
    // app.use(requestTimeLimit());
    app.use(express.json());
    // app.use(checkAccountById(configuration.checkIdRoutes));
    app.use(morgan("dev"));
    app.use(morgan("combined", { stream: logStream,
        skip: (req, res) =>
            (res.statusCode < 400 || res.statusCode === 403 || res.statusCode === 401), }));

    //=============Router=============
    app.use('/accounts', accountRouter)
    app.use('/shifts', shiftRouter);

    app.use((req, res) => {
        res.status(404).send("Page not found")
    })

    //=====ErrorHandler==========

    app.use(errorHandler)
}