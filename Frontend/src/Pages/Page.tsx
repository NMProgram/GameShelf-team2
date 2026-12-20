import PageHeading from "./PageHeading"

export default function Page(props: {header: string, sidebar?: string, children: React.ReactNode}) {
    return (
        <article>
            <PageHeading header={props.header} sidebar={props.sidebar ?? ""} />
            {props.children}
        </article>
    )
}
