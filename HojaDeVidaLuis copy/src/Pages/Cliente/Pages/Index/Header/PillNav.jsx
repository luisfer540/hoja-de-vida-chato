import { usePillNav } from '../../../Hooks/hooksCustom/Index/Header/usePillNav';

import { useModal } from '../../../Context/index/Header/ModalProvider';
import "../../../Styles/Index/Header/PillNav.css";
import { usePillNavLogic } from '../../../Hooks/hooksCustom/Index/Header/usePillNavLogic';

export const PillNav = ({ onMobileMenuClick }) => {
  const { handleModalOpen } = useModal();
  const {
    logo,
    logoAlt,
    items,
    activeHref,
    setActiveHref,
    className,
    ease,
    baseColor,
    pillColor,
    hoveredPillTextColor,
    pillTextColor,
    initialLoadAnimation,
  } = usePillNav();

  const {
    isMobileMenuOpen,
    openSubmenu,
    activeDropdown,
    setIsMobileMenuOpen,
    setOpenSubmenu,
    setActiveDropdown,
    handleEnter,
    handleLeave,
    handleLogoEnter,
    handleDropdownEnter,
    handleDropdownLeave,
    handleSubmenuEnter,
    handleSubmenuLeave,
    handleNavigation,
    toggleMobileMenu,
    circleRefs,
    logoImgRef,
    logoRef,
    navItemsRef,
    hamburgerRef,
    mobileMenuRef,
    resolvedPillTextColor,
  } = usePillNavLogic({
    items,
    ease,
    initialLoadAnimation,
    baseColor,
    pillColor,
    hoveredPillTextColor,
    pillTextColor,
    onMobileMenuClick,
  });

  const cssVars = {
    "--pill-color": pillColor,
    "--pill-text-color": resolvedPillTextColor,
    "--pill-hovered-text-color": hoveredPillTextColor,
  };

  return (
    <div className="pill-nav-container">
      <nav className={`pill-nav ${className}`} aria-label="Primary" style={cssVars}>
        <a
          className="pill-logo"
          href="#inicio"
          aria-label="Inicio"
          onMouseEnter={handleLogoEnter}
          onClick={(e) => handleNavigation("#inicio", e)}
          ref={logoRef}
        >
          <img src={logo} alt={logoAlt} ref={logoImgRef} />
        </a>

        <div className="pill-nav-items desktop-only" ref={navItemsRef}>
          <ul className="pill-list" role="menubar">
            {items.map((item, i) => (
              <li
                key={item.href || `item-${i}`}
                role="none"
                className={`pill-item ${item.isModal ? "desktop-modal-trigger" : ""}`}
              >
                {item.isModal ? (
                  <div
                    className="desktop-submenu-wrapper"
                    onMouseEnter={() => handleDropdownEnter(i)}
                    onMouseLeave={() => handleDropdownLeave(i)}
                  >
                    <button
                      className={`pill desktop-submenu-toggle dropdown-toggle${
                        activeHref === item.href ? " is-active" : ""
                      }`}
                      aria-expanded={activeDropdown === `desktop-${i}`}
                      type="button"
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
                          <span
                            className={`submenu-arrow ${
                              activeDropdown === `desktop-${i}` ? "open" : ""
                            }`}
                          >
                            ▼
                          </span>
                        </span>
                        <span className="pill-label-hover" aria-hidden="true">
                          {item.label}
                          <span
                            className={`submenu-arrow ${
                              activeDropdown === `desktop-${i}` ? "open" : ""
                            }`}
                          >
                            ▼
                          </span>
                        </span>
                      </span>
                    </button>

                    <div
                      className={`desktop-submenu-list ${
                        activeDropdown === `desktop-${i}` ? "show" : ""
                      }`}
                      onMouseEnter={handleSubmenuEnter}
                      onMouseLeave={() => handleSubmenuLeave(i)}
                    >
                      {item.modalOptions?.map((option, j) => (
                        <button
                          key={option.type || `desktop-option-${i}-${j}`}
                          className="desktop-submenu-link modal-option-btn"
                          onClick={() => {
                            handleModalOpen(option.type);
                            setActiveDropdown(null);
                          }}
                          type="button"
                        >
                          <i
                            className={
                              option.type === "civil" ? "fas fa-hard-hat" : "fas fa-code"
                            }
                          ></i>
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <a
                    role="menuitem"
                    href={item.href || "#"}
                    className={`pill${activeHref === item.href ? " is-active" : ""}`}
                    aria-label={item.ariaLabel || item.label}
                    onMouseEnter={() => handleEnter(i)}
                    onMouseLeave={() => handleLeave(i)}
                    onClick={(e) => {
                      handleNavigation(item.href, e);
                      setActiveHref(item.href);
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
                      <span className="pill-label">{item.label}</span>
                      <span className="pill-label-hover" aria-hidden="true">
                        {item.label}
                      </span>
                    </span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <button
          className="mobile-menu-button mobile-only btn"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          ref={hamburgerRef}
          type="button"
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </nav>

      <div
        className={`mobile-menu-popover mobile-only ${isMobileMenuOpen ? "show" : ""}`}
        ref={mobileMenuRef}
        style={cssVars}
      >
        <ul className="mobile-menu-list">
          {items.map((item, i) => (
            <li
              key={item.href || `mobile-item-${i}`}
              className={item.isModal ? "mobile-modal-trigger" : ""}
            >
              {item.isModal ? (
                <div className="mobile-submenu-wrapper">
                  <button
                    className="mobile-menu-link mobile-submenu-toggle btn dropdown-toggle"
                    onClick={() =>
                      setOpenSubmenu(openSubmenu === `mobile-${i}` ? null : `mobile-${i}`)
                    }
                    aria-expanded={openSubmenu === `mobile-${i}`}
                    type="button"
                  >
                    {item.label}
                    <span
                      className={`submenu-arrow ${
                        openSubmenu === `mobile-${i}` ? "open" : ""
                      }`}
                    >
                      ▼
                    </span>
                  </button>
                  <div
                    className={`collapse mobile-submenu-list ${
                      openSubmenu === `mobile-${i}` ? "show" : ""
                    }`}
                  >
                    {item.modalOptions?.map((option, j) => (
                      <button
                        key={option.type || `mobile-option-${i}-${j}`}
                        className="mobile-submenu-link mobile-modal-btn"
                        onClick={() => {
                          handleModalOpen(option.type);
                          setIsMobileMenuOpen(false);
                        }}
                        type="button"
                      >
                        <i
                          className={
                            option.type === "civil" ? "fas fa-hard-hat" : "fas fa-code"
                          }
                        ></i>
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  href={item.href}
                  className={`mobile-menu-link${activeHref === item.href ? " is-active" : ""}`}
                  onClick={(e) => {
                    handleNavigation(item.href, e);
                    setActiveHref(item.href);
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
