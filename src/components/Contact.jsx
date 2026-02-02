import linked from "../assets/linked.png"
import git from "../assets/git.png"

export default function contact(){
    return <div className="flex flex-col justify-center items-center gap-7 mt-16 h-auto" id="contact">
        <h1 className="text-7xl font-bold">Say Hii</h1>
        <p className="text-2xl text-gray-300">Feel free to send an email my way!</p>
        {/* <button className="mt-3 inline-block bg-linear-to-r from-purple-400 via-pink-400 to-red-400 px-6 py-3 text-black font-medium rounded text-2xl hover:text-amber-800 cursor-pointer">dhanalakshmim6499@gmail.com</button> */}
        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=dhanalakshmim6499@gmail.com" className="mt-3 inline-block bg-linear-to-r from-purple-400 via-pink-400 to-red-400 px-6 py-3 text-black font-medium rounded text-2xl hover:text-amber-800 cursor-pointer">Email Me</a>
        <p className="text-2xl text-gray-300">Or reach out to me here</p>
        <div className="flex gap-3">
            <a href="https://www.linkedin.com/in/dhanalakshmi-murugesanm/"><img src={linked} height={80} width={80} /></a>
            <a href="https://github.com/Dhana243"><img src={git} height={80} width={80} className="mb-3"/></a>
        </div>
    </div>
}