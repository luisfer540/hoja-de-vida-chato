

export const CvModalSoftwareFooter = () => {
    return (
        <>
            <div className="cv-section">
                <h3 className="cv-section-title">
                    <i className="fas fa-chart-line"></i>
                    Competencias
                </h3>
                <div className="cv-skills-grid">
                    <div className="cv-skill-item">
                        <span className="cv-skill-name">React/JavaScript</span>
                        <div className="cv-skill-bar">
                            <div className="cv-skill-progress" style={{ width: '95%' }}></div>
                        </div>
                    </div>
                    <div className="cv-skill-item">
                        <span className="cv-skill-name">Node.js/Python</span>
                        <div className="cv-skill-bar">
                            <div className="cv-skill-progress" style={{ width: '90%' }}></div>
                        </div>
                    </div>
                    <div className="cv-skill-item">
                        <span className="cv-skill-name">Bases de Datos</span>
                        <div className="cv-skill-bar">
                            <div className="cv-skill-progress" style={{ width: '85%' }}></div>
                        </div>
                    </div>
                    <div className="cv-skill-item">
                        <span className="cv-skill-name">DevOps/Cloud</span>
                        <div className="cv-skill-bar">
                            <div className="cv-skill-progress" style={{ width: '80%' }}></div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
