"use client"

import { LucideMenu, LucideX, Sun, Moon, Workflow } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
    {title:"Features", href:"/Features"},
    {title:"Pricing", href:"/Pricing"},
    {title:"Resources", href:"/Documentation"},
    {title:"About", href:"/About"},
    {title:"Contact", href:"/contact"}
]

export default function Navbar(){
    const [mobileOpen, setMobileOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(true);
    const pathname = usePathname();

    useEffect(() => {
        if(darkMode){
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    return(
        <nav className="bg-surface/95 dark:bg-background/95 backdrop-blur-md sticky top-0 w-full z-50 shadow-sm border-b border-primary/10">
            <div className="container px-4 md:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    
                    {/* Logo */}
                    <div className="shrink-0 text-primary font-bold text-xl md:text-2xl">
                        
                        <Link className="flex" href="/"><Workflow className="" size={55}></Workflow><span className="justify-center items-center">TaskFlow</span></Link>
                    </div>

                    {/* Desktop Links */}
                    <div className="hidden md:flex md:gap-6 lg:gap-10 items-center">
                        {navLinks.map((link) => (
                            <Link 
                                key={link.href} 
                                href={link.href}
                                className={`
                                    text-text-primary hover:text-primary transition-colors whitespace-nowrap
                                    ${pathname === link.href ? 'text-primary font-semibold' : ''}
                                `}
                            >
                                {link.title}
                            </Link>
                        ))}

                        {/* Dark Mode Toggle */}
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setDarkMode(!darkMode)}
                            aria-label={darkMode ? "Activer le mode clair" : "Activer le mode sombre"}
                        >
                            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                        </Button>

                        <Button variant="default" className="ml-4 whitespace-nowrap">
                            Essayer gratuitement
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <Button 
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
                            aria-expanded={mobileOpen}
                            variant="ghost"
                            size="icon"
                        >
                            {mobileOpen ? <LucideX /> : <LucideMenu />}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`
                md:hidden 
                bg-surface dark:bg-background 
                px-2 pt-2 pb-3 space-y-1 
                transition-all duration-300 ease-in-out
                overflow-hidden
                ${mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
            `}>
                {navLinks.map((link) => (
                    <Link
                        onClick={() => setMobileOpen(false)} 
                        key={link.href}
                        href={link.href}
                        className={`
                            block px-3 py-2 rounded-md 
                            hover:bg-primary hover:text-white 
                            transition-colors
                            ${pathname === link.href ? 'bg-primary text-white' : ''}
                        `}
                    >
                        {link.title}
                    </Link>
                ))}

                <div className="flex items-center px-3 py-2 gap-2">
                    <Switch
                        checked={darkMode}
                        onCheckedChange={() => setDarkMode(!darkMode)}
                    />
                    <span className="text-text-primary">Dark Mode</span>
                </div>
            </div>
        </nav>
    );
}