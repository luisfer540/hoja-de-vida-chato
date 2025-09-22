import Modal from 'react-modal';
import styles from '../../../../../../Styles/ObrasCiviles/HojaVidaCompleta/LaboralModal.module.css';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { useState, useEffect } from 'react';

export const LaboralModal = ({ isOpen, onClose, imagenes, empresa }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (isOpen) setIndex(0);
  }, [isOpen, imagenes]);

  const prevImage = () => {
    setIndex((prev) => (prev === 0 ? imagenes.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setIndex((prev) => (prev === imagenes.length - 1 ? 0 : prev + 1));
  };

  const imagenActual = imagenes[index];

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className={styles.modal}
      overlayClassName={styles.overlay}
      contentLabel="Detalle de experiencia"
    >
      <button className={styles.closeBtn} onClick={onClose}>Cerrar</button>

      {imagenActual && (
        <>
          <h3 className={styles.titulo}>Funciones – {empresa}</h3>

          <div className={styles.carousel}>
            <FaChevronLeft className={`${styles.arrow} ${styles.left}`} onClick={prevImage} />
            <img src={imagenActual.src} alt={`Imagen ${index + 1}`} className={styles.image} />
            <FaChevronRight className={`${styles.arrow} ${styles.right}`} onClick={nextImage} />
          </div>

          <p className={styles.descripcion}>{imagenActual.descripcion}</p>
        </>
      )}
    </Modal>
  );
};
