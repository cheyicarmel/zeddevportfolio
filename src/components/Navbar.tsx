import { PackageOpen } from "lucide-react"

const Navbar = () => {
  return (
    <div className="flex justify-center md:justify-between items-center p-4">
        <a href="#" className="flex items-center md:text-xl text-3xl font-bold">
            <PackageOpen className="mr-2"/>
            Zed
            <span className="text-accent">DeV</span>
        </a>

        <ul className="hidden md:flex space-x-4">
            <li>
                <a href="#Home" className="btn btn-sm btn-ghost uppercase">Acceuil</a>
            </li>
            <li>
                <a href="#About" className="btn btn-sm btn-ghost uppercase">À Propos</a>
            </li>
            <li>
                <a href="#Experience" className="btn btn-sm btn-ghost uppercase">Mes expériences</a>
            </li>
            <li>
                <a href="#Projects" className="btn btn-sm btn-ghost uppercase">Mes projets</a>
            </li>
        </ul>
    </div>
  )
}

export default Navbar