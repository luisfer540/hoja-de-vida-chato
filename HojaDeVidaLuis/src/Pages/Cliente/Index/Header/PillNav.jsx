import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "../../Styles/Index/Header/PillNav.css";

export const PillNav = ({
  logo,
  logoAlt = "Logo",
  items,
  activeHref,
  className = "",
  ease = "power3.easeOut",
  baseColor = "#7a0000ff",
  pillColor = "#060010",
  hoveredPillTextColor = "#060010",
  pillTextColor,
  onMobileMenuClick,
  initialLoadAnimation = true,
}) => {
  const resolvedPillTextColor = pillTextColor ?? baseColor;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);
  
  const circleRefs = useRef([]);
  const tlRefs = useRef([]);
  const activeTweenRefs = useRef([]);
  const logoImgRef = useRef(null);
  const logoTweenRef = useRef(null);
  const hamburgerRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const navItemsRef = useRef(null);
  const logoRef = useRef(null);
  const submenuRefs = useRef({});
  const submenuTimeouts = useRef({});

  // Detectar cambios de tamaño de pantalla
  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 768);
      if (window.innerWidth > 768) {
        setIsMobileMenuOpen(false);
        setOpenSubmenu(null);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const layout = () => {
      circleRefs.current.forEach((circle) => {
        if (!circle?.parentElement) return;

        const pill = circle.parentElement;
        const rect = pill.getBoundingClientRect();
        const { width: w, height: h } = rect;
        const R = ((w * w) / 4 + h * h) / (2 * h);
        const D = Math.ceil(2 * R) + 2;
        const delta =
          Math.ceil(R - Math.sqrt(Math.max(0, R * R - (w * w) / 4))) + 1;
        const originY = D - delta;

        circle.style.width = `${D}px`;
        circle.style.height = `${D}px`;
        circle.style.bottom = `-${delta}px`;

        gsap.set(circle, {
          xPercent: -50,
          scale: 0,
          transformOrigin: `50% ${originY}px`,
        });

        const label = pill.querySelector(".pill-label");
        const white = pill.querySelector(".pill-label-hover");

        if (label) gsap.set(label, { y: 0 });
        if (white) gsap.set(white, { y: h + 12, opacity: 0 });

        const index = circleRefs.current.indexOf(circle);
        if (index === -1) return;

        tlRefs.current[index]?.kill();
        const tl = gsap.timeline({ paused: true });

        tl.to(
          circle,
          { scale: 1.2, xPercent: -50, duration: 2, ease, overwrite: "auto" },
          0
        );

        if (label) {
          tl.to(
            label,
            { y: -(h + 8), duration: 2, ease, overwrite: "auto" },
            0
          );
        }

        if (white) {
          gsap.set(white, { y: Math.ceil(h + 100), opacity: 0 });
          tl.to(
            white,
            { y: 0, opacity: 1, duration: 2, ease, overwrite: "auto" },
            0
          );
        }

        tlRefs.current[index] = tl;
      });
    };

    layout();

    const onResize = () => layout();
    window.addEventListener("resize", onResize);

    if (document.fonts?.ready) {
      document.fonts.ready.then(layout).catch(() => { });
    }

    const menu = mobileMenuRef.current;
    if (menu) {
      gsap.set(menu, { visibility: "hidden", opacity: 0, scaleY: 1 });
    }

    // Inicializar submenús
    Object.values(submenuRefs.current).forEach(submenu => {
      if (submenu) {
        gsap.set(submenu, { visibility: "hidden", opacity: 0, y: -10 });
      }
    });

    if (initialLoadAnimation) {
      const logo = logoRef.current;
      const navItems = navItemsRef.current;

      if (logo) {
        gsap.set(logo, { scale: 0 });
        gsap.to(logo, {
          scale: 1,
          duration: 0.6,
          ease,
        });
      }

      if (navItems) {
        gsap.set(navItems, { width: 0, overflow: "hidden" });
        gsap.to(navItems, {
          width: "auto",
          duration: 0.6,
          ease,
        });
      }
    }

    return () => window.removeEventListener("resize", onResize);
  }, [items, ease, initialLoadAnimation]);

  const handleEnter = (i) => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(tl.duration(), {
      duration: 0.3,
      ease,
      overwrite: "auto",
    });
  };

  const handleLeave = (i) => {
    const tl = tlRefs.current[i];
    if (!tl) return;
    activeTweenRefs.current[i]?.kill();
    activeTweenRefs.current[i] = tl.tweenTo(0, {
      duration: 0.2,
      ease,
      overwrite: "auto",
    });
  };

  const handleLogoEnter = () => {
    const img = logoImgRef.current;
    if (!img) return;
    logoTweenRef.current?.kill();
    gsap.set(img, { rotate: 0 });
    logoTweenRef.current = gsap.to(img, {
      rotate: 360,
      duration: 0.2,
      ease,
      overwrite: "auto",
    });
  };

  // Funciones mejoradas para el submenu
  const handleSubmenuEnter = (itemIndex) => {
    if (!isDesktop) return;
    
    const item = items[itemIndex];
    if (!item.submenu) return;

    const submenuKey = `submenu-${itemIndex}`;
    
    // Limpiar timeout si existe
    if (submenuTimeouts.current[submenuKey]) {
      clearTimeout(submenuTimeouts.current[submenuKey]);
    }

    // Cerrar otros submenus
    Object.entries(submenuRefs.current).forEach(([key, ref]) => {
      if (key !== submenuKey && ref) {
        gsap.to(ref, {
          opacity: 0,
          y: -10,
          duration: 0.2,
          ease,
          onComplete: () => {
            gsap.set(ref, { visibility: "hidden" });
          }
        });
      }
    });

    const submenu = submenuRefs.current[submenuKey];
    if (submenu) {
      gsap.set(submenu, { visibility: "visible" });
      gsap.fromTo(submenu, 
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.3, ease }
      );
      setOpenSubmenu(submenuKey);
    }
  };

  const handleSubmenuLeave = (itemIndex) => {
    if (!isDesktop) return;
    
    const submenuKey = `submenu-${itemIndex}`;
    
    // Delay para permitir mover el mouse al submenu
    submenuTimeouts.current[submenuKey] = setTimeout(() => {
      const submenu = submenuRefs.current[submenuKey];
      if (submenu) {
        gsap.to(submenu, {
          opacity: 0,
          y: -10,
          duration: 0.2,
          ease,
          onComplete: () => {
            gsap.set(submenu, { visibility: "hidden" });
            setOpenSubmenu(null);
          }
        });
      }
    }, 150);
  };

  const handleSubmenuMouseEnter = (itemIndex) => {
    const submenuKey = `submenu-${itemIndex}`;
    if (submenuTimeouts.current[submenuKey]) {
      clearTimeout(submenuTimeouts.current[submenuKey]);
    }
  };

  const handleSubmenuMouseLeave = (itemIndex) => {
    const submenuKey = `submenu-${itemIndex}`;
    const submenu = submenuRefs.current[submenuKey];
    if (submenu) {
      gsap.to(submenu, {
        opacity: 0,
        y: -10,
        duration: 0.2,
        ease,
        onComplete: () => {
          gsap.set(submenu, { visibility: "hidden" });
          setOpenSubmenu(null);
        }
      });
    }
  };

  const handleSubmenuClick = (itemIndex, event) => {
    if (!isDesktop) return;
    
    event.preventDefault();
    const item = items[itemIndex];
    
    if (!item.submenu) {
      if (item.href) {
        window.location.href = item.href;
      }
      return;
    }

    const submenuKey = `submenu-${itemIndex}`;
    const submenu = submenuRefs.current[submenuKey];
    
    if (!submenu) return;

    if (openSubmenu === submenuKey) {
      gsap.to(submenu, {
        opacity: 0,
        y: -10,
        duration: 0.2,
        ease,
        onComplete: () => {
          gsap.set(submenu, { visibility: "hidden" });
        }
      });
      setOpenSubmenu(null);
    } else {
      handleSubmenuEnter(itemIndex);
    }
  };

  const toggleMobileMenu = () => {
    const newState = !isMobileMenuOpen;
    setIsMobileMenuOpen(newState);
    setOpenSubmenu(null);

    const hamburger = hamburgerRef.current;
    const menu = mobileMenuRef.current;

    if (hamburger) {
      const lines = hamburger.querySelectorAll(".hamburger-line");
      if (newState) {
        gsap.to(lines[0], { rotation: 45, y: 3, duration: 0.3, ease });
        gsap.to(lines[1], { rotation: -45, y: -3, duration: 0.3, ease });
      } else {
        gsap.to(lines[0], { rotation: 0, y: 0, duration: 0.3, ease });
        gsap.to(lines[1], { rotation: 0, y: 0, duration: 0.3, ease });
      }
    }

    if (menu) {
      if (newState) {
        gsap.set(menu, { visibility: "visible" });
        gsap.fromTo(
          menu,
          { opacity: 0, y: 10, scaleY: 0.8 },
          {
            opacity: 1,
            y: 0,
            scaleY: 1,
            duration: 0.4,
            ease,
            transformOrigin: "top center",
          }
        );
      } else {
        gsap.to(menu, {
          opacity: 0,
          y: 10,
          scaleY: 0.8,
          duration: 0.3,
          ease,
          transformOrigin: "top center",
          onComplete: () => {
            gsap.set(menu, { visibility: "hidden" });
          },
        });
      }
    }

    onMobileMenuClick?.();
  };

  // Cerrar menus al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      const container = document.querySelector('.pill-nav-container');
      if (container && !container.contains(event.target)) {
        setIsMobileMenuOpen(false);
        setOpenSubmenu(null);
        
        // Cerrar todos los submenus
        Object.values(submenuRefs.current).forEach(submenu => {
          if (submenu) {
            gsap.to(submenu, {
              opacity: 0,
              y: -10,
              duration: 0.2,
              ease,
              onComplete: () => {
                gsap.set(submenu, { visibility: "hidden" });
              }
            });
          }
        });
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [ease]);

  const cssVars = {
    ["--base"]: baseColor,
    ["--pill-bg"]: pillColor,
    ["--hover-text"]: hoveredPillTextColor,
    ["--pill-text"]: resolvedPillTextColor,
  };

  return (
    <div className="pill-nav-container">
      <nav
        className={`pill-nav ${className}`}
        aria-label="Primary"
        style={cssVars}
      >
        <a
          className="pill-logo"
          href="#inicio"
          aria-label="Inicio"
          onMouseEnter={handleLogoEnter}
          ref={(el) => {
            logoRef.current = el;
          }}
        >
          <img src={logo} alt={logoAlt} ref={logoImgRef} />
        </a>

        <div className="pill-nav-items desktop-only" ref={navItemsRef}>
          <ul className="pill-list" role="menubar">
            {items.map((item, i) => (
              <li key={item.href || `item-${i}`} role="none" className="pill-item">
                <a
                  role="menuitem"
                  href={item.href || "#"}
                  className={`pill${activeHref === item.href ? " is-active" : ""}${item.submenu ? " has-submenu" : ""}`}
                  aria-label={item.ariaLabel || item.label}
                  onMouseEnter={() => {
                    handleEnter(i);
                    if (item.submenu) handleSubmenuEnter(i);
                  }}
                  onMouseLeave={() => {
                    handleLeave(i);
                    if (item.submenu) handleSubmenuLeave(i);
                  }}
                  onClick={(e) => {
                    if (item.submenu) {
                      handleSubmenuClick(i, e);
                    }
                  }}
                >
                  <span
                    className="hover-circle"
                    aria-hidden="true"
                    ref={(el) => {
                      circleRefs.current[i] = el;
                    }}
                  />
                  <span className="label-stack">
                    <span className="pill-label">
                      {item.label}
                      {item.submenu && <span className="submenu-arrow">▼</span>}
                    </span>
                    <span className="pill-label-hover" aria-hidden="true">
                      {item.label}
                      {item.submenu && <span className="submenu-arrow">▼</span>}
                    </span>
                  </span>
                </a>

                {/* Submenu Desktop */}
                {item.submenu && (
                  <div 
                    className="submenu-dropdown"
                    ref={(el) => {
                      submenuRefs.current[`submenu-${i}`] = el;
                    }}
                    style={cssVars}
                    onMouseEnter={() => handleSubmenuMouseEnter(i)}
                    onMouseLeave={() => handleSubmenuMouseLeave(i)}
                  >
                    <ul className="submenu-list">
                      {item.submenu.map((subItem, j) => (
                        <li key={subItem.href || `subitem-${i}-${j}`}>
                          <a 
                            href={subItem.href}
                            className={`submenu-link${activeHref === subItem.href ? " is-active" : ""}`}
                            onClick={() => {
                              setOpenSubmenu(null);
                              // Cerrar todos los submenus
                              Object.values(submenuRefs.current).forEach(submenu => {
                                if (submenu) {
                                  gsap.set(submenu, { visibility: "hidden", opacity: 0 });
                                }
                              });
                            }}
                          >
                            {subItem.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>

        <button
          className="mobile-menu-button mobile-only"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          ref={hamburgerRef}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className="mobile-menu-popover mobile-only"
        ref={mobileMenuRef}
        style={cssVars}
      >
        <ul className="mobile-menu-list">
          {items.map((item, i) => (
            <li key={item.href || `mobile-item-${i}`}>
              {item.submenu ? (
                <div className="mobile-submenu-wrapper">
                  <button 
                    className="mobile-menu-link mobile-submenu-toggle"
                    onClick={() => setOpenSubmenu(openSubmenu === `mobile-${i}` ? null : `mobile-${i}`)}
                  >
                    {item.label}
                    <span className={`submenu-arrow ${openSubmenu === `mobile-${i}` ? 'open' : ''}`}>▼</span>
                  </button>
                  {openSubmenu === `mobile-${i}` && (
                    <ul className="mobile-submenu-list">
                      {item.submenu.map((subItem, j) => (
                        <li key={subItem.href || `mobile-subitem-${i}-${j}`}>
                          <a
                            href={subItem.href}
                            className={`mobile-submenu-link${activeHref === subItem.href ? " is-active" : ""}`}
                            onClick={() => {
                              setIsMobileMenuOpen(false);
                              setOpenSubmenu(null);
                            }}
                          >
                            {subItem.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <a
                  href={item.href}
                  className={`mobile-menu-link${activeHref === item.href ? " is-active" : ""}`}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setOpenSubmenu(null);
                  }}
                >
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
