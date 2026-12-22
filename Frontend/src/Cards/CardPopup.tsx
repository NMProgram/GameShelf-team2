import { FormFooter } from "../Components/Footers"
import PopupDialog from "../Components/Popup"

export default function CardPopup(props: {
    title: string,
    buttons?: React.ReactNode,
    actionButtons?: React.ReactNode,
    error: string | null,
    onClose: () => void,
    children?: React.ReactNode
})

{
    return (
        <PopupDialog popup={props}>
            <h2>{props.title}</h2>
            {props.children}

            {props.buttons && <FormFooter error={props.error}>{props.buttons}</FormFooter>}
        </PopupDialog>
    )
}
