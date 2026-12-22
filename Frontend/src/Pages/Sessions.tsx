import useLoad from "../Hooks/useLoad";
import { useState } from "react";
import * as gameSessionsAPI from "../API/gameSessions"
import type { GameSession } from "../Types/GameSession"
import Card from "../Cards/Card"
import CreateCard from "../Cards/CreateCard"
import { SessionPopup } from "../Sessions/SessionPopup"
import { SessionSignupPopup } from "../Sessions/SessionSignupPopup"
import { SessionFormPopup } from "../Sessions/SessionFormPopup"
import Page from "./Page";
import CardListing from "../Cards/CardListing";
import CardBody from "../Cards/CardBody";
import { CardFooter } from "../Components/Footers";
import { CardButton } from "../Components/Buttons";
import { CardHeader } from "../Components/Headers"

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })
}

function SessionCard({ session, onOpen, onSignup }: { session: GameSession, onOpen: () => void, onSignup: () => void }) {
    return (
        <Card onOpen={onOpen}>
            <CardHeader title={session.title}>{session.place}</CardHeader>
            <CardBody>
                <p>{session.confirmedSeats}/{session.seatCapacity}</p>
                <CardButton onClick={onSignup}>Sign Up</CardButton>
            </CardBody>
            <CardFooter>{formatDate(session.startTime)}</CardFooter>
        </Card>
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
        <Page header="Sessions" sidebar="Date">
            <CardListing fallback="No sessions yet" items={gameSessions ?? []} toCard={toCard}>
                <CreateCard text="New Session" buttonText="Create" onClick={() => setShowCreate(true)} />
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
        </Page>
    )
}
