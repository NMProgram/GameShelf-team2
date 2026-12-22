import { Route, Routes, Outlet } from "react-router"
import Games from "./Pages/Games.tsx"
import Sessions from './Pages/Sessions.tsx'
import FrontPage from "./Pages/Frontpage.tsx"
import NotFound from "./Pages/NotFound.tsx"
import Signup from './Pages/Signup';
import Login from './Pages/Login.tsx';
import "./CSS/index.css"
import Trades from "./Pages/Trades.tsx"
import GamePage from "./Pages/GamePage.tsx"
import { NavHeader } from "./Components/Headers.tsx"

function PageLayout() {
    return (
        <>
            <NavHeader />
            <main>
                <Outlet />
            </main>
        </>
    )
}

export default function App() {
	return (
		<Routes>
			<Route path="/" element={<PageLayout />}>
				<Route index element={<FrontPage />} />
				<Route path="login" element={<Login />}/>
				<Route path="signup" element={<Signup />}/>
				<Route path="games" element={<Games />}/>
				<Route path="games/view/:name" element={<GamePage />}/>
				<Route path="sessions" element={<Sessions />} />
				<Route path="trades" element={<Trades />} />
				<Route path="*" element={<NotFound />}/>
			</Route>
		</Routes>
	)
}
