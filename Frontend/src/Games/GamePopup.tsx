import useLoad from "../Hooks/useLoad";
import { useState } from "react";
import { useAuth } from "../Hooks/useAuth";

import GameForm from "./GameForm"
import * as gameAPI from "../API/games"

import { CloseButton, EditButton } from "../Components/Buttons";

import PopupDialog from "../Components/Popup"
import CardPopup from "../Cards/CardPopup"
import type { Game } from "../Types/Game";

export function GamePopup({ gameName, reloadState, onDelete, onClose }: { gameName: string, reloadState: [number, () => void], onDelete: () => void, onClose: () => void }) {
    const { user } = useAuth()
    const [reloadCount, refresh] = reloadState;
    const [runtimeError, setRuntimeError] = useState<string | null>(null);
    const [editing, setEditing] = useState(false)

    const isAdmin = user?.role.name === "Admin"

    const {
        value: game,
        error,
    } = useLoad<Game | null>(() => gameAPI.getByName(gameName), [gameName, reloadCount])

    if (error) {
        return (
            <PopupDialog popup={{ onClose }}>
                <p>{error}</p>
            </PopupDialog>
        )
    }

    if (!game) {
        return (
            <PopupDialog popup={{ onClose }}>
                <p>{"Loading session..."}</p>
            </PopupDialog>
        )
    }

    function handleDelete() {
        gameAPI.deleteGame(gameName)
            .then(() => {
                refresh();
                onDelete();
                onClose();
            })
            .catch(reason => setRuntimeError(reason instanceof Error ? reason.message : "Failed to delete game"))
    }

    if (editing) {
        return (
            <GameForm
                current={game}
                onClose={() => setEditing(false)}
                onSaved={() => {
                    setEditing(false)
                    refresh()
                }}
            />
        )
    }

    const actions = isAdmin && (
        <>
            <EditButton onClick={() => setEditing(true)} />
            <CloseButton onClick={handleDelete}>🗑️</CloseButton>
        </>
    )

    return (
        <CardPopup
            title={game.name}
            buttons={null}
            actionButtons={actions}
            error={runtimeError}
            onClose={onClose}
        >
            <h3>Released In</h3>
            <p>{game.releaseYear}</p>

            <h3>Description</h3>
            <p>{game.description}</p>

            <h3>Player Count</h3>
            <p>{game.minPlayers} - {game.maxPlayers}</p>
        </CardPopup>
    )
}
