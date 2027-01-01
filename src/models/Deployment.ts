import type {BaseModel} from "./BaseModel.ts";


export interface Deployment extends BaseModel {
    name: string;
    description: string;
    url: string;
    status: "running" | "pending" | "warning" | "stopped";
}