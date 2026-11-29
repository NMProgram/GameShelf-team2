import React, { useState, type ChangeEvent } from "react"
import * as genreAPI from "../API/genres";
import useFetch from "../Hooks/useFetch";
import type { Genre } from "../Types/Genre";

export default function GameForm() {
    const [name, setName] = useState<string | null>(null);
    const [pub, setPub] = useState<string | null>(null);
    const [release, setRelease] = useState<number>(1900);
    const [minPlayers, setMinPlayers] = useState<number>(1)
    const [maxPlayers, setMaxPlayers] = useState<number>(2)
    const [desc, setDesc] = useState<string | null>(null)
    const [img, setImg] = useState<File | undefined>(undefined);

    const [selectedGenres, setSelectedGenres] = useState<Genre[]>([])

    const { data: genres } = useFetch<Genre[]>(genreAPI.getAll, [])

    if (!genres)
    {
        return;
    }

    function handleAddGenre(event: ChangeEvent<HTMLSelectElement>)
    {
        if (!genres) return;
        const found = genres.filter(g => g.name === event.target.value)
        setSelectedGenres([...selectedGenres, ...found])
    }

    function handleRemoveGenre(event: ChangeEvent<HTMLSelectElement>)
    {
        if (!genres) return;
        const found = genres.filter(g => g.name === event.target.value)
        setSelectedGenres(selectedGenres.filter(g => g !== found[0]))
    }

    function handleFile(event: ChangeEvent<HTMLInputElement>)
    {
        if (event.target.files)
        {
            setImg(event.target.files[0])
        }
    }

    function handleSubmit(event: React.SubmitEvent)
    {
        event.preventDefault()
        if (!name || name.length > 30)
        {
            return;
        }
        if (!pub || pub.length > 256)
        {
            return;
        }
        if (release < 1900 || release > new Date().getFullYear())
        {
            return;
        }
        if (!selectedGenres)
        {
            return;
        }
        if (minPlayers <= 0)
        {
            return;
        }
        if (minPlayers > maxPlayers)
        {
            return;
        }
        if (desc && desc.length > 1000)
        {
            return;
        }

        console.log("Added game!")
    }

    return (
        <>
            <h1>Add a New Game</h1>
            <header>
                <h2>GameShelf</h2>

            </header>
            <form onSubmit={handleSubmit}>
                <label htmlFor="title">Game Title: </label>
                <input type="text" value={name ?? ""} placeholder="Lorem ipsum" id="title" onChange={(e) => setName(e.target.value)}/>
                <hr/>

                <label htmlFor="publish">Game Publisher: </label>
                <input type="text" value={pub ?? ""} placeholder="Ark et al." id="publish" onChange={(e) => setPub(e.target.value)}/>
                <hr/>

                <label htmlFor="release">Released in: </label>
                <input type="number" value={release} placeholder="1990" id="release" onChange={(e) => setRelease(Number(e.target.value))}/>
                <hr/>

                <label htmlFor="genres">Genres: {selectedGenres.map(g => g.name).join(', ')}</label>
                <select value={genres?.join(', ')} id="genres" onChange={handleAddGenre}>
                    <option value={0}>Add a Genre...</option> 
                    {(genres ?? []).filter(g => !selectedGenres.some(cur => cur.name === g.name)).map(g => <option key={g.name}>{g.name}</option>)}
                </select>

                <select value={genres?.join(', ')} onChange={handleRemoveGenre}>
                    <option value={0}>Remove a Genre...</option> 
                    {(genres ?? []).filter(g => !selectedGenres.every(cur => cur.name !== g.name)).map(g => <option key={g.name}>{g.name}</option>)}
                </select>
                <hr/>

                <label htmlFor="minPlayers">Minimum players: </label>
                <input type="number" value={minPlayers} placeholder="1" id="minPlayers" onChange={(e) => setMinPlayers(Number(e.target.value))}/>
                <hr/>

                <label htmlFor="maxPlayers">Maximum players: </label>
                <input type="number" value={maxPlayers} placeholder="2" id="maxPlayers" onChange={(e) => setMaxPlayers(Number(e.target.value))}/>
                <hr/>

                <label htmlFor="description">Description: </label>
                <input type="text" value={desc ?? ""} id="description" onChange={(e) => setDesc(e.target.value)}/>
                <hr/>

                <label htmlFor="image">Image: </label>
                <input type="file" id="image" accept="image/*" onChange={handleFile}/>
                <figure>
                    <img src={img ? URL.createObjectURL(img) : undefined}/>
                </figure>
                <hr/>

                <button type="submit">Click</button>
            </form>
        </>
    )
}
