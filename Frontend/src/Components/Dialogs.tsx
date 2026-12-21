import Overlay from "./Overlay"
import Popup from "./Popup"
import type { PopupProps } from "./Popup"

export default function PopupDialog(props: { popup: PopupProps, children: React.ReactNode }) {
    return (
        <Overlay onClose={props.popup.onClose}>
            <Popup popup={props.popup}>{props.children}</Popup>
        </Overlay>
    )
}

export function FormDialog(props: { title: string, onClose: () => void, children: React.ReactNode }) {
    return (
        <PopupDialog popup={props}>
            <h2>{props.title}</h2>
            {props.children}
        </PopupDialog>
    )
}

export function FormPopup(props: { onClose: () => void, onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void, children: React.ReactNode }) {
    return (
        <Popup popup={props}>
            <form onSubmit={props.onSubmit}>
                {props.children}
            </form>
        </Popup>
    )
}
