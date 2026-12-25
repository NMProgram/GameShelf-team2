import PopupDialog from "./Popup"
import { PopupButton } from "./Buttons"
import type React from "react"
import { FormFooter } from "./Footers"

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

                <FormFooter error={props.error}>
                    <PopupButton onClick={() => { }}>{props.buttonText}</PopupButton>
                </FormFooter>
            </form>
        </PopupDialog>
    )
}
