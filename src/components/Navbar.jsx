import D from "../assets/D.png"
import L from "../assets/L.png"

export default function Navbar(){
    return (
        <nav className="fixed w-full px-8 py-4 top-0 z-50 bg-black">
            <div className="flex justify-between items-center max-w-7xl mx-auto">
                <div className="flex">
                    <img src={D} height="100px" width="100px"/>
                    <img src={L} height="100px" width="100px"/>
                </div>
                <ul className="flex gap-6 text-2xl">
                    <li><a href="#about" className="hover:text-gray-400">About</a></li>
                    <li><a href="#projects" className="hover:text-gray-400">Projects</a></li>
                    <li><a href="#skills" className="hover:text-gray-400">Toolbox</a></li>
                    <li><a href="#contact" className="hover:text-gray-400">Say Hi</a></li>
                </ul>
            </div>
        </nav>
    )
}