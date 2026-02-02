import {GitHub} from "@mui/icons-material"
import { Web } from "@mui/icons-material"


export default function Projects(){
    return <section className=" text-center py-2 flex flex-col justify-center items-center gap-7 mt-16 h-auto" id="projects">
            <h1 className="text-7xl font-bold">My Projects</h1>
            <div className="bg-cyan-700 max-w-2xl  p-3">
                <div className="flex space-x-3">
                    <h2 className="text-3xl font-extrabold">ZipRide:</h2>
                <a href="https://poetic-kangaroo-fc5ed3.netlify.app/" className="rounded bg-white px-2 font-serif text-2xl text-black hover:bg-amber-200">website <Web /></a>
                <a href="https://github.com/Dhana243/zipride" className="rounded bg-white px-2 font-serif text-2xl text-black hover:bg-amber-200">Source code <GitHub /></a>
                </div>
                
                <p className="text-center text-lg text-gray-300 mt-7">This is a modern ride-booking and travel web application that helps users explore and book rides easily through a simple and user-friendly interface.
                    It includes features such as service details, booking flow, responsive design, and a clean UI suitable for real-world travel and ride-based businesses.
                </p>
                <div className="flex gap-6 ml-12 mt-5 text-2xl ">
                    <p className="bg-cyan-800 rounded p-0.5">React.js</p>
                    <p className="bg-cyan-800 rounded p-0.5">Tailwind CSS</p>
                    <p className="bg-cyan-800 rounded p-0.5">Firebase</p>
                    <p className="bg-cyan-800 rounded p-0.5">Geolocation API</p>
                </div>
                
            </div>

            <div className="bg-cyan-700 max-w-2xl  p-3">
                <div className="flex space-x-3">
                    <h2 className="text-3xl font-extrabold">Pizza:</h2>
                <a href="https://dhana243.github.io/plaza/" className="rounded bg-white px-2 font-serif text-2xl text-black hover:bg-amber-200">website <Web /></a>
                <a href="https://github.com/Dhana243/plaza" className="rounded bg-white px-2 font-serif text-2xl text-black hover:bg-amber-200">Source code <GitHub /></a>
                </div>
                
                <p className="text-center text-lg text-gray-300 mt-7">This is a clean, responsive restaurant landing website designed to showcase dining services, menu highlights, and contact information for a food business. The site brings a modern visual layout with clear sections for online ordering, location contacts, and introduction to handcrafted pizzas and artisan ice-cream.</p>
                <div className="flex gap-6 ml-44 mt-5 text-2xl ">
                    <p className="bg-cyan-800 rounded p-0.5">HTML5</p>
                    <p className="bg-cyan-800 rounded p-0.5">CSS3</p>
                    <p className="bg-cyan-800 rounded p-0.5">JavaScript</p>
                </div>
                
            </div>

            
    </section>
}