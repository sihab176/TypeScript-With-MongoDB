"use client";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import Card from "./Card";
import { Todo } from "@/types/todo";

interface CardSectionProps{
  pageUpdate: boolean;
  setPageUpdate: Dispatch<SetStateAction<boolean>>
}
const CardSection = ({pageUpdate,setPageUpdate}:CardSectionProps) => {
  // const [pageUpdate, setPageUpdate] = useState<boolean>(false);

  const [todoData, setTodoData] = useState<Todo[]>([]);
  useEffect(() => {
    const getFunc = async () => {
      const res = await fetch("/api/todos");
      const data = await res.json();
      setTodoData(data);
      //   console.log(data);
    };
    getFunc();
  }, [pageUpdate]);

  return (
    <div className="gap-20 grid md:grid-cols-3 grid-cols-1 mt-10">
      {todoData.map((todo) => (
        <Card
          key={todo._id}
          todoData={todo}
          pageUpdate={pageUpdate}
          setPageUpdate={setPageUpdate}
        />
      ))}
    </div>
  );
};

export default CardSection;
