import React, { useEffect, useState } from "react";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function Monster({ capitalizeWords }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const [monster, setMonster] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchMonster() {
    const { data } = await axios.get(`https://mhw-db.com/monsters/${id}`);
    setMonster(data);
  }

  useEffect(() => {
    fetchMonster();
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, []);

  return (
    <div>
      <Nav />
      <div className="container">
        <div className="row">
          <button onClick={() => navigate("/")} className="back-btn">
            ← Back
          </button>
          {loading ? (
            <>
              <div className="monster-page__title monster-page__title--skeleton"></div>
              <figure className="monster-page__img--wrapper monster-page__img--wrapper--skeleton"></figure>
              <div className="monster-page__prop--wrapper">
                <h2 className="monster-page__prop--title">Description:</h2>
                <div className="monster-page__prop--para monster-page__prop--para--skeleton"></div>
                <div className="monster-page__prop--para monster-page__prop--para--skeleton"></div>
                <div className="monster-page__prop--para monster-page__prop--para--skeleton"></div>
              </div>
              <div className="monster-page__prop--wrapper">
                <h2 className="monster-page__prop--title">Type:</h2>
                <div className="monster-page__prop--para monster-page__prop--para--skeleton"></div>
              </div>
              <div className="monster-page__prop--wrapper">
                <h2 className="monster-page__prop--title">Species:</h2>
                <div className="monster-page__prop--para monster-page__prop--para--skeleton"></div>
              </div>
              <div className="monster-page__prop--wrapper">
                <h2 className="monster-page__prop--title">Elements:</h2>
                <div className="monster-page__prop--para monster-page__prop--para--skeleton"></div>
              </div>
              <div className="monster-page__prop--wrapper">
                <h2 className="monster-page__prop--title">Weaknesses:</h2>
                <div className="monster-page__prop--para monster-page__prop--para--skeleton"></div>
              </div>
              <div className="monster-page__prop--wrapper">
                <h2 className="monster-page__resistances--title">
                  Resistances:
                </h2>
                <div className="monster-page__prop--para monster-page__prop--para--skeleton"></div>
              </div>
            </>
          ) : (
            <>
              <h1 className="monster-page__title">{monster.name}</h1>
              <figure className="monster-page__img--wrapper">
                <img src={`${process.env.PUBLIC_URL}/monsters/${monster.name}.png`} alt="" />
              </figure>
              <div className="monster-page__prop--wrapper">
                <h2 className="monster-page__prop--title">Description:</h2>
                <p className="monster-page__prop--para">
                  {monster.description}
                </p>
              </div>
              <div className="monster-page__prop--wrapper">
                <h2 className="monster-page__prop--title">Type:</h2>
                <p className="monster-page__prop--para">
                  {capitalizeWords(monster.type)}
                </p>
              </div>
              <div className="monster-page__prop--wrapper">
                <h2 className="monster-page__prop--title">Species:</h2>
                <p className="monster-page__prop--para">
                  {capitalizeWords(monster.species)}
                </p>
              </div>
              <div className="monster-page__prop--wrapper">
                <h2 className="monster-page__prop--title">Elements:</h2>
                <p className="monster-page__prop--para">
                  {capitalizeWords(monster.elements?.join(", ")) || "None"}
                </p>
              </div>
              <div className="monster-page__prop--wrapper">
                <h2 className="monster-page__prop--title">Weaknesses:</h2>
                <p className="monster-page__prop--para">
                  {monster.weaknesses
                    ?.map((weak) => capitalizeWords(weak.element))
                    .join(", ") || "None"}
                </p>
              </div>
              <div className="monster-page__prop--wrapper">
                <h2 className="monster-page__prop--title">Resistances:</h2>
                <p className="monster-page__prop--para">
                  {monster.resistances
                    ?.map((resist) => capitalizeWords(resist.element))
                    .join(", ") || "None"}
                </p>
              </div>
            </>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
