import { useState } from "react";

import type { GameSession } from "../Types/GameSession"

import { SessionPopup } from "../Sessions/SessionPopup"
import { SessionSignupPopup } from "../Sessions/SessionSignupPopup"
import { SessionFormPopup } from "../Sessions/SessionFormPopup"

import Page from "./Page";
import useLoad from "../Hooks/useLoad";
import { getAll } from "../API/gameSessions"

import Card from "../Cards/Card"
import CreateCard from "../Cards/CreateCard"
import CardListing from "../Cards/CardListing";
import { CardButton } from "../Components/Buttons";

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })
}

function SessionCard({ session, onOpen, onSignup }: { session: GameSession, onOpen: () => void, onSignup: () => void }) {
    const title = session.title;
    const aside = session.place;
    const footer: string = formatDate(session.startTime);

    return (
        <Card onOpen={onOpen} title={title} aside={aside} footer={footer}>
            <p>{session.confirmedSeats}/{session.seatCapacity}</p>
            <CardButton onClick={onSignup}>Sign Up</CardButton>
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
    } = useLoad<GameSession[]>(getAll, [reloadCount])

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
                <SessionPopup sessionId={selectedId} reloadState={[reloadCount, refreshPage]} onDelete={handleDelete} onClose={() => setSelectedId(null)} onSignup={() => openSignupPopup(selectedId)} />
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
