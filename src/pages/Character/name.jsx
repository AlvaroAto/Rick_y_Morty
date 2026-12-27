import React, { useState, useEffect } from "react";

// assets
import loadGif from "../../assets/img/loading-portal.gif";
import back from "../../assets/img/back.svg";

// components
import FooterLogo from "../../components/FooterLogo/FooterLogo";
import Image from "../../components/Image/Image";
import Title from "../../components/Title/Title";

// containers
import Header from "../../containers/Header/Header";
import Main from "../../containers/Main/Main";
import ModalContent from "../../containers/MainModal/ModalContent/ModalContent";
import Footer from "../../containers/Footer/Footer";
import Section from "../../containers/Section/Section";
import ColoredDiv from "../../containers/ColoredDiv/ColoredDiv";
import Div from "../../containers/Div/Div";

// hooks & routing
import { useCharacters } from "../../services/rickandmorty/rickandmorty-services";
import { Link, useParams } from "react-router-dom";

const NUMERIC_ID_RE = /^\d+$/;

const CharacterDetail = () => {
  const params = useParams();
  const characterService = useCharacters();
  const [selectedCharacter, setSelectedCharacter] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    const id = params.id || "";
    if (!NUMERIC_ID_RE.test(id)) {
      setError("ID de personaje no válido.");
      return;
    }

    const getCharacterInfo = async (url) => {
      try {
        const characterRequest = await characterService.getCharacter(url);
        if (!characterRequest?.data) {
          setError("Personaje no encontrado.");
          return;
        }
        setSelectedCharacter(characterRequest.data);
      } catch {
        setError("No se pudo cargar el personaje.");
      }
    };

    getCharacterInfo(`https://rickandmortyapi.com/api/character/${id}`);
  }, [params.id]);

  if (error) {
    return (
      <Main>
        <Header />
        <Section>
          <Title title="Personaje no encontrado" subtitle={error} />
          <Div color="#00686B">
            <Link to="/characters">
              <img src={back} alt="" />
              back
            </Link>
          </Div>
        </Section>
        <Footer>
          <FooterLogo />
        </Footer>
      </Main>
    );
  }

  if (!Object.prototype.hasOwnProperty.call(selectedCharacter, "url")) {
    return (
      <div id="loading">
        <img src={loadGif} alt="cargando..." />
      </div>
    );
  }

  return (
    <Main>
      <Header />
      <Section>
        <>
          <Title title={selectedCharacter.name} />
          <Image image={selectedCharacter.image} alt={selectedCharacter.name} />
          <ColoredDiv color="rgba(0, 177, 183, 0.4)">
            <ModalContent
              id={selectedCharacter.id}
              name={selectedCharacter.name}
              status={selectedCharacter.status}
              species={selectedCharacter.species}
              type={selectedCharacter.type}
              gender={selectedCharacter.gender}
              origin={selectedCharacter.origin?.name}
              location={selectedCharacter.location?.name}
            />
          </ColoredDiv>
          <Div color="#00686B">
            <Link to="/characters">
              <img src={back} alt="" />
              back
            </Link>
          </Div>
        </>
      </Section>
      <Footer>
        <FooterLogo />
      </Footer>
    </Main>
  );
};

export default CharacterDetail;
