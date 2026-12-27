import React from "react";
import { Link } from "react-router-dom";

// styled-components
import FormDiv from "./Form-style";
import Title from "../../components/Title/Title";
import FooterLogo from "../../components/FooterLogo/FooterLogo";

// containers
import Main from "../../containers/Main/Main";
import Header from "../../containers/Header/Header";
import Footer from "../../containers/Footer/Footer";

const Contact = () => {
  return (
    <Main>
      <Header />
      <FormDiv>
        <Title title="Contacto" />
        <div className="contact-card">
          <p>
            Este sitio es un proyecto educativo y demo de portfolio construido con
            React y la API pública de Rick and Morty. No recoge datos personales ni
            dispone de formulario de correo activo.
          </p>
          <p>
            Si quieres contactar con el autor o revisar el código fuente del
            proyecto, puedes hacerlo directamente a través de GitHub:
          </p>
          <div className="contact-actions">
            <a
              href="https://github.com/AlvaroAto"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-btn"
            >
              Ver perfil en GitHub
            </a>
            <Link to="/characters" className="contact-btn secondary">
              Explorar personajes
            </Link>
          </div>
        </div>
      </FormDiv>
      <Footer>
        <FooterLogo />
      </Footer>
    </Main>
  );
};

export default Contact;
