
"use client"
import { useEffect, useState } from "react";
import styles from "./page.module.css";

export default function UsersClient(){
    const [users,setUsers] = useState([]);
    const [loading,setLoading] = useState(true);
    const [error,setError] = useState("");

    useEffect(()=>{
        async function fetchUsers(){
            try{
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            if(!response.ok) throw new Error("Failed to load users");
            const data = await response.json();
            setUsers(data);
            }catch(err){
                setError("Failed to load users");
                if(err instanceof Error)
                    setError(`Failed to load users ${err.message}`)
            }finally{
                setLoading(false);
            }
        }
        fetchUsers();
    }, []);
    if(loading)return(<div>Loading...</div>);
    if(error) return(<div>{error}</div>);

    return(
        <div className={styles.userdata}>
            {users.map(user => (
                <div key={user.id}>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                </div>
            ))}
        </div>
    );
}