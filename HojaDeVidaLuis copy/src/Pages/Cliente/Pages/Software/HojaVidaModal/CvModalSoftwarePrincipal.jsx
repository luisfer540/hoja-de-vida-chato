export const CvModalSoftwarePrincipal = () => {
  return (
    <div className="cv-content software-content">
      <div className="cv-section">
        <h3 className="cv-section-title">
          <i className="fas fa-code"></i>
          Perfil Profesional
        </h3>
        <p className="cv-section-text">
          Desarrollador Full Stack con experiencia en tecnologías modernas como 
          React, Node.js, Python y bases de datos. Apasionado por crear soluciones 
          innovadoras y escalables, con enfoque en la experiencia del usuario y 
          las mejores prácticas de desarrollo.
        </p>
      </div>

      <div className="cv-section">
        <h3 className="cv-section-title">
          <i className="fas fa-laptop-code"></i>
          Stack Tecnológico
        </h3>
        <div className="cv-tech-grid">
          <div className="cv-tech-category">
            <h4 className="cv-tech-category-title">Frontend</h4>
            <div className="cv-tech-items">
              <span className="cv-tech-item">React</span>
              <span className="cv-tech-item">JavaScript</span>
              <span className="cv-tech-item">TypeScript</span>
              <span className="cv-tech-item">CSS3/SASS</span>
              <span className="cv-tech-item">HTML5</span>
            </div>
          </div>
          <div className="cv-tech-category">
            <h4 className="cv-tech-category-title">Backend</h4>
            <div className="cv-tech-items">
              <span className="cv-tech-item">Node.js</span>
              <span className="cv-tech-item">Python</span>
              <span className="cv-tech-item">Express.js</span>
              <span className="cv-tech-item">Django</span>
              <span className="cv-tech-item">REST APIs</span>
            </div>
          </div>
          <div className="cv-tech-category">
            <h4 className="cv-tech-category-title">Bases de Datos</h4>
            <div className="cv-tech-items">
              <span className="cv-tech-item">MongoDB</span>
              <span className="cv-tech-item">PostgreSQL</span>
              <span className="cv-tech-item">MySQL</span>
              <span className="cv-tech-item">Firebase</span>
            </div>
          </div>
          <div className="cv-tech-category">
            <h4 className="cv-tech-category-title">Herramientas</h4>
            <div className="cv-tech-items">
              <span className="cv-tech-item">Git</span>
              <span className="cv-tech-item">Docker</span>
              <span className="cv-tech-item">AWS</span>
              <span className="cv-tech-item">Figma</span>
            </div>
          </div>
        </div>
      </div>

      <div className="cv-section">
        <h3 className="cv-section-title">
          <i className="fas fa-project-diagram"></i>
          Proyectos Destacados
        </h3>
        <div className="cv-projects-grid">
          <div className="cv-project-item">
            <h4 className="cv-project-title">E-Commerce Platform</h4>
            <p className="cv-project-description">
              Plataforma completa de comercio electrónico con React, Node.js y MongoDB
            </p>
            <div className="cv-project-tech">
              <span className="cv-project-tech-item">React</span>
              <span className="cv-project-tech-item">Node.js</span>
              <span className="cv-project-tech-item">MongoDB</span>
            </div>
          </div>
          <div className="cv-project-item">
            <h4 className="cv-project-title">Task Management App</h4>
            <p className="cv-project-description">
              Aplicación de gestión de tareas con funcionalidades avanzadas y tiempo real
            </p>
            <div className="cv-project-tech">
              <span className="cv-project-tech-item">React</span>
              <span className="cv-project-tech-item">Socket.io</span>
              <span className="cv-project-tech-item">PostgreSQL</span>
            </div>
          </div>
        </div>
      </div>

      <div className="cv-section">
        <h3 className="cv-section-title">
          <i className="fas fa-chart-line"></i>
          Competencias
        </h3>
        <div className="cv-skills-grid">
          <div className="cv-skill-item">
            <span className="cv-skill-name">React/JavaScript</span>
            <div className="cv-skill-bar">
              <div className="cv-skill-progress" style={{width: '95%'}}></div>
            </div>
          </div>
          <div className="cv-skill-item">
            <span className="cv-skill-name">Node.js/Python</span>
            <div className="cv-skill-bar">
              <div className="cv-skill-progress" style={{width: '90%'}}></div>
            </div>
          </div>
          <div className="cv-skill-item">
            <span className="cv-skill-name">Bases de Datos</span>
            <div className="cv-skill-bar">
              <div className="cv-skill-progress" style={{width: '85%'}}></div>
            </div>
          </div>
          <div className="cv-skill-item">
            <span className="cv-skill-name">DevOps/Cloud</span>
            <div className="cv-skill-bar">
              <div className="cv-skill-progress" style={{width: '80%'}}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
