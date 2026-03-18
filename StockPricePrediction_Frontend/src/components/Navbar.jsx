import { Link } from "react-router-dom";

function Navbar() {
    
    return (
        <nav className="bg-white/10 backdrop-blur-md border-b border-white/20 px-6 py-4 flex justify-between items-center" >
            <h1 className="text-white font-bold text-xl" > Stock AI </h1>

            <div className="flex gap-6">
                <Link to="/predict" className="text-gray-200 hover:text-white font-medium">
                    Get Prediction
                </Link>

                <Link to="/historical" className="text-gray-200 hover:text-white font-medium">
                    View Historical Data
                </Link>

            </div>
        </nav>
    );
}

export default Navbar;