
import '../../../Styles/Index/Header/CVModal.css';
import { useCVModal } from '../../../Hooks/hooksCustom/Index/Header/useCVModal';

export const CVModal = ({ }) => {

  const {
    modalRef,
    backdropRef,
    contentRef,
    headerRef,
    bodyRef,
    activeModal,
    handleModalOpen,
    handleModalClose,
    setActiveModal,
    isOpen,
    handleBackdropClick,

    type,
    title,
    subtitle,
   
    getContentComponent
  } = useCVModal();

  const ContentComponent = getContentComponent();

  return (
    <div
      className={`cv-modal ${isOpen ? 'show' : ''}`}
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <div
        className="cv-modal-backdrop"
        ref={backdropRef}
        onClick={handleBackdropClick}
      />

      <div className="cv-modal-container">
        <div
          className={`cv-modal-content cv-modal-${type}`}
          ref={contentRef}
        >
          {/* Header */}
          <div className="cv-modal-header" ref={headerRef}>
            <div className="cv-modal-title-section">
              <h2 id="modal-title" className="cv-modal-title">{title}</h2>
              <p className="cv-modal-subtitle">{subtitle}</p>
            </div>
            <button
              type="button"
              className="cv-modal-close btn-close"
              onClick={handleModalClose}
              aria-label="Cerrar modal"
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </div>

          {/* Body */}
          <div className="cv-modal-body" ref={bodyRef}>
            {ContentComponent && <ContentComponent />}
          </div>

          {/* Footer */}
          <div className="cv-modal-footer">
            <button
              type="button"
              className="btn cv-modal-btn-secondary"
              onClick={handleModalClose}
            >
              Cerrar
            </button>
            <button
              type="button"
              className="btn cv-modal-btn-primary"
              onClick={() => {
                // Aquí puedes agregar lógica para descargar CV
                console.log(`Descargar CV ${type}`);
              }}
            >
              Descargar CV
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
