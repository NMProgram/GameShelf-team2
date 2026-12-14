import Popup from "./Popup"
import styles from "../CSS/Popup.module.css"

export default function CardPopup(props: {
    title: string,
    buttonText?: string,
    onButtonClick?: () => void,
    onClose: () => void,
    children?: React.ReactNode
})

{
    return (
        <Popup onClose={props.onClose}>
            <h2>{props.title}</h2>
            {props.children}

            {props.buttonText && props.onButtonClick && (
                <button className={styles.popupButton} onClick={props.onButtonClick}>
                    {props.buttonText}
                </button>
            )}
        </Popup>
    )
}