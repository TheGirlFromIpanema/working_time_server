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
    roles: Roles[],
    hireDate: string,
    wagePerHour: number,
}

export type SavedFiredEmployee = {
    _id: string,
    firstName: string,
    lastName: string,
    roles: Roles[],
    fireDate: string,
    wagePerHour: number,
}