import { Navigate, Routes, Route, Link } from "react-router";
import { useState } from 'react'
import { Sessions } from './pages/Sessions.tsx'

import './App.css'


// type Game = {
// 	name: string,
// 	publisher: string,
// 	releaseDate: Date,
// 	playerCount: Range,
// 	description: string,
// 	image: Blob
// };

// class Range 
// {
// 	private min: number
// 	private max: number

// 	constructor(min: number, max: number)
// 	{
// 		this.min = min
// 		this.max = max
// 	}

// 	public isInRange(num: number)
// 	{
// 		return num >= this.min && num <= this.max
// 	}
// }


function App() {
	return (
		<Routes>
			<Route path="/sessions" element={<Sessions />} />
			<Route path="*" element={<p>Page not found</p>} />
		</Routes>
	)
}

export default App
