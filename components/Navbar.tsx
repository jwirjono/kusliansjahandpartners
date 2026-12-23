'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Menu, X, ChevronRight, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

import Image from 'next/image';
import mainLogo from '@/public/images/mainLogo.webp'

interface NavbarProps {
  onSearchOpen: () => void;
}

export default function Navbar({ onSearchOpen }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#') && pathname === '/') {
      e.preventDefault();
      const id = href.replace('/#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setIsMobileMenuOpen(false);
      }
    } else {
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
      className={cn(
        'fixed top-0 left-0 w-full z-[100] h-20 transition-all duration-500 px-6 md:px-10 flex items-center justify-between',
        'bg-white/90 backdrop-blur-xl border-b border-white/20',
        (isScrolled || isMobileMenuOpen) && 'bg-white shadow-sm border-white/10'
      )}
    >
      <Link 
        href="/" 
        className="relative z-[110] flex items-center gap-2"
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <Image 
          src={mainLogo} 
          alt="mainLogo"
          width={140}
          height={70} 
        />
      </Link>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-10">
        <Link
          href="/projects"
          className={cn(
            'text-[12px] font-bold uppercase tracking-[0.2em] transition-all hover:text-[#0041D2] relative group',
            pathname === '/projects' ? 'text-[#0041D2]' : 'text-slate-900'
          )}
        >
          PROJECTS
          <span className={cn(
            "absolute -bottom-1 left-0 w-0 h-[1px] bg-[#0041D2] transition-all group-hover:w-full",
            pathname === '/projects' ? "w-full" : ""
          )} />
        </Link>
        <AboutMenu onNavigate={handleLinkClick} />
        <Link
          href="/#team"
          onClick={(e) => handleLinkClick(e, '/#team')}
          className={cn(
            'text-[12px] font-bold uppercase tracking-[0.2em] transition-all hover:text-[#0041D2] text-slate-900 relative group'
          )}
        >
          TEAM
          <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#0041D2] transition-all group-hover:w-full" />
        </Link>
        <Link
          href="/contact"
          className={cn(
            'text-[12px] font-bold uppercase tracking-[0.2em] transition-all hover:text-[#0041D2] relative group',
            pathname === '/contact' ? 'text-[#0041D2]' : 'text-slate-900'
          )}
        >
          CONTACT
          <span className={cn(
            "absolute -bottom-1 left-0 w-0 h-[1px] bg-[#0041D2] transition-all group-hover:w-full",
            pathname === '/contact' ? "w-full" : ""
          )} />
        </Link>
        <button
          onClick={onSearchOpen}
          className={cn(
            'p-2 rounded-full transition-all text-slate-900 hover:bg-slate-50 hover:scale-110 active:scale-95'
          )}
        >
          <Search size={20} strokeWidth={2.5} />
        </button>
      </div>

      {/* Mobile Toggle */}
      <div className="md:hidden flex items-center gap-2 relative z-[110]">
         <button
          onClick={onSearchOpen}
          className={cn(
            'p-2 flex items-center justify-center transition-colors',
            isMobileMenuOpen ? 'text-[#0041D2]' : 'text-black'
          )}
        >
          <Search size={20} strokeWidth={2} />
        </button>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={cn(
            'p-2 flex items-center justify-center transition-colors',
            isMobileMenuOpen ? 'text-[#0041D2]' : 'text-black'
          )}
        >
          {isMobileMenuOpen ? <X size={24} strokeWidth={2} /> : <Menu size={24} strokeWidth={2} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      
    </nav>
    <AnimatePresence>
  {isMobileMenuOpen && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[120] backdrop-blur-xl bg-black/60 flex flex-col overflow-y-auto md:hidden"
    >

      <div className="flex items-center justify-between px-6 h-20">
        {/* Logo */}
        <Link 
          href="/" 
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <Image 
            src={mainLogo}
            alt="mainLogo"
            width={140}
            height={70}
          />
        </Link>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          
          <button
            onClick={() => {
            setIsMobileMenuOpen(false);  
            onSearchOpen();              
          }}
            className="p-2 text-white"
          >
            <Search size={20} />
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="p-2 text-white"
          >
            <X size={24} />
          </button>

        </div>
      </div>

      {/* Content Wrapper */}
      <div className="flex flex-col justify-between gap-10 flex-1 px-10 pt-8 pb-10">
        
        {/* Menu Items */}
        <div className="flex flex-col gap-6 text-3xl font-bold uppercase tracking-tight">
          {['HOME', 'PROJECTS', 'ABOUT', 'TEAM', 'CONTACT'].map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
            >
              {item === "ABOUT" ? <AboutMenu mobile onNavigate={handleLinkClick} /> : (
              <Link
                href={
                  item === 'HOME'
                    ? '/'
                    : item === 'PROJECTS'
                    ? '/projects'
                    : item === 'CONTACT'
                    ? '/contact'
                    : `/#${item.toLowerCase()}`
                }
                onClick={(e) =>
                  handleLinkClick(
                    e,
                    item === 'HOME'
                      ? '/'
                      : item === 'PROJECTS'
                      ? '/projects'
                      : item === 'CONTACT'
                      ? '/contact'
                      : `/#${item.toLowerCase()}`
                  )
                }
                className="hover:text-[#0041D2] text-white"
              >
                {item}
              </Link>
              )}
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + 5 * 0.05 }}
        >
          <Link
            href="https://www.linkedin.com/company/kusliansjah-partners/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-2 text-md uppercase text-white underline underline-offset-4 mb-4"
          >
            <span>LINKEDIN</span>
            <ChevronRight size={16} />
          </Link>
          <Link
            href="https://www.instagram.com/kusliansjahpartners"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-2 text-md uppercase text-white underline underline-offset-4 mb-4"
          >
          <span>INSTAGRAM</span>
          <ChevronRight size={16} />
        </Link>
        </motion.div>

        {/* Bottom Section */}
        <div className="flex flex-col gap-6">
          <div className="flex gap-6">

          </div>

          <div className="text-xs uppercase tracking-widest text-slate-100">
            Kusliansjah&Partners
            <br />
            BANDUNG
          </div>
        </div>

      </div>
    </motion.div>
  )}
