import { Outlet, NavLink } from "react-router-dom";

function App() {
    return (
        <>
            <nav className="bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-6 py-4 flex gap-8">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive
                                ? "text-white font-bold text-lg border-b-2 border-white pb-1"
                                : "text-white hover:text-purple-100 transition-colors font-semibold"
                        }
                    >
                        Home
                    </NavLink>
                    <NavLink
                        to="/messages"
                        className={({ isActive }) =>
                            isActive
                                ? "text-white font-bold text-lg border-b-2 border-white pb-1"
                                : "text-white hover:text-purple-100 transition-colors font-semibold"
                        }
                    >
                        Messages
                    </NavLink>
                </div>
            </nav>
            <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
                <Outlet />
            </main>
        </>
    );
}

export default App;
