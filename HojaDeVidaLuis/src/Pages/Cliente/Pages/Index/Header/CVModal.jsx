// Importación del archivo CSS para estilos del modal

import '../../../Styles/Index/Header/CvModal/cvModal.css';
// Importación del hook personalizado para manejar la lógica del modal
import { useCVModal } from '../../../Hooks/hooksCustom/Index/Header/useCVModal';

// Componente principal del modal de CV
export const CVModal = ({ }) => {
  // Destructuración de propiedades y métodos del hook personalizado
  const {
    modalRef,          // Referencia para el contenedor principal del modal
    backdropRef,       // Referencia para el fondo oscuro
    contentRef,        // Referencia para el contenido del modal
    headerRef,         // Referencia para el encabezado
    bodyRef,           // Referencia para el cuerpo del modal
    activeModal,       // Estado del modal activo
    handleModalOpen,   // Función para abrir el modal
    handleModalClose,  // Función para cerrar el modal
    setActiveModal,    // Función para establecer el modal activo
    isOpen,            // Estado de apertura del modal
    handleBackdropClick, // Manejador de clic en el fondo

    type,              // Tipo de CV (civil/software)
    title,             // Título principal
    subtitle,          // Subtítulo

    getContentComponent // Función para obtener el componente de contenido
  } = useCVModal();

  // Obtención del componente de contenido dinámico
  const ContentComponent = getContentComponent();

  return (

    <div
      className={`cv-modal ${isOpen ? 'show' : ''}`} // Clase condicional para mostrar/ocultar
      ref={modalRef}          // Referencia del contenedor
      role="dialog"           // Rol ARIA para accesibilidad
      aria-modal="true"       // Indicador de modal
      aria-labelledby="modal-title" // Relación con el título
      aria-describedby="modal-description" // Relación con la descripción
    >
      {/* Fondo oscuro con efecto de desenfoque */}
      <div
        className="cv-modal-backdrop"
        ref={backdropRef}
        onClick={handleBackdropClick} // Cierra al hacer clic fuera
      />

      {/* Contenedor principal del contenido */}
      <div className="cv-modal-container">
        <div
          className={`cv-modal-content cv-modal-${type}`} // Clase dinámica según tipo
          ref={contentRef}
        >

          
          {/* Header del modal */}
          <div className="cv-modal-header" ref={headerRef}>
            <div className="cv-modal-title-section">
              {/* Título principal con gradiente dinámico */}
              <h2 id="modal-title" className="cv-modal-title">{title}</h2>
              {/* Subtítulo descriptivo */}
              <p className="cv-modal-subtitle">{subtitle}</p>
            </div>

            {/* Botón para ver CV detallado */}
            <button className="cv-btn-view-cv">Ver hoja de vida detallada</button>

            {/* Botón de cierre con animación */}
            <button
              type="button"
              className="cv-modal-close btn-close"
              onClick={handleModalClose} // Manejador de cierre
              aria-label="Cerrar modal"
            >
              <span aria-hidden="true">&times;</span> {/* Icono X */}
            </button>
          </div>

          {/* Boody del modal con scroll */}
          <div className="cv-modal-body" ref={bodyRef}>
            {ContentComponent && <ContentComponent />} {/* Contenido dinámico */}
          </div>

          {/* Footer del modal con acciones */}
          <div className="cv-modal-footer">
            {/* Botón secundario para cerrar */}
            <button
              type="button"
              className="btn cv-modal-btn-secondary"
              onClick={handleModalClose}
            >
              Cerrar
            </button>
            {/* Botón principal para descargar */}
            <button
              type="button"
              className="btn cv-modal-btn-primary"
              onClick={() => console.log(`Descargar CV ${type}`)} // Lógica de descarga
            >
              Descargar CV
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
