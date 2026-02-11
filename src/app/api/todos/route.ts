import dbConnect from "@/lib/dbConnect";
import { Todo } from "@/types/todo";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { title, category, description } = body;

    // basic validation
    if (!title || !category || !description) {
      return NextResponse.json(
        { message: "All fields are required" },
        { status: 400 },
      );
    }
    const todoCollection = await dbConnect<Todo>("todos");
    const result = await todoCollection.insertOne(body);
    return NextResponse.json({ message: "added success fully", result });
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function GET(req: Request) {
  try {
    const todoCollection = await dbConnect<Todo>("todos");
    const result = await todoCollection.find().sort({ createdAt: -1 }).toArray();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
