import e from "express";

export interface AuthRequest extends e.Request{
    userId?:string,
    userName?:string,
    role?:Roles;
}

export enum Roles {
    CREW = 'crew',
    MNG = 'manager',
    HR = 'hr',
    SUP = 'supervisor'
}

export enum EmplStatus {
    WORKING = 'working',
    FIRED = 'fired',
    ON_VACATION = 'on_vacation',
}
