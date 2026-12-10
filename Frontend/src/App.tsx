import { Route, Routes } from "react-router"
import Game from "./Games/GamePage.tsx"
import GameListing from "./Games/GameListing.tsx"
import GameForm from "./Games/GameForm.tsx"
import FrontPage from "./Pages/Frontpage.tsx"
import HeaderNav from "./Pages/HeaderNav.tsx"
import NotFound from "./Pages/NotFound.tsx"
import Signup from './Pages/Signup';
import Login from './Pages/Login.tsx';
import "./CSS/index.css"
import MembersPage from "./Pages/MembersPage.tsx"

function App() {
	return (
		<Routes>
			<Route path="/" element={<HeaderNav />}>
				<Route index element={<FrontPage />} />
				<Route path="login" element={<Login />}/>
				<Route path="signup" element={<Signup />}/>
				<Route path="games" element={<GameListing />}/>
				<Route path="games/view/:name" element={<Game/>}/>
				<Route path="games/new" element={<GameForm/>}/>
				<Route path="*" element={<NotFound />}/>
				<Route path="games" element={<GameListing />}/>
				<Route path="games/:name" element={<Game/>}/>
				<Route path="members" element={<MembersPage/>}/>
			</Route>
		</Routes>
	)
}

export default App
