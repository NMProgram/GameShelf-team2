import { PageHeader } from "../Components/Headers"

export default function Page(props: {header: string, sidebar?: string, children: React.ReactNode}) {
    return (
        <article>
            <PageHeader header={props.header} sidebar={props.sidebar ?? ""} />
            {props.children}
        </article>
    )
}
