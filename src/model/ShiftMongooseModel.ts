import mongoose from "mongoose";


const shiftMongoSchema = new mongoose.Schema({
    _id: {type: Number, required: true},
    startShift: {type: Number, required: true},
    finishShift: {type: Number, default: null},
    tab_num: {type: String, required: true},
    shiftDuration: {type: Number, required: true, default: 0},
    breaks: {type: Number, required: true, default: 0},
    correct: {type: String, default: null},
    monthHours: {type: Number, required: true, default: 0},
});

export const ShiftModel = mongoose.model('Shift', shiftMongoSchema, 'shift_collection');