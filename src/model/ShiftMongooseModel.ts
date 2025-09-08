import mongoose from "mongoose";


const shiftMongoSchema = new mongoose.Schema({
    _id: {type: Number, length: 9, required: true},
    startShift: {type: Number, required: true},
    finishShift: {type: Number, required: true, default: null},
    table_num: {type: String, required: true},
    shiftDuration: {type: Number, required: true, default: 0},
    breaks: {type: Number, required: true, default: 0},
    correct: {type: String, required: true, default: null},
    monthHours: {type: Number, required: true, default: 0},
});

export const ShiftModel = mongoose.model('Shift', shiftMongoSchema, 'shift_collection');