
import { useState } from 'react'
import './App.css'
import {Routes, Route, Link} from 'react-router-dom';
import Signup from './Signup';
import Login from './Login';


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
	const [count, setCount] = useState(0)
	// const [game, setGame] = useState({
	// 	name: "",
	// 	publisher: "",
	// 	releaseDate: "0001/01/01",
	// 	playerCount: new Range(1, 2),
	// 	description: "Some description",
	// 	image: new Blob()
	// })


	return (
		<>


				
			<Routes>
				<Route path="/" element={<Login />}/>
				<Route path="/signup" element={<Signup />}/>
			</Routes>
		
		</>
		

	);
}

export default App
