// Importamos los estilos modulares
import styles from '../../../Styles/ObrasCiviles/HojaVidaCompleta/CvCivilCompletaPrincipal.module.css';

// Importamos los componentes laterales y el header
import { BrraDerecha } from './BrraDerecha';
import { BrraIzquierda } from './BrraIzquierda';
import { CvCivilCompletaHeader } from './CvCivilCompletaHeader';

// Componente principal de la hoja de vida
export const CvCivilCompletaPrincipal = () => {
  return (
    // Contenedor general con layout en tres columnas
    <div className={styles.layout}>
      
      {/* Barra lateral izquierda */}
      <BrraIzquierda />

      {/* Contenedor central */}
      <div className={styles.wrapper}>
        {/* Card principal con contenido institucional */}
        <div className={styles.card}>
          
          {/* Header con botones de navegación */}
          <CvCivilCompletaHeader />

          {/* Cuerpo del contenido principal */}
          <div className={styles.body}>
            <h5 className={styles.title}>Special title treatment</h5>
            <p className={styles.text}>
              With supporting text below as a natural lead-in to additional content.
            </p>
            <a href="#" className="btn btn-primary">Go somewhere</a>
          </div>
        </div>
      </div>

      {/* Barra lateral derecha */}
      <BrraDerecha />
    </div>
  );
};
