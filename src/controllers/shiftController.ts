import {Request, Response} from "express";
import {shiftServiceMongo as shiftService} from "../services/shiftServiceImplMongo.js";

export const getShiftsByTabNum  = async (req: Request, res: Response) => {
    const result = await shiftService.getShiftsByTabNum(req.query.tab_num as string);
    res.send(result);
}


export const getAllShifts = async (req: Request, res: Response) => {
    const result = await shiftService.getAllShifts();
    res.send(result);
}


export const startShift = async (req: Request, res: Response) => {
    const result = await shiftService.startShift(req.body.tab_num);
    res.send(result);
}

export const finishShift = async (req: Request, res: Response) => {
    const result = await shiftService.finishShift(req.body.tab_num);
    res.send(result);
}

export const breakTime = async (req: Request, res: Response) => {
    const result = await shiftService.breakTime(req.body.tab_num, req.body.breakTime);
    res.send(result);
}

export const correctShift = async (req: Request, res: Response) => {
    const {tab_num_crew, tab_num_mng, start, finish, date} = req.body
    const result = await shiftService.correctShift(tab_num_crew, tab_num_mng, start, finish, date);
    res.send(result);
}

export const getCurrentShiftStaff = async (req: Request, res: Response) => {
    const result = await shiftService.getCurrentShiftStaff();
    res.send(result);
}