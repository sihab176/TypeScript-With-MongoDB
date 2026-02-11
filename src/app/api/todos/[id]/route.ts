import dbConnect from "@/lib/dbConnect";
import { Todo } from "@/types/todo";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  { params }: { params: { id: string } },
) {
  try {
    const { id } = await params;
    const todoCollection = await dbConnect<Todo>("todos");
    const result = await todoCollection.findOne({ _id: new ObjectId(id) });
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } },
) {
  try {
    const { id } = await params;
    console.log("api route id ", id);

    if (!id) {
      return NextResponse.json({ message: "invalid id" }, { status: 400 });
    }

    const todoCollection = await dbConnect<Todo>("todos");
    const result = await todoCollection.deleteOne({ _id: new ObjectId(id) });
    return NextResponse.json(
      { message: "Todo Deleted Successfully" },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function PUT(
  req: Request,
  { params }: { params: { id: string } },
) {
  try {
    const { id } = await params;
    const body = await req.json();
    // console.log("api route body ", body);
    const todoCollection = await dbConnect<Todo>("todos");
    const result = await todoCollection.updateOne(
      { _id: new ObjectId(id) },
      {
        $set: {
          title: body.title,
          category: body.category,
          description: body.description,
        },
      },
    );
    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
