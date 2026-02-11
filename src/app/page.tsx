"use client"
import AddForm from "@/components/AddForm";
import CardSection from "@/components/CardSection";
import { useState } from "react";

export default function Home() {
  const [pageUpdate, setPageUpdate] = useState<boolean>(false);
  return (
    <section>
      <AddForm pageUpdate={pageUpdate} setPageUpdate={setPageUpdate}/>
      <CardSection pageUpdate={pageUpdate} setPageUpdate={setPageUpdate} />
    </section>
  );
}
