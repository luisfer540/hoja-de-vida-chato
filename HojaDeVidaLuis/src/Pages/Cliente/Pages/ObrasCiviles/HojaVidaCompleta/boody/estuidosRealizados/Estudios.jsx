import { useState } from 'react';
import styles from '../../../../../Styles/ObrasCiviles/HojaVidaCompleta/Estudios.module.css';
import { FaRegFilePdf } from 'react-icons/fa';
import { CertificateViewer } from './ModalCerficados/CertificateViewer';

export const Estudios = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [imageUrl, setImageUrl] = useState('');

  const handleShowCertificate = (curso) => {
    const imageMap = {
      'Obras Civiles': '/certificados/obrasciviles.jpg.png',
      'Análisis y Desarrollo de Software': '/certificados/desarrollo-software.jpg',
      'Apliacion de la hoja de la hoja de calculo de microsoft excel en levantamientos topograficos planimetricos': '/certificados/planimetria.png',
      'Costos y presupuestos para edificaciones': '/certificados/costosEdificaciones.png',
      'Básico en costos y presupuestos': '/certificados/basicocostosypresupuesto.png',
      'Interpretación de planos estructurales': '/certificados/planosEstructurales.png',
      'Trabajo seguro en alturas': '/certificados/trabajoSeguroEnAlturas.png',
      'Microsoft Project:Aplicacion en la programacion de obras': '/certificados/programacionDeObras.png',
      'Pinturas arquitectónicas': '/certificados/pinturasArquitectonica.png',
      'Mármoles y granitos': '/certificados/marmoles-granitos.png',
      'Estucos': '/certificados/estucos.png'
    };

    const url = imageMap[curso];
    if (url) {
      setImageUrl(url);
      setModalOpen(true);
    } else {
      alert(`No se encontró certificado para: ${curso}`);
    }
  };

  return (
    <>
      <div className={styles.body}>
        <h5 className={styles.title}>Estudios Realizados</h5>
        <ul className={styles.list}>
          <li><strong>Primaria:</strong> Colegio Nuestra Señora de Fátima</li>
          <li><strong>Secundaria:</strong> Luis Carlos Galán Sarmiento</li>
          <li><strong>Estudios Universitarios:</strong>
            <ul>
              <li>
                <div className={styles.itemRow}
                onClick={() => handleShowCertificate('Obras Civiles')}>
                  <span>Tecnólogo en Obras Civiles</span>
                  <FaRegFilePdf className={styles.icon}  />
                </div>
              </li>
              <li>
                <div className={styles.itemRow}
                onClick={() => handleShowCertificate('Análisis y Desarrollo de Software')}>
                  <span>Tecnólogo en Análisis y Desarrollo de Software</span>
                  <FaRegFilePdf className={styles.icon}  />
                </div>
              </li>
            </ul>
          </li>
          <li><strong>Otros Estudios:</strong>
            <ul>
              {[
                'Apliacion de la hoja de la hoja de calculo de microsoft excel en levantamientos topograficos planimetricos',
                'Costos y presupuestos para edificaciones',
                'Básico en costos y presupuestos',
                'Interpretación de planos estructurales',
                'Trabajo seguro en alturas',
                'Microsoft Project:Aplicacion en la programacion de obras',
                'Pinturas arquitectónicas',
                'Mármoles y granitos',
                'Estucos'
              ].map((curso, index) => (
                <li key={index}>
                  <div className={styles.itemRow}
                  onClick={() => handleShowCertificate(curso)}>
                    <span>{curso}</span>
                    <FaRegFilePdf className={styles.icon}  />
                  </div>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </div>

      <CertificateViewer
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        imageUrl={imageUrl}
      />
    </>
  );
};
