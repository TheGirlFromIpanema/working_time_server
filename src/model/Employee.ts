import {Roles} from "../utils/workServTypes.js";

export type EmployeeDto = {
    firstName: string,
    lastName: string,
    password: string,
    id: string,
}

export type Employee = {
    _id: string,
    firstName: string,
    lastName: string,
    passHash: string,
    role: Roles,
    hireDate: string,
    wagePerHour: number,
}

export type SavedFiredEmployee = {
    _id: string,
    firstName: string,
    lastName: string,
    role: Roles,
    hireDate: string,
    fireDate: string,
    wagePerHour: number,
}