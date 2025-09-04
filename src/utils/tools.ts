import {HttpError} from "../errorHandler/HttpError.js";
import {Roles} from "./workServTypes.js";
import {Employee, EmployeeDto} from "../model/Employee.js";
import bcrypt from "bcryptjs";


export function getRole(role: string) {
    console.log(role);
    const employeeRole = Object.values(Roles).find(v => v === role)
    if (!employeeRole)
        throw new HttpError(400, "Wrong role");
    else
        return employeeRole;
}

export function convertEmployeeDtoToEmployee(dto: EmployeeDto) {
    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(dto.password, salt);

    return {
        _id: dto.id,
        firstName: dto.firstName,
        lastName: dto.lastName,
        passHash: hash,
        role: Roles.CREW,
        hireDate: new Date().toISOString(),
        wagePerHour: 40,
    }
}

export function convertEmployeeToFireEmployee(empl: Employee) {

    return {
        _id: empl._id,
        firstName: empl.firstName,
        lastName: empl.lastName,
        role: empl.role,
        hireDate: empl.hireDate,
        fireDate: new Date().toISOString(),
        wagePerHour: empl.wagePerHour,
    }
}