import { Route, Routes } from "react-router"
import Game from "./Games/Game.tsx"

function App() {
	return (
		<Routes>
			<Route path="/">
				<Route path="games/:name" element={<Game/>}/>
			</Route>
		</Routes>
	)
}

export default App
