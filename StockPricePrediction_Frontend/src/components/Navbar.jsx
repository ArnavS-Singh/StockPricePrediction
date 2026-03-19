import { Link, NavLink } from "react-router-dom";

function Navbar() {
    
    return (
        <nav className="sticky top-0 z-50 bg-black/20 backdrop-blur-md shadow-lg shadow-black/20 px-8 py-4 flex justify-between items-center" >
            
            <h1 className="text-white font-bold text-xl" > Stock AI </h1>

            <div className="flex gap-6">
                
                <NavLink 
                    to="/predict" 
                    className={({ isActive }) =>
                        isActive ? "text-white font-semibold" : "text-gray-300 hover:text-white"
                    }
                >
                    Get Prediction
                </NavLink>

                <NavLink 
                    to="/historical" 
                    className={({ isActive }) =>
                        isActive ? "text-white font-semibold" : "text-gray-300 hover:text-white"
                    }
                >
                    View Historical Data
                </NavLink>

            </div>
        </nav>
    );
}

export default Navbar;