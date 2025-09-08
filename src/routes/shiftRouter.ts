import express from "express";
import {bodyValidation, queryValidation} from "../validation/bodyValidation.js";
import * as controller from "../controllers/shiftController.js";
import {
    breakSchema,
    correctShiftSchema,
    shiftSchema,
    tabNumQuerySchema
} from "../validation/joiSchemas/shiftSchemas.js";


export const shiftRouter = express.Router();


shiftRouter.post('/startShift',bodyValidation(shiftSchema),controller.startShift);
shiftRouter.post('/finishShift',bodyValidation(shiftSchema),controller.finishShift);
shiftRouter.post('/break',bodyValidation(breakSchema),controller.breakTime);
shiftRouter.patch('/correct',bodyValidation(correctShiftSchema),controller.correctShift);
shiftRouter.get('/',controller.getCurrentShiftStaff);
shiftRouter.get('/all',controller.getAllShifts);
shiftRouter.get('/byTableNum',queryValidation(tabNumQuerySchema),controller.getShiftsByTabNum);