import {ShiftControlService} from "./shiftService.js";
import {CurrentCrewShift} from "../model/Shift.js";


export class ShiftServiceImplMongo implements ShiftControlService {
    break(tab_n: string, breakTime: number): Promise<void> {
        return Promise.resolve(undefined);
    }

    correctShift(tab_n_crew: string, tab_n_mng: string, start: number, finish: number, date: number): Promise<void> {
        return Promise.resolve(undefined);
    }

    finishShift(tab_n: string): Promise<{ tab_num: string; time: number }> {
        return Promise.resolve({tab_num: "", time: 0});
    }

    getCurrentShiftStaff(): Promise<CurrentCrewShift[]> {
        return Promise.resolve([]);
    }

    startShift(tab_n: string): Promise<{ tab_num: string; time: number }> {
        return Promise.resolve({tab_num: "", time: 0});
    }

}