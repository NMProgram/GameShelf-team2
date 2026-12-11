import { useEffect, useState } from "react";
import styles from "../CSS/MembersPage.module.css";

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
            <h1 id={styles.titleM}>Members</h1>

            <div className={styles.members}>
                {members?.map(m => (<h3 className={styles.perMember} key={m.id}>{m.name}</h3>))}
            </div>
            {/* <h3>{members?.map(m => m.name)}</h3> */}
        </>
    )
}