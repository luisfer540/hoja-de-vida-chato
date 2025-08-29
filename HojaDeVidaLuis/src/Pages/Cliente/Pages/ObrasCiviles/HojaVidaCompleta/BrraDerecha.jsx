// Importamos los estilos modulares
import styles from '../../../Styles/ObrasCiviles/HojaVidaCompleta/CvCivilCompletaPrincipal.module.css';

// Componente de barra lateral derecha
export const BrraDerecha = () => {
  return (
    <div className={styles.lateralDerecho}>
      {/* Card visual lateral con contenido de ejemplo */}
      <div className={styles.cardLateral}>
        {/* Texto institucional simulado */}
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit...</p>
      </div>
    </div>
  );
};
