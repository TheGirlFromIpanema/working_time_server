import express from "express";
import {bodyValidation} from "../validation/bodyValidation.js";
import * as controller from "../controllers/shiftController.js";
import {breakSchema, correctShiftSchema, shiftSchema} from "../validation/joiSchemas/shiftSchemas.js";


export const shiftRouter = express.Router();


shiftRouter.post('/startShift',bodyValidation(shiftSchema),controller.startShift);
shiftRouter.post('/finishShift',bodyValidation(shiftSchema),controller.finishShift);
shiftRouter.post('/break',bodyValidation(breakSchema),controller.breakTime);
shiftRouter.patch('/break',bodyValidation(correctShiftSchema),controller.correctShift);
shiftRouter.get('/break',controller.getCurrentShiftStaff);