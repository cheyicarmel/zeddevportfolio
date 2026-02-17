import Title from "./Title"

import imgHTML from "../assets/techno/html.png"
import imgCSS from "../assets/techno/css.png"
import imgJS from "../assets/techno/js.png"
import imgREACT from "../assets/techno/react.png"
import imgNODE from "../assets/techno/node-js.png"
import imgTAILWIND from "../assets/techno/tailwind.png"
import imgTYPE from "../assets/techno/typescript.svg"
import imgNEXT from "../assets/techno/next-js.webp"
import imgPRISMA from "../assets/techno/prisma.webp"

import google from "../assets/companies/google.png"
import meta from "../assets/companies/meta.webp"
import amazon from "../assets/companies/amazon.png"


const skills = [
    {id : 1, name : "HTML", image: imgHTML},
    {id : 2, name : "CSS", image: imgCSS},
    {id : 3, name : "JavaScript", image: imgJS},
    {id : 4, name : "React", image: imgREACT},
    {id : 5, name : "Node.js", image: imgNODE},
    {id : 6, name : "Tailwind CSS", image: imgTAILWIND},
    {id : 7, name : "TypeScript", image: imgTYPE},
    {id : 8, name : "Next.js", image: imgNEXT},
    {id : 9, name : "Prisma", image: imgPRISMA}
]

const experiences = [
    {
        id : 1,
        role : "Software Engineer",
        company : "Google",
        period : "Sep 2020 - Present",
        description : [
            "Developpement de nouvelles fonctionnalités pour Google Search, améliorant l'expérience utilisateur et augmentant le taux de clics de 15%.",
            "Participation à la revue de code et mentorat de nouveaux ingénieurs, favorisant une culture de développement de haute qualité."
        ],
        image : google
    },
    {
        id : 2,
        role : "Frontend Developer",
        company : "Meta",
        period : "Jan 2019 - Aug 2020",
        description : [
            "Conception et développement d'interfaces utilisateur réactives et accessibles pour des applications web à grande échelle.",
            "Optimisation des performances des applications frontend, réduisant le temps de chargement de 30%."
        ],
        image : meta
    },
    {
        id : 3,
        role : "Full Stack Developer",
        company : "Amazon",
        period : "Jun 2017 - Dec 2018",
        description : [
            "Développement et maintenance d'applications web full stack utilisant React, Node.js et PostgreSQL.",
            "Mise en place de tests automatisés et d'une pipeline CI/CD pour améliorer la qualité du code."
        ],
        image : amazon
    }
]


const Experiences = () => {
  return (
    <div>
        <Title title="Expériences" />
        <div className="flex flex-col-reverse md:flex-row justify-center items-center" id="Experience">
            <div className="flex flex-wrap gap-3 justify-center items-center md:w-1/3 mt-4 md:mt-4">
                {
                    skills.map(skill => (
                        <div key={skill.id} className="flex justify-center flex-col items-center">
                            <div className="w-20 h-20 p-2 rounded-full border-2 border-accent">
                                <img src={skill.image} alt={skill.name} className="object-cover rounded-full h-full w-full"/>
                            </div>

                            <span className="mt-2 text-sm">{skill.name}</span>
                        </div>
                    ))
                }
            </div>

            <div className="md:ml-4 flex flex-col space-y-4">
                {
                    experiences.map((experience) => (
                        <div key={experience.id} className="flex flex-col bg-base-200 p-5 rounded-xl shadow-lg">
                            <div className="flex items-center ">
                                <img src={experience.image} alt={experience.company} className="object-cover w-10 h-10 "/>
                                <div className="ml-4">
                                    <h1 className="text-xl text-accent font-bold">{experience.role} - {experience.company}</h1>
                                    <span className="text-sm">{experience.period}</span>
                                </div>
                            </div>

                            <ul className="list-disc ml-16 mt-2">
                                {
                                    experience.description.map((desc, index) => (
                                        <li key={index} className="text-sm">
                                            {desc}
                                        </li>
                                    ))
                                }
                            </ul>
                        </div>
                    ))
                }
            </div>
        </div>
    </div>
  )
}

export default Experiences