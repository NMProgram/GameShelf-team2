import { useEffect, useState } from "react";

export default function MembersPage(){
    const [members, setMembers] = useState(null);
    const [message, setMessage] = useState("");

    useEffect(() => {

        async function fetchMembers(){
            const response = await fetch("http://localhost:5048/api/members")

            const data = await response.json();

            setMembers(data);

        }
        fetchMembers();
    },[])



    return (
        <>
            <h1>Members</h1>
{/* 
            {members?.map(m => {<h3>m.Name</h3>})} */}
            <h3>{members?.map(m => m.Name)}</h3>
        </>
    )
}