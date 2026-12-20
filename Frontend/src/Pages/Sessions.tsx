import useLoad from "../Hooks/useLoad";
import { useState } from "react";
import * as gameSessionsAPI from "../API/gameSessions"
import type { GameSession } from "../Types/GameSession"
import Card from "../Components/Card"
import CreateCard from "../Components/CreateCard"
import { SessionPopup } from "../Sessions/SessionPopup"
import { SessionSignupPopup } from "../Sessions/SessionSignupPopup"
import { SessionFormPopup } from "../Sessions/SessionFormPopup"
import styles from "../CSS/Cards.module.css"

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })
}

function SessionCard({ session, onOpen, onSignup }: { session: GameSession, onOpen: () => void, onSignup: () => void }) {
    return (
        <Card title={session.title} description={session.place} onOpen={onOpen}>
            <CardBody>
                <p>{session.confirmedSeats}/{session.seatCapacity}</p>
                <CardButton text="Sign Up" onClick={onSignup} />
            </CardBody>
            <CardFooter text={formatDate(session.startTime)} />
        </Card>
    )
}

function CardBody(props: { children: React.ReactNode }) {
    return (
        <div className={styles.cardBody}>
            {props.children}
        </div>
    )
}

function CardButton(props: {text: string, onClick: () => void}) {
    return (
        <button className={styles.cardButton} onClick={e => { e.stopPropagation(); props.onClick() }}>
            {props.text}
        </button>
    )
}

function CardFooter(props: {text: string}) {
    return (
        <p className={styles.cardFooter}>{props.text}</p>
    )
}

function PageHeading(props: { header: string, sidebar: string }) {
    return (
        <div className={styles.pageHeading}>
            <h2>{props.header}</h2>
            <p>{props.sidebar}</p>
        </div>
    )
}

function CardListing<T>(props: { fallback: string, items: T[], toCard: (value: T) => React.ReactNode, children?: React.ReactNode }) {
    return (
        <article className={styles.cardListing}>
            {props.children}
            {props.items.length === 0 && <p>{props.fallback}</p>}
            {props.items.map(props.toCard)}
        </article>
    )
}

export default function Sessions() {
    const [selectedId, setSelectedId] = useState<string | null>(null)
    const [selectedSignupId, setSelectedSignupId] = useState<string | null>(null)
    const [showCreate, setShowCreate] = useState(false)
    const [reloadCount, setReloadCount] = useState(0)

    const {
        value: gameSessions,
        error,
        loading,
    } = useLoad<GameSession[]>(() => gameSessionsAPI.getAll(), [reloadCount])

    if (error) {
        return <p>{error}</p>
    }
    if (loading && !gameSessions) {
        return <p>{"Loading Sessions.."}</p>
    }

    function refreshPage() {
        setReloadCount(count => count + 1)
    }

    function handleCreated() {
        setShowCreate(false)
        refreshPage()
    }

    function handleDelete() {
        setSelectedId(null)
        refreshPage()
    }

    function openSignupPopup(id: string) {
        setSelectedId(null)
        setSelectedSignupId(id)
    }

    const toCard = (session: GameSession) => (
        <SessionCard
            key={session.id}
            session={session}
            onOpen={() => setSelectedId(session.id)}
            onSignup={() => setSelectedSignupId(session.id)}
        />
    )

    return (
        <>
            <PageHeading header="Sessions" sidebar="Date" />

            <CardListing fallback="No sessions yet" items={gameSessions ?? []} toCard={toCard}>
                <CreateCard title="New Session" buttonText="Create" onCreate={() => setShowCreate(true)} />
            </CardListing>

            {selectedId && (
                <SessionPopup sessionId={selectedId} onDelete={handleDelete} onClose={() => setSelectedId(null)} onSignup={() => openSignupPopup(selectedId)} onRemoveSignup={refreshPage} onUpdate={refreshPage} />
            )}

            {selectedSignupId && (
                <SessionSignupPopup sessionId={selectedSignupId} onClose={() => setSelectedSignupId(null)} onSignup={refreshPage} />
            )}

            {showCreate && (
                <SessionFormPopup onClose={() => setShowCreate(false)} onSaved={handleCreated} />
            )}
        </>
    )
}
