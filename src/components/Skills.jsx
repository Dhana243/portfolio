import pythonicon from "../assets/pythonicon.png"
import reacticon from "../assets/reacticon.png"
import giticon from "../assets/giticon.png"

export default function Skills(){
    return <div className="flex flex-col justify-center items-center gap-7 mt-16 h-auto" id="skills">

        <h1 className="text-7xl font-bold">My toolbox</h1>
        
        <section className="flex gap-10">
        <div>
            <h1 className="text-2xl font-black">Frontend</h1>
            <img src={reacticon} alt="reacticon" className="h-30 w-auto mt-6" />
            <p className="text-2xl ml-8">React</p>
        </div>
        <div>
            <h1 className="text-2xl font-black ml-2">Backend</h1>
            <img src={pythonicon} alt="reacticon" className="h-30 w-auto mt-6" />
            <p className="text-2xl ml-7">Python</p>
        </div>
        <div>
            <h1 className="text-2xl font-black ml-3">Others</h1>
            <img src={giticon} alt="reacticon" className="h-30 w-auto mt-6" />
            <p className="text-2xl ml-10">Git</p>
        </div>
    </section>
    </div>
}