
import { Route, Routes } from "react-router"
import Game from "./Games/GamePage.tsx"
import GameListing from "./Games/GameListing.tsx"
import Signup from './Signup';
import Login from './Login';

function App() {
	return (
		<Routes>
			<Route path="/" element={<Login />}>
				<Route path="/signup" element={<Signup />}/>
				<Route path="games" element={<GameListing />}/>
				<Route path="games/:name" element={<Game/>}/>
			</Route>
		</Routes>
	)
}

export default App
