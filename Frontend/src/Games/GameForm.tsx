import React, { useState } from "react"
import styles from "./GameForm.module.css";

type Input = {
    label: string,
    type: string,
    value: string,
    onChange: React.ChangeEventHandler<HTMLInputElement>
}

function InputLabel(prop: Input)
{
    return (
        <label id={prop.label}>
            {prop.label}
            <input
                type={prop.type}
                id={prop.label}
                value={prop.value}
                onChange={prop.onChange}
            />
        </label>
    )
}


export default function GameForm() {
    const [title, setTitle] = useState<string>("");

    function handleSubmit(event: React.SubmitEvent)
    {
        event.preventDefault()
        console.log(title)
    }

    return (
        <div className={styles.gameForm}>
            <h1>Add Game</h1>
            <form onSubmit={handleSubmit}>
                <InputLabel
                    label="Title: "
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}
