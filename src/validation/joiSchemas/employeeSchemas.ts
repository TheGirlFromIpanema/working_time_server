import Joi from 'joi'


export const EmployeeDtoSchema = Joi.object({
    id:Joi.string().required(),
    firstName: Joi.string().min(1).required(),
    lastName: Joi.string().required(),
    password: Joi.string().alphanum().min(8).required(),
})

export const ChangePassDtoSchema = Joi.object({
    id:Joi.string().required(),
    // oldPassword: Joi.string().alphanum().min(8).required(),
    newPassword: Joi.string().alphanum().min(8).required(),
})

export const ChangeRoleSchema = Joi.object({
    role: Joi.string().alphanum().required(),
})

export const IdQuerySchema = Joi.object({
    id:Joi.string().required(),
})