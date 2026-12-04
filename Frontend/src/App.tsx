import { Route, Routes } from "react-router"
import Game from "./Games/GamePage.tsx"
import GameListing from "./Games/GameListing.tsx"
import GameForm from "./Games/GameForm.tsx"
import "./CSS/index.css"

function App() {
	return (
		<Routes>
			<Route path="/">
				<Route path="games" element={<GameListing />}/>
				<Route path="games/view/:name" element={<Game/>}/>
				<Route path="games/new" element={<GameForm/>}/>
			</Route>
		</Routes>
	)
}

export default App
