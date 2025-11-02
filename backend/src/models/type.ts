import { ObjectId } from "mongodb";

export type User = { _id: ObjectId; uuid: string; username: string; password: string };
