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
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      
      if (current) {
        setActiveSection(`#${current}`);
      }
    };

    // Ejecutar al cargar
    handleScroll();
    
    // Throttle scroll para mejor rendimiento
    let ticking = false;
    const optimizedScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', optimizedScroll, { passive: true });
    return () => window.removeEventListener('scroll', optimizedScroll);
  }, []);

  const navItems = [
    { 
      label: 'Inicio', 
      href: '#inicio',
      ariaLabel: 'Ir a la sección de inicio'
    },
    { 
      label: 'Hoja de Vida', 
      href: '#hoja-de-vida',
      ariaLabel: 'Ver opciones de hoja de vida',
      submenu: [
        { 
          label: 'Tecnólogo en Obras Civiles', 
          href: '#tecnologo-obras-civiles',
          ariaLabel: 'Ver perfil como tecnólogo en obras civiles'
        },
        { 
          label: 'Desarrollador de Software', 
          href: '#desarrollador-software',
          ariaLabel: 'Ver perfil como desarrollador de software'
        }
      ]
    },
    { 
      label: 'Contáctame', 
      href: '#contacto',
      ariaLabel: 'Ir a la sección de contacto'
    }
  ];

  return (
    <PillNav
      logo="/imgs/fotoperfil.jpg"
      logoAlt="Luis Fernando Agudelo - Perfil profesional"
      items={navItems}
      activeHref={activeSection}
      className="custom-nav"
      ease="power2.easeOut"
      baseColor="rgba(255, 255, 255, 0.1)"
      pillColor="rgba(0, 204, 255, 0.9)"
      hoveredPillTextColor="#ffffffff"
      pillTextColor="#000000"
      initialLoadAnimation={true}
    />
  );
};
