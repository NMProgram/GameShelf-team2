
import { useState } from 'react'
import './App.css'
import {Routes, Route, Link} from 'react-router-dom';
import Signup from './Signup';
import Login from './Login';




function App() {
	const [count, setCount] = useState(0)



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
