import { useEffect, useState } from "react";
import './Sessions.css'

function SessionCard() {
    return (
        <div className="session-card">
            <h2>Catan Night</h2>
            <p>Room 103</p>

            <div className="session-card-footer">
                <span className="session-card-seats">
                    <p>0/4</p>
                </span>
                <button className="session-card-signup">
                    Sign Up
                </button>
            </div>
            <p>24 September</p>
        </div>
    )
}

export function Sessions() {
    return (
        <main className="sessions-main">
            <div className="sessions-heading">
                <h2>Sessions</h2>
                <p>Date</p>
            </div>

            <SessionCard></SessionCard>
        </main>
    )
}
