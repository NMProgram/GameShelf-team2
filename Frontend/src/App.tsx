import { Route, Routes } from "react-router"
import Game from "./Games/GamePage.tsx"
import GameListing from "./Games/GameListing.tsx"
import GameForm from "./Games/GameForm.tsx"
import Sessions from './Pages/Sessions.tsx'
import FrontPage from "./Pages/Frontpage.tsx"
import HeaderNav from "./Pages/HeaderNav.tsx"
import NotFound from "./Pages/NotFound.tsx"
import Signup from './Pages/Signup';
import Login from './Pages/Login.tsx';
import "./CSS/index.css"
import TradesPage from "./Trades/TradeCard.tsx"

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
				<Route path="/sessions" element={<Sessions />} />
				<Route path="trades" element={<TradesPage />} />
				<Route path="*" element={<NotFound />}/>
			</Route>
		</Routes>
	)
}

export default App
