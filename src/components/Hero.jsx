import { GitHub } from "@mui/icons-material"

export default function Hero(){
    return <div className="min-h-screen flex flex-col justify-center items-center text-center mt-20">
        <div>
            <h1 className="text-5xl font-bold mb-3">Hey there! My name is</h1>
            <h1 className="text-8xl font-bold bg-linear-to-r from-purple-600 via-pink-500 to-red-500 text-transparent bg-clip-text">Dhanalakshmi</h1>
            <p className="text-xl text-gray-300">Frontend Developer | React Enthusiast | Web Designer</p>
            <a href="https://github.com/Dhana243 " target="_blank" className="mt-8 inline-block bg-linear-to-r from-purple-400 via-pink-400 to-red-400 px-6 py-3 text-black font-medium rounded text-2xl hover:text-amber-800 "><GitHub /> My GitHub</a>
        </div>
    </div>
}