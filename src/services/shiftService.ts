import {CrewShift, CurrentCrewShift} from "../model/Shift.js";


export interface ShiftControlService {
    startShift: (tab_n: string) => Promise<{ tab_num:string, time:number }>;
    finishShift: (tab_n: string) => Promise<{ tab_num:string, time:number }>;
    breakTime: (tab_n: string, breakTime:number) => Promise<void>;
    correctShift: (tab_n_crew:string, tab_n_mng:string, start:number, finish:number, date:number) => Promise<void>;
    getCurrentShiftStaff: () => Promise<CurrentCrewShift[]>;
    getAllShifts: () => Promise<CrewShift[]>;
    getShiftsByTabNum: (tab_num:string) => Promise<CrewShift[]>;
}