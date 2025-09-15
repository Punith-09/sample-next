import { users } from "../route";

export async function GET(request,{ params }){
    const {id} =  params;
    const user = users.find((user)=>user.id===parseInt(id));
    return Response.json(user);
}

export async function PUT(request, { params }) {
  const { id } = params;
  const body = await request.json();

  const index = users.findIndex((u) => u.id === parseInt(id, 10));
  if (index === -1) {
    return new Response(
      JSON.stringify({ error: "User not found" }),
      { status: 404, headers: { "Content-Type": "application/json" } }
    );
  }

  
  users[index] = {
    ...users[index],
    name: body.name || users[index].name,
    age: body.age ? parseInt(body.age, 10) : users[index].age,
  };

  return Response.json(users[index]);
}


export async function DELETE(request, { params }) {
  const { id } = params;
  const index = users.findIndex((u) => u.id === parseInt(id, 10));
  if (index === -1) {
    return new Response(
      JSON.stringify({ error: "User not found" }),
      { status: 404, headers: { "Content-Type": "application/json" } }
    );
  }

  const deletedUser = users.splice(index, 1); 
  return Response.json(deletedUser[0]); 
}