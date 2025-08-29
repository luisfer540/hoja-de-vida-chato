import styles from '../../../Styles/ObrasCiviles/HojaVidaCompleta/CvCivilCompletaPrincipal.module.css';

// Componente de navegación institucional
export const CvCivilCompletaHeader = () => {
  return (
    <header className={styles.header}>
      {/* Contenedor del header con layout flexible */}
      <div className={styles.navContainer}>
        {/* Título institucional */}
        <h1 className={styles.navTitle}>Hoja de Vida Profesional</h1>

        {/* Grupo de botones de navegación */}
        <nav className={styles.navButtons}>
          <button className={styles.navBtn}>Datos Personales</button>
          <button className={styles.navBtn}>Estudios Realizados</button>
          <button className={styles.navBtn}>Experiencia Laboral</button>
          <button className={styles.navBtn}>Habilidades</button>
        </nav>
      </div>
    </header>
  );
};
