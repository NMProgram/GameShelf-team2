import { Route, Routes } from "react-router"
import Game from "./Games/GamePage.tsx"
import GameListing from "./Games/GameListing.tsx"

function App() {
	return (
		<Routes>
			<Route path="/">
				<Route path="games" element={<GameListing />}/>
				<Route path="games/:name" element={<Game/>}/>
			</Route>
		</Routes>
	)
}

export default App
