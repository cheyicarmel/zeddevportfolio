import { Facebook, PackageOpen, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer footer-horizontal footer-center p-10">
    <aside>
        <PackageOpen className="w-10 h-10"/>
        <p className="font-bold">
            Zed
            <span className="text-accent">DeV</span>
        </p>
        <p>Copyright © {new Date().getFullYear()} - Tout droits réservés</p>
    </aside>
    <nav>
        <div className="grid grid-flow-col gap-4">
            <a href="https://x.com" target="blank" rel="noopener noreferrer">
                <Twitter className="w-6 h-6 text-current"/>
            </a>

            <a href="https://youtube.com" target="blank" rel="noopener noreferrer">
                <Youtube className="w-6 h-6 text-current"/>
            </a>

            <a href="https://facebook.com" target="blank" rel="noopener noreferrer">
                <Facebook className="w-6 h-6 text-current"/>
            </a>
        </div>
    </nav>
    </footer>
  )
}

export default Footer