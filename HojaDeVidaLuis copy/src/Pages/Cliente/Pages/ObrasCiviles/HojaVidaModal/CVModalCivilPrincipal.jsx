export const CVModalCivilPrincipal = () => {

  
  return (
    <div className="cv-content civil-content">
      <div className="cv-section">
        <h3 className="cv-section-title">
          <i className="fas fa-hard-hat"></i>
          Perfil Profesional
        </h3>
        <p className="cv-section-text">
          Tecnólogo en Obras Civiles con amplia experiencia en construcción, 
          supervisión de proyectos de infraestructura y gestión de obras. 
          Especializado en control de calidad, seguridad industrial y 
          optimización de procesos constructivos.
        </p>
      </div>

      <div className="cv-section">
        <h3 className="cv-section-title">
          <i className="fas fa-tools"></i>
          Competencias Técnicas
        </h3>
        <div className="cv-skills-grid">
          <div className="cv-skill-item">
            <span className="cv-skill-name">AutoCAD</span>
            <div className="cv-skill-bar">
              <div className="cv-skill-progress" style={{width: '95%'}}></div>
            </div>
          </div>
          <div className="cv-skill-item">
            <span className="cv-skill-name">Supervisión de Obras</span>
            <div className="cv-skill-bar">
              <div className="cv-skill-progress" style={{width: '90%'}}></div>
            </div>
          </div>
          <div className="cv-skill-item">
            <span className="cv-skill-name">Control de Calidad</span>
            <div className="cv-skill-bar">
              <div className="cv-skill-progress" style={{width: '88%'}}></div>
            </div>
          </div>
          <div className="cv-skill-item">
            <span className="cv-skill-name">Seguridad Industrial</span>
            <div className="cv-skill-bar">
              <div className="cv-skill-progress" style={{width: '92%'}}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="cv-section">
        <h3 className="cv-section-title">
          <i className="fas fa-briefcase"></i>
          Experiencia Destacada
        </h3>
        <div className="cv-experience-item">
          <h4 className="cv-experience-title">Supervisor de Obras</h4>
          <p className="cv-experience-company">Constructora ABC | 2020 - Presente</p>
          <ul className="cv-experience-list">
            <li>Supervisión de proyectos de infraestructura vial</li>
            <li>Control de calidad en materiales y procesos</li>
            <li>Gestión de equipos de trabajo</li>
          </ul>
        </div>
      </div>

      <div className="cv-section">
        <h3 className="cv-section-title">
          <i className="fas fa-certificate"></i>
          Certificaciones
        </h3>
        <div className="cv-certifications">
          <div className="cv-cert-item">
            <i className="fas fa-medal"></i>
            <span>Tecnólogo en Obras Civiles - SENA</span>
          </div>
          <div className="cv-cert-item">
            <i className="fas fa-shield-alt"></i>
            <span>Certificación en Seguridad Industrial</span>
          </div>
        </div>
      </div>
    </div>
  );
};
