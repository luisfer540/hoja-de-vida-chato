
import { useRef } from "react";
import "../../../Styles/Index/Header/CvModal/ATS.css"

export const CvATSContent = () => {
  const pdfRef = useRef(null); // Declaración correcta
  return (
    <div
      id="cv-ats-content"
      className="cv-ats-print"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        opacity: 0,
        pointerEvents: 'none',
        zIndex: -1
      }}
    >


      <h1>Luis Fernando Agudelo Gutiérrez</h1>
      <p><strong>Perfil Profesional:</strong> Tecnólogo en Obras Civiles con sólida experiencia en supervisión de obra, interventoría y ejecución de proyectos de infraestructura. Especializado en control de calidad, seguridad en obra y coordinación técnica en campo.</p>

      <h2>Experiencia Laboral</h2>
      <ul>
        <li><strong>G-Vial S.A.S</strong> – Supervisor de Obra (2023 - 2024)</li>
        <li><strong>Work Construcciones S.A.S</strong> – Encargado de Obra (2021 - 2022)</li>
        <li><strong>Constructora Berlín S.A.S</strong> – Supervisor de Obra (2016 - 2020)</li>
        <li><strong>CGR S.A.S</strong> – Inspector de Interventoría (2015)</li>
        <li><strong>Inmag S.A.S</strong> – Residente de Obra (2014 - 2015)</li>
        <li><strong>GNG S.A.S</strong> – Inspector de Interventoría (2013)</li>
        <li><strong>SENA</strong> – Encargado de Obra (Pasantía, 2012)</li>
      </ul>

      <h2>Certificaciones</h2>
      <ul>
        <li>Tecnólogo en Obras Civiles - SENA</li>
        <li>Seguridad Industrial</li>
        <li>Costos y Presupuestos</li>
        <li>Interpretación de Planos Estructurales</li>
        <li>Microsoft Project</li>
        <li>Excel aplicado a levantamientos topográficos</li>
        <li>Pinturas, Estucos, Mármoles y Granitos</li>
        <li>Análisis y Desarrollo de Software</li>
      </ul>
    </div>
  );
};
