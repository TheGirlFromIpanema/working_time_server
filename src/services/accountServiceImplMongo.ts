import {AccountingService} from "./accountService.js";
import {Employee, EmployeeDto, SavedFiredEmployee} from "../model/Employee.js";
import {EmployeeModel, FireEmployeeModel} from "../model/EmployeeMongooseModel.js";
import {HttpError} from "../errorHandler/HttpError.js";
import bcrypt from "bcryptjs";
import {convertEmployeeToFireEmployee} from "../utils/tools.js";

export class AccountServiceImplMongo implements AccountingService {


    async changePassword(empId: string, newPassword: string): Promise<void> {
        const account = await EmployeeModel.findById(empId);
        if (!account) throw new HttpError(404, "Employee not found");
        const newHash = bcrypt.hashSync(newPassword, 10);
        account.passHash = newHash;
        await account.save();
    }

    async fireEmployee(empId: string): Promise<SavedFiredEmployee> {
        const account = await EmployeeModel.findByIdAndDelete(empId);
        if (!account) throw new HttpError(404, "Employee not found");
        const fireAccount = convertEmployeeToFireEmployee(account as unknown as Employee);
        const fireEmployee = new FireEmployeeModel(fireAccount);
        await fireEmployee.save();
        return (fireEmployee as unknown as SavedFiredEmployee);

    }

    async getAllEmployees(): Promise<SavedFiredEmployee[]> {
        const firedEmployees = await FireEmployeeModel.find().exec() as unknown as SavedFiredEmployee[];
        const actualEmployees = await EmployeeModel.find().exec() as unknown as SavedFiredEmployee[];
        const result = actualEmployees.concat(firedEmployees);
        return Promise.resolve(result);
    }

    async getEmployeeById(id: string): Promise<Employee> {
        let result = await EmployeeModel.findById(id);
        if (!result) {
            result = await FireEmployeeModel.findById(id);
            if (!result) throw new HttpError(404, "Employee not found");
        }
        return result as unknown as Employee;
    }

    async hireEmployee(employee: Employee): Promise<Employee> {
        const temp = await EmployeeModel.findById(employee._id);
        if (temp) throw new HttpError(409, "Employee already hired");
        const newEmployee = new EmployeeModel(employee as unknown as Employee);
        await newEmployee.save();
        return newEmployee as unknown as Employee;
    }

    async setRole(id: string, newRole: string): Promise<Employee> {
        const result =
            await EmployeeModel.findByIdAndUpdate(id, {role: newRole}, {new: true})
        if (!result) throw new HttpError(404, "Employee not found");
        return result as unknown as Employee;
    }

    async updateEmployee(empId: string, employee: EmployeeDto): Promise<Employee> {
        const result =
            await EmployeeModel.findByIdAndUpdate(empId,
                {
                    firstName: employee.firstName,
                    lastName: employee.lastName,
                }, {new: true})
        if (!result) throw new HttpError(404, "Employee not found");
        return result as unknown as Employee;
    }

    async getActualEmployees() {
        const result = await EmployeeModel.find().exec() as unknown as Employee[]
        return Promise.resolve(result);
    }

    async getFiredEmployees() {
        const result = await FireEmployeeModel.find().exec() as unknown as SavedFiredEmployee[]
        return Promise.resolve(result);
    }
}

export const accountServiceMongo = new AccountServiceImplMongo();