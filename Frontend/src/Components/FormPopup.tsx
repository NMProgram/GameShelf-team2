import PopupDialog from "./Popup"
import styles from "../CSS/Popup.module.css"
import { PopupButton } from "./Buttons"
import type React from "react"

export default function FormPopup(props: {
    title: string,
    buttonText: string,
    error: string | null,
    onSubmit: () => void,
    onClose: () => void,
    children: React.ReactNode
}) 

{
    function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        props.onSubmit()
    }

    return (
        <PopupDialog popup={props}>
            <h2>{props.title}</h2>
            <form onSubmit={handleSubmit}>
                {props.children}

                <FormFooter>
                    <PopupButton onClick={() => { }}>{props.buttonText}</PopupButton>
                </FormFooter>
            </form>
        </PopupDialog>
    )
}

function FormFooter(props: {children: React.ReactNode}) {
    return (
        <div className={styles.formFooter}>
            {props.children}
        </div>
    )
}
