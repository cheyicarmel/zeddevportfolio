import Title from "./Title"
import img from "../assets/img2.jpg"
import { Aperture, CalendarSync, Computer, LetterText, Paintbrush } from "lucide-react"

const aboutSections = [
    {
        id : 1,
        title : "Développeur Fullstack",
        description : "Je suis un développeur fullstack passionné avec une bonne expérience",
        icon : <LetterText className="text-accent scale-150"/>
    },
    {
        id : 2,
        title : "Créateur de Solutions",
        description : "Je crée des solutions innovantes pour répondre aux besoins de mes clients",
        icon : <Aperture className="text-accent scale-150"/>
    },
    {
        id : 3,
        title : "Passionné par la Technologie", 
        description : "Je suis passionné par les dernières tendances technologiques et je suis toujours à la recherche de nouvelles façons d'améliorer mes compétences.",
        icon : <Computer className="text-accent scale-150"/>
    },
    {
        id : 4,
        title : "Approche Client Centrée",
        description : "Je m'assure que chaque projet est conçu avec le client à l'esprit, en mettant l'accent sur l'expérience utilisateur.",
        icon : <CalendarSync className="text-accent scale-150"/>
    }
]

const About = () => {
  return (
    <div className="bg-base-300 p-10 mb-10 md:mb-10" id="About">
        <Title title="À Propos" />
        <div className="md:h-screen flex justify-center items-center">
            <div className="hidden md:block">
                <img src={img} alt="" className="w-96 object-cover rounded-xl"/>
            </div>

            <div className="md:ml-4 space-y-4">
                {
                    aboutSections.map((section) => (
                        <div key={section.id} className="flex flex-col md:flex-row items-center bg-base-100 p-5 rounded-xl md:w-96 shadow-xl">
                            <div className="mb-2 md:mb-0">
                                {section.icon}
                            </div>

                            <div className="md:ml-4 text-center md:text-left ">
                                <h2 className="text-xl font-bold mb-1">
                                    {section.title}
                                </h2>
                                <p className="text-sm">
                                    {section.description}
                                </p>
                            </div>
                        </div>
                    ) )
                }
            </div>
        </div>
    </div>
  )
}

export default About