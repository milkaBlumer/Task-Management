import { InvitedGroup } from "./invitedGroup"

export interface User{
    
    id: number
    firstName: string
    lastName: string
    email: string
    password: string
    
}

export interface LoginUser{
    email: string
    password: string
}

export interface UserWithInvited{
    
    id: number
    firstName: string
    lastName: string
    email: string
    password: string
    invitedGroup: InvitedGroup[]
    
}