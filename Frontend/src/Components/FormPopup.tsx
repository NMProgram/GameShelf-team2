import Popup from "./Popup"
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
        <Popup error={props.error} onClose={props.onClose}>
            <h2>{props.title}</h2>
            <form onSubmit={handleSubmit}>
                {props.children}

                <div className={styles.popupButtons}>
                    <button type="submit" className={styles.popupButton}>
                        {props.buttonText}
                    </button>
                </div>
            </form>
        </Popup>
    )
}