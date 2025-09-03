import express from "express"
import {errorHandler} from "./errorHandler/errorHandler.ts";
import morgan from "morgan";
import * as fs from "node:fs";
import dotenv from "dotenv";
import {accountRouter} from "./routes/accountRouter.js";
import {configuration} from "./config/servConfig.js";

export const launchServer = () => {
    //=====load environments======
    dotenv.config();

    const app = express();
    app.listen(configuration.port, () => console.log(`Server runs at http://localhost:${configuration.port}`));
    const logStream = fs.createWriteStream('logs.txt', {flags: "a"});
    //=========Middleware=============
    // app.use(authenticate(accountServiceMongo));
    // app.use(skipRoutes(configuration.skipRoutes));
    // app.use(authorize());
    // app.use(requestTimeLimit());
    app.use(express.json());
    // app.use(checkAccountById(configuration.checkIdRoutes));
    app.use(morgan("dev"));
    app.use(morgan('combined', {stream: logStream}));

    //=============Router=============
    app.use('/accounts', accountRouter)
    // app.use('/api', emplRouter);

    app.use((req, res) => {
        res.status(404).send("Page not found")
    })

    //=====ErrorHandler==========

    app.use(errorHandler)
}