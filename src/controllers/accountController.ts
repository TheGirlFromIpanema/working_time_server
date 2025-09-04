import {Response, Request} from "express";
import {AuthRequest, Roles} from "../utils/workServTypes.js";
import {Employee, EmployeeDto} from "../model/Employee.js";
import {convertEmployeeDtoToEmployee, getRole} from "../utils/tools.js";
import {accountServiceMongo as accountService} from "../services/accountServiceImplMongo.js";
import {HttpError} from "../errorHandler/HttpError.js";

export let getActualEmployees = async (req: Request, res: Response) => {
    const accounts = await accountService.getActualEmployees();
    res.json(accounts);
}


export let getFiredEmployees = async (req: Request, res: Response) => {
    const accounts = await accountService.getFiredEmployees();
    res.json(accounts);
}


export const hireEmployee = async (req: Request, res: Response) => {
    const body = req.body;
    const employee: Employee = convertEmployeeDtoToEmployee(body as EmployeeDto);
    const result = await accountService.hireEmployee(employee);
    res.status(201).send(result);
}

export const fireEmployee = async (req: Request, res: Response) => {
    const id = req.query.id as string;
    const employee = await accountService.fireEmployee(id);
    res.json(employee);
}
export const updateEmployee = async (req: Request, res: Response) => {
    const body = req.body;
    const result = await accountService.updateEmployee(body.id, body);
    res.send(result);
}
export const changePassword = async (req: AuthRequest, res: Response) => {
    const {id, newPassword} = req.body;
    if (req.userId !== id)
        throw new HttpError(403, "You can modify only your own password");
    await accountService.changePassword(id, newPassword);
    res.send("Password changed")
}
export const getEmployeeById = async (req: Request, res: Response) => {
    const id = req.query.id as string;
    const account = await accountService.getEmployeeById(id);
    res.json(account);
}
export const getAllEmployees = async (req: Request, res: Response) => {
    const accounts = await accountService.getAllEmployees();
    res.json(accounts);
}
export const setRole = async (req: Request, res: Response) => {
    const id = req.query.id as string;
    const newRole = req.body.role;
    getRole(newRole);
    const readerWithNewRole = await accountService.setRole(id, newRole);
    res.json(readerWithNewRole)
}

