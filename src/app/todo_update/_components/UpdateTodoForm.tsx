"use client";
import { Todo } from "@/types/todo";
import { useRouter } from "next/navigation";

import React, { FormEvent, useEffect, useState } from "react";
import { json } from "stream/consumers";

const UpdateTodoForm = ({ id }: { id: string }) => {
  const [data, setData] = useState<Todo | null>(null);
  const router = useRouter();

  // get single todo data----------------------------->
  useEffect(() => {
    const resFunc = async () => {
      const res = await fetch(`/api/todos/${id}`, {
        method: "GET",
        headers: {
          "content-type": "application/json",
        },
      });
      const result = await res.json();
      console.log("result", result);
      setData(result);
    };
    resFunc();
  }, []);

  // handle update todo data-------------------------->
  const handleUpdate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const updatedData = {
      title: formData.get("title") as string,
      category: formData.get("category") as string,
      description: formData.get("description") as string,
    };
    const res = await fetch(`/api/todos/${id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });

    const result = await res.json();
    console.log(result);
    router.push("/");
    router.refresh();
  };
  return (
    <div>
      <div className="max-w-7xl mx-auto bg-slate-600 py-10 px-20 mt-3">
        <form
          onSubmit={handleUpdate}
          action=""
          className="flex flex-col  max-w-4xl mx-auto   gap-5"
        >
          <div className="flex gap-2 w-full">
            <input
              name="title"
              type="text"
              placeholder="Title"
              defaultValue={data?.title || ""}
              className="border bg-gray-300 py-1 px-2 flex-1"
            />
            <input
              name="category"
              type="category"
              placeholder="category"
              defaultValue={data?.category || ""}
              className="border bg-gray-300 py-1 px-2 flex-1"
            />
          </div>
          <textarea
            name="description"
            placeholder="Description"
            defaultValue={data?.description || ""}
            id=""
            className="border bg-gray-300 py-2 px-2"
          />
          <button
            className="bg-green-700 w-full px-4 py-1 rounded text-white  self-end text-nowrap"
            type="submit"
          >
            update Todo
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateTodoForm;
