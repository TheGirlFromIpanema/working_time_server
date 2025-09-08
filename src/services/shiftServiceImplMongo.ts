import {ShiftControlService} from "./shiftService.js";
import {CrewShift, CurrentCrewShift} from "../model/Shift.js";
import {ShiftModel} from "../model/ShiftMongooseModel.js";
import {HttpError} from "../errorHandler/HttpError.js";
import {closeShift, findEmployee, findShiftByDate, findTheLastShift, getRandomNumber} from "../utils/tools.js";
import {configuration} from "../config/servConfig.js";
import {Roles} from "../utils/workServTypes.ts";


export class ShiftServiceImplMongo implements ShiftControlService {


    async breakTime(tab_n: string, breakTime: number): Promise<void> {
        if (!await findEmployee(tab_n)) throw new HttpError(404, `Could not find employee`);
        const shift = await ShiftModel.find({finishShift: null, tab_num: tab_n});
        if (shift.length === 0) throw new HttpError(404, `Employee is not on shift`);
        shift[0].breaks = shift[0].breaks + breakTime;
        await shift[0].save();
    }

    async correctShift(tab_n_crew: string, tab_n_mng: string, start: number, finish: number, date: number): Promise<void> {
        if (!await findEmployee(tab_n_crew)) throw new HttpError(404, `Could not find employee`);
        const manager = await findEmployee(tab_n_mng);
        if (!manager) throw new HttpError(404, `Could not find manager`);
        if (manager[0].role === Roles.CREW) throw new HttpError(403, `this employee can't correct shifts`);
        const shifts = await ShiftModel.find({tab_num: tab_n_crew});
        if (shifts.length === 0) throw new HttpError(404, `Could not find employee shifts`);
        const shiftForCorrect = findShiftByDate(date, shifts);
        if (!shiftForCorrect) throw new HttpError(404, `Could not find shift at this date`);
        const correctMonthHours = (finish - start) / 3600000 - shiftForCorrect.shiftDuration ;
        const lastShift = findTheLastShift(shifts);
        await ShiftModel.findByIdAndUpdate(
            {_id: shiftForCorrect._id},
            {
                $set: {
                    startShift: start,
                    finishShift: finish,
                    correct: tab_n_mng,
                    shiftDuration: (finish - start) / 3600000,
                }
            }
        );
        await ShiftModel.findByIdAndUpdate(
            {_id: lastShift!._id},
            {
                $set: {
                    monthHours: lastShift?.monthHours! + correctMonthHours
                }
            }
        );
    }

    async finishShift(tab_n: string): Promise<{ tab_num: string; time: number }> {
        if (!await findEmployee(tab_n)) throw new HttpError(404, `Could not find employee`);
        const shift = await ShiftModel.find({finishShift: null, tab_num: tab_n});
        if (shift.length === 0) throw new HttpError(404, `Employee is not on shift`);
        shift.map((sh) => closeShift(sh));
        shift.map((sh) => sh.save());

        return {tab_num: tab_n, time: shift[0].shiftDuration};
    }

    async getCurrentShiftStaff(): Promise<CurrentCrewShift[]> {
        const result = await ShiftModel.find({finishShift: null})
        return result as CurrentCrewShift[];
    }

    async startShift(tab_n: string): Promise<{ tab_num: string; time: number }> {
        if (!await findEmployee(tab_n)) throw new HttpError(404, `Could not find employee`);
        const history = await ShiftModel.find({tab_num: tab_n});
        const lastShift = history ? findTheLastShift(history) : null;

        if (lastShift && !lastShift?.finishShift)
            throw new HttpError(404, `Employee already on shift`);
        if (lastShift) {
            const rest = (new Date().getTime() - lastShift.finishShift!) / 3600000;
            if (rest < configuration.restTime) throw new HttpError(401, 'Employee did not rest enough time');
        }
        // I don't know how to send a message without replace return to tab_num, time and monthTime
        if (lastShift && lastShift?.monthHours > configuration.maxMonthlyWorkTime)
            console.log("Employee worked too much in this month")
        const newShift = new ShiftModel(
            {
                _id: getRandomNumber(1000, 100000),
                startShift: new Date().getTime(),
                finishShift: null,
                tab_num: tab_n,
                shiftDuration: 0,
                breaks: 0,
                correct: null,
                monthHours: lastShift ? lastShift.monthHours : 0
            });
        await newShift.save();
        return {tab_num: tab_n, time: newShift.startShift};
    }

    async getAllShifts() {
        const result = await ShiftModel.find().exec();
        return result as CrewShift[];
    }

    async getShiftsByTabNum(tab_num:string) {
        const result = await ShiftModel.find({tab_num});
        return result as CrewShift[];
    }
}

export const shiftServiceMongo = new ShiftServiceImplMongo();