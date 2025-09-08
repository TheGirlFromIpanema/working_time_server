import Joi from 'joi'


export const shiftSchema = Joi.object({
    tub_num:Joi.string().required(),
})

export const breakSchema = Joi.object({
    tub_num:Joi.string().required(),
    breakTime:Joi.number().required(),
})

export const correctShiftSchema = Joi.object({
    tub_num_crew:Joi.string().required(),
    tub_num_mng:Joi.string().required(),
    start:Joi.number().required(),
    finish:Joi.number().required(),
    date:Joi.number().required(),
})