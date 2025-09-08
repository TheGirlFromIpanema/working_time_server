import {HttpError} from "../errorHandler/HttpError.js";
import {EmplStatus, Roles} from "./workServTypes.js";
import {Employee, EmployeeDto} from "../model/Employee.js";
import bcrypt from "bcryptjs";
import {v4 as uuidv4} from 'uuid';
import {CrewShift} from "../model/Shift.js";
import {EmployeeModel} from "../model/EmployeeMongooseModel.js";


function generateTabNumber() {
    return uuidv4();
}

export function getRole(role: string) {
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
        status: EmplStatus.WORKING,
        tab_num: generateTabNumber(),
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
        status: EmplStatus.FIRED,
        tab_num: empl.tab_num
    }
}

export const getRandomNumber = (start:number, finish:number) => {
    return Math.trunc(Math.random() * (finish - start) + start);
}

export const findTheLastShift = (shifts: CrewShift[]) => {
    if (!shifts.length) return null;

    const now = Date.now();

    return shifts.reduce((closest, current) => {
        const closestTime = closest.finishShift ?? closest.startShift;
        const currentTime = current.finishShift ?? current.startShift;

        const diffClosest = Math.abs(now - closestTime);
        const diffCurrent = Math.abs(now - currentTime);

        return diffCurrent < diffClosest ? current : closest;
    });
}

export const findEmployee = async (tab_num:string) => {
    const crew = await EmployeeModel.find({tab_num});
    if (crew.length === 0)
        return null;
    return crew;
}

export const closeShift = (shift: CrewShift) => {
    shift.finishShift = new Date().getTime();
    shift.shiftDuration = (shift.finishShift - shift.startShift) / 3600000;
    shift.monthHours = shift.monthHours + shift.shiftDuration;
    return shift;
}

export const findShiftByDate = (date: number, shifts: CrewShift[]): CrewShift | null => {
    return shifts.find(shift => {
        const start = shift.startShift;
        const finish = shift.finishShift ?? Infinity;
        return start <= date && date <= finish;
    }) || null;
};