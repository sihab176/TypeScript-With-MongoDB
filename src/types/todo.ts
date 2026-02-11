
import { Document } from "mongodb";

export interface Todo extends Document {
    title: string,
    description: string,
    category: string,
    createdAt: Date,
    updatedAt: Date,    
}