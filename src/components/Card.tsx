"use client";
import { Todo } from "@/types/todo";
import Link from "next/link";
import { Dispatch, SetStateAction } from "react";

interface CardProps {
  todoData: Todo;
  pageUpdate: boolean;
  setPageUpdate: Dispatch<SetStateAction<boolean>>;
}

const Card = ({ todoData, pageUpdate, setPageUpdate }: CardProps) => {
  //TODO : HANDLE DELETE FUNCTION -------------->
  const handleDelete = async (id: string) => {
    console.log("id", id);
    const res = await fetch(`/api/todos/${id}`, {
      method: "DELETE",
    });
    const result = await res.json();
    console.log("resule", result);
    setPageUpdate(!pageUpdate);
  };

  return (
    <div>
      <div className="border p-10  bg-pink-800 ">
        <h1 className="text-3xl ">{todoData.title}</h1>
        <p className="text-green-600">{todoData.category}</p>
        <p className="text-gray-400 line-clamp-3 overflow-hidden whitespace-nowrap">
          {todoData.description}
        </p>
        <div className="flex justify-end gap-20 mt-3">
          <button
            onClick={() => handleDelete(todoData._id)}
            className="px-2 py-1 bg-red-500 rounded transition duration-75 hover:bg-red-600"
          >
            delete
          </button>
          <Link
            href={`/todo_update/${todoData._id}`}
            className="px-2 py-1 bg-green-500 rounded transition duration-75 hover:bg-green-600"
          >
            update
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Card;
