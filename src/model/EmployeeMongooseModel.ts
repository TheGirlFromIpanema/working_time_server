import * as mongoose from "mongoose";
import {Roles} from "../utils/workServTypes.js";


const employeeMongoSchema = new mongoose.Schema({
    _id: {type: Number, length: 9, required: true},
    firstName: {type: String, required: true},
    lastName: {type: String, required: true},
    passHash: {type: String, required: true},
    role: {type: String, enum: Roles, required: true},
    hireDate: {type: String, required: true},
    wagePerHour: {type: Number, required: true},
});

const fireEmployeeMongoSchema = new mongoose.Schema({
    _id: {type: Number, length: 9, required: true},
    firstName: {type: String, required: true},
    lastName: {type: String, required: true},
    role: {type: String, enum: Roles, required: true},
    hireDate: {type: String, required: true},
    fireDate: {type: String, required: true},
    wagePerHour: {type: Number, required: true},
});

export const EmployeeModel = mongoose.model('Employee', employeeMongoSchema, 'employee_collection')
export const FireEmployeeModel = mongoose.model('Fire_Employee', fireEmployeeMongoSchema, 'fired_employee_collection')