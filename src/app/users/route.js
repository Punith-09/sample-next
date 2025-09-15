export const users = [
    {id:1,name:"Punith",age:23},
    {id:2,name:"Nithin",age:22},
    {id:3,name:"John",age:33},
    {id:4,name:"Alex",age:18}
]
export async function GET() {
    return Response.json(users);
}
export async function POST(request) {
    const user = await request.json();
    if (!user.name || !user.age) {
        return new Response(
            JSON.stringify({ error: "Name and age are required" }),
            { status: 400, headers: { "Content-Type": "application/json" } }
        );
    }
    const newUser = {
        id: users.length+1,
        name: user.name,
        age: parseInt(user.age, 10)
    }
    users.push(newUser);
    return new Response(JSON.stringify(newUser),{
        headers:{
            "Content-Type":"application/json"
        },
        status:201,
    })
}