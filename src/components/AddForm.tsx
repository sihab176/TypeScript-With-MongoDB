"use client";
import { Dispatch, FormEvent, SetStateAction } from "react";

interface AddFormProps {
  pageUpdate: boolean;
  setPageUpdate: Dispatch<SetStateAction<boolean>>;
}

const AddForm = ({ pageUpdate, setPageUpdate }: AddFormProps) => {
  //TODO ; handle submit-------->
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title"),
      category: formData.get("category"),
      description: formData.get("description"),
    };
    console.log(data);
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    // console.log("result", result);
    setPageUpdate(!pageUpdate);
    form.reset();
    alert("Todo added successfully");
  };

  return (
    <div className="max-w-7xl mx-auto bg-slate-600 py-10 px-20 mt-3">
      <form
        onSubmit={handleSubmit}
        action=""
        className="flex flex-col  max-w-4xl mx-auto   gap-5"
      >
        <div className="flex gap-2 w-full">
          <input
            name="title"
            type="text"
            placeholder="Title"
            className="border bg-gray-300 py-1 px-2 flex-1"
          />
          <input
            name="category"
            type="category"
            placeholder="category"
            className="border bg-gray-300 py-1 px-2 flex-1"
          />
        </div>
        <textarea
          name="description"
          placeholder="Description"
          id=""
          className="border bg-gray-300 py-2 px-2"
        />
        <button
          className="bg-black px-4 py-1 rounded text-white w-28 self-end text-nowrap"
          type="submit"
        >
          Add Todo
        </button>
      </form>
    </div>
  );
};

export default AddForm;
