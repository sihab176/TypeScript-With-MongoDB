
import UpdateTodoForm from "../_components/UpdateTodoForm";

const page = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;
  // console.log("updated id", id);

  return (
    <div>
      <UpdateTodoForm id={id} />
    </div>
  );
};

export default page;
