import { useNavigate } from "react-router"

export default function NavButton(props: { to: string, children: React.ReactNode }) {
    const navigate = useNavigate();
    return (
        <button onClick={() => navigate(props.to)} className="nav">
            {props.children}
        </button>
    )
}
