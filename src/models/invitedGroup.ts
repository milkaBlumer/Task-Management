import { User } from "./user";

export interface InvitedGroup{
    id: number;
    groupName: string;
    user?: User;

}