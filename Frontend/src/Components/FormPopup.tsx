import PopupDialog from "./Popup"
import styles from "../CSS/Popup.module.css"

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

                <FormFooter text={props.buttonText} />
            </form>
        </PopupDialog>
    )
}

function FormFooter(props: {text: string}) {
    return (
        <div className={styles.formFooter}>
            <PopupButton>{props.text}</PopupButton>
        </div>
    )
}

function PopupButton(props: {children: React.ReactNode}) {
    return (
        <button type="submit" className={styles.popupButton}>
            {props.children}
        </button>
    )
}
