import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type AccessRequest = string;
export type User = string;
export type SessionToken = string;
export interface backendInterface {
    addAccessRequest(request: AccessRequest): Promise<void>;
    addApprovedUser(user: User): Promise<void>;
    getAccessRequests(): Promise<Array<AccessRequest>>;
    getApprovedUsers(): Promise<Array<User>>;
    registerSession(username: string, token: SessionToken): Promise<void>;
    removeAccessRequest(request: AccessRequest): Promise<void>;
    removeApprovedUser(user: User): Promise<void>;
    validateSession(username: string, token: SessionToken): Promise<boolean>;
}
