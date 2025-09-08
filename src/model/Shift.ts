export type CrewShift = {
    _id: number,
    startShift: number,
    finishShift: number | null,
    tab_num: string,
    shiftDuration: number,
    breaks: number,
    correct: string | null,
    monthHours: number
}

export type CurrentCrewShift = {
    _id: number,
    startShift: number,
    tab_num: string,
    breaks: number,
    monthHours: number
}
