import express from "express";
import {bodyValidation, queryValidation} from "../validation/bodyValidation.js";
import * as controller from '../controllers/accountController.js'
import {
    ChangePassDtoSchema,
    ChangeRoleSchema,
    EmployeeDtoSchema,
    IdQuerySchema
} from "../validation/joiSchemas/employeeSchemas.js";

export const accountRouter = express.Router();


accountRouter.post("/", bodyValidation(EmployeeDtoSchema),controller.hireEmployee);
accountRouter.delete('/', queryValidation(IdQuerySchema),controller.fireEmployee);
accountRouter.patch('/updateEmpl', bodyValidation(EmployeeDtoSchema), controller.updateEmployee);
accountRouter.patch('/password', bodyValidation(ChangePassDtoSchema), controller.changePassword);
accountRouter.get('/empl_id', queryValidation(IdQuerySchema),controller.getEmployeeById);
accountRouter.get('/firedEmpl', controller.getFiredEmployees);
accountRouter.get('/actualEmpl', controller.getActualEmployees);
accountRouter.get('/', controller.getAllEmployees);
accountRouter.put('/roles',bodyValidation(ChangeRoleSchema), queryValidation(IdQuerySchema),controller.setRole)