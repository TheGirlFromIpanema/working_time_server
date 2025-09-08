import Joi from 'joi'


export const shiftSchema = Joi.object({
    tab_num:Joi.string().required(),
})

export const breakSchema = Joi.object({
    tab_num:Joi.string().required(),
    breakTime:Joi.number().required(),
})

export const correctShiftSchema = Joi.object({
    tab_num_crew:Joi.string().required(),
    tab_num_mng:Joi.string().required(),
    start:Joi.number().required(),
    finish:Joi.number().required(),
    date:Joi.number().required(),
})

export const tabNumQuerySchema = Joi.object({
    tab_num:Joi.string().required(),
})