</AnimatePresence>
    </>
    
  );
}

function AboutMenu({ mobile = false, onNavigate }: {
  mobile?: boolean;
  onNavigate: (event: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const active = usePathname().startsWith('/article');
  const id = mobile ? 'about-mobile' : 'about-desktop';

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <div ref={root} className="relative"
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
    >
      <button ref={button} type="button" aria-expanded={open} aria-controls={id}
        onClick={() => setOpen(!open)}
        className={cn('flex items-center gap-2 cursor-pointer', mobile ? 'text-white' :
          'text-xs font-bold tracking-[0.2em] hover:text-primary hover:underline underline-offset-8',
          !mobile && (open || active) && 'text-primary underline')}
      >
        ABOUT <ChevronDown size={mobile ? 22 : 14} className={cn('transition-transform', open && 'rotate-180')} />
      </button>
      <div id={id} hidden={!open} className={mobile
        ? 'mt-3 border-l border-white/50 pl-5 text-base tracking-widest text-white'
        : 'absolute -left-5 top-full mt-5 w-44 border-t-2 border-primary bg-white py-2 text-xs font-bold tracking-[0.16em] shadow-lg'}>
        {[['ABOUT US', '/#about'], ['ARTICLE', '/article']].map(([label, href]) => (
          <Link key={href} href={href}
            onClick={event => { setOpen(false); onNavigate(event, href); }}
            className={cn('block py-3', mobile ? 'hover:underline' : 'px-5 hover:bg-slate-50 hover:text-primary',
              !mobile && active && href === '/article' && 'text-primary')}>
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}