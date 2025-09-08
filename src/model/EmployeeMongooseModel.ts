import * as mongoose from "mongoose";
import {Roles} from "../utils/workServTypes.js";


const employeeMongoSchema = new mongoose.Schema({
    _id: {type: String, length: 9, required: true},
    firstName: {type: String, required: true},
    lastName: {type: String, required: true},
    passHash: {type: String, required: true},
    role: {type: String, enum: Roles, required: true},
    hireDate: {type: String, required: true},
    status: {type: String, required: true},
    tab_num: {type: String, required: true},
});

const fireEmployeeMongoSchema = new mongoose.Schema({
    _id: {type: String, length: 9, required: true},
    firstName: {type: String, required: true},
    lastName: {type: String, required: true},
    role: {type: String, enum: Roles, required: true},
    hireDate: {type: String, required: true},
    fireDate: {type: String, required: true, default: null},
    status: {type: String, required: true},
    tab_num: {type: String, required: true},
});

export const EmployeeModel = mongoose.model('Employee', employeeMongoSchema, 'employee_collection')
export const FireEmployeeModel = mongoose.model('Fire_Employee', fireEmployeeMongoSchema, 'fired_employee_collection')