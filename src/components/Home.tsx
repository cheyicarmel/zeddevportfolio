import { Mail } from "lucide-react"
import img from "../assets/img3.webp"

const Home = () => {
  return (
    <div className="flex flex-col-reverse md:flex-row justify-center items-center md:my-32 my-10" id="Home">
        <div className="flex flex-col">
            <h1 className="text-5xl md:text-6xl font-bold text-center md:text-left mt-4 md:mt-0">
                Bonjour, <br /> je suis <span className="text-accent">Zed Dev</span>
            </h1>
            <p className="my-4 text-md text-center md:text-left">
                Développeur fullstack passionné, <br /> je créé des applications web modernes et performantes. <br />
                Avec une expertise en React, Node.js et MongoDB, <br /> je transforme vos idées en réalité numérique. <br />
                Contactez-moi pour donner vie à vos projets !
            </p>
            <a href="" className="btn btn-accent md:w-fit">
                <Mail className="w-5 h-5"/>
                Contactez-moi
            </a>
        </div>

        <div className="md:ml-60">
            <img src={img} alt="" className="w-96 h-96 object-cover border-8 border-accent shadow-xl" style={{borderRadius : "71% 29% 23% 77% / 87% 0% 100% 13% "}}/>
        </div>
    </div>
  )
}

export default Home