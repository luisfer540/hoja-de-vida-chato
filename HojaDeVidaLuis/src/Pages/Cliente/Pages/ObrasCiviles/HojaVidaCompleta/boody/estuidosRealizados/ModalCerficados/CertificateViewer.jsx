import Modal from 'react-modal';
import styles from '../../../../../../Styles/ObrasCiviles/HojaVidaCompleta/CertificateViewer.module.css';
import { FaDownload } from 'react-icons/fa';

export const CertificateViewer = ({ isOpen, onClose, imageUrl }) => {
  // Extraer nombre del archivo para sugerirlo en la descarga
  const fileName = imageUrl.split('/').pop();

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      contentLabel="Certificado"
      className={styles.modal}
      overlayClassName={styles.overlay}
    >
      <button className={styles.closeBtn} onClick={onClose}>Cerrar</button>

      <img src={imageUrl} alt="Certificado" className={styles.image} />
    

    <div className={styles.spacer} />
    
    <a href={imageUrl} download={fileName} className={styles.downloadBtn}>
  <FaDownload style={{ marginRight: '8px' }} />
  Descargar certificado
</a>
    </Modal>
  );
};
