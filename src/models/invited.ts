import { InvitedGroup } from "./invitedGroup";

export interface Invited{
    id: number;
    name: string;
    email: string;
    group: InvitedGroup
}