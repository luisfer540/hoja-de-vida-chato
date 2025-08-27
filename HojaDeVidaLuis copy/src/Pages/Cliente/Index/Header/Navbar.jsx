import { useState, useEffect } from 'react';
import { PillNav } from './PillNav';

export const Navbar = () => {
  const [activeSection, setActiveSection] = useState('#inicio');

  // Detectar sección activa basada en scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['inicio', 'tecnologo-obras-civiles', 'desarrollador-software', 'contacto'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (current) {
        setActiveSection(`#${current}`);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Inicio', href: '#inicio' },
    { 
      label: 'Hoja de Vida', 
      href: '#hoja-de-vida',
      submenu: [
        { label: 'Tecnólogo en Obras Civiles', href: '#tecnologo-obras-civiles' },
        { label: 'Desarrollador de Software', href: '#desarrollador-software' }
      ]
    },
    { label: 'Contáctame', href: '#contacto' }
  ];

  return (
    <PillNav
      logo="/imgs/fotoperfil.jpg"
      logoAlt="Luis Fernando Agudelo"
      items={navItems}
      activeHref={activeSection}
      className="custom-nav"
      ease="power2.easeOut"
      baseColor="rgba(255, 255, 255, 0.1)"
      pillColor="rgba(0, 204, 255, 0.9)"
      hoveredPillTextColor="#ffffffff"
      pillTextColor="#000000"
    />
  );
};
