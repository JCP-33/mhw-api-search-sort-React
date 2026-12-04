import React, { useEffect, useMemo, useState } from "react";
import MonsterCard from "../Components/MonsterCard";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import Header from "../Components/Header";

export default function Home({ monsters, loading, capitalizeWords }) {
  const [type, setType] = useState("");
  const [species, setSpecies] = useState("");
  const [element, setElement] = useState("");
  const [weakness, setWeakness] = useState("");
  const [resistance, setResistance] = useState("");
  const [query, setQuery] = useState("");

  const filteredMonsters = useMemo(() => {
    const results = query.trim().toLowerCase();

    return monsters.filter((monster) => {
      const resultsMatch =
        !results || monster.name?.toLowerCase().includes(results);

      const typeMatch = !type || monster.type === type;
      const speciesMatch = !species || monster.species === species;
      const elementMatch = !element || monster.elements?.includes(element);

      const weaknessMatch =
        !weakness ||
        monster.weaknesses?.some(
          (item) => item.element === weakness && item.stars === 3,
        );

      const resistanceMatch =
        !resistance ||
        monster.resistances?.some((item) => item.element === resistance);

      return (
        resultsMatch &&
        typeMatch &&
        speciesMatch &&
        elementMatch &&
        weaknessMatch &&
        resistanceMatch
      );
    });
  }, [monsters, query, type, species, element, weakness, resistance]);

  return (
    <>
      <Nav />
      <Header monsters={monsters} query={query} setQuery={setQuery} />
      <div id="monsters">
        <div className="container">
          <div className="row">
            <div className="filter__menu">
              <h2 className="filter__menu--title">Filter by:</h2>
              <div className="filter__menu--wrapper">
                <div className="filter__menu--option">
                  <h4>Type:</h4>
                  <select
                    onChange={(event) => setType(event.target.value)}
                    name="type"
                    id="type"
                  >
                    <option value="">Any</option>
                    <option value="small">Small</option>
                    <option value="large">Large</option>
                  </select>
                </div>
                <div className="filter__menu--option">
                  <h4>Species:</h4>
                  <select
                    onChange={(event) => setSpecies(event.target.value)}
                    name="species"
                    id="species"
                  >
                    <option value="">Any</option>
                    <option value="bird wyvern">Bird Wyverns</option>
                    <option value="brute wyvern">Brute Wyverns</option>
                    <option value="fanged wyvern">Fanged Wyverns</option>
                    <option value="fish">Fishes</option>
                    <option value="flying wyvern">Flying Wyverns</option>
                    <option value="herbivore">Herbivores</option>
                    <option value="neopteron">Neopterons</option>
                    <option value="piscine wyvern">Piscine Wyverns</option>
                    <option value="relict">Relicts</option>
                    <option value="wingdrake">Wingdrakes</option>
                    <option value="elder dragon">Elder Dragons</option>
                  </select>
                </div>
                <div className="filter__menu--option">
                  <h4>Element:</h4>
                  <select
                    onChange={(event) => setElement(event.target.value)}
                    name="element"
                    id="element"
                  >
                    <option value="">Any</option>
                    <option value="fire">Fire</option>
                    <option value="water">Water</option>
                    <option value="thunder">Thunder</option>
                    <option value="ice">Ice</option>
                    <option value="dragon">Dragon</option>
                  </select>
                </div>
                <div className="filter__menu--option">
                  <h4>Resistance:</h4>
                  <select
                    onChange={(event) => setResistance(event.target.value)}
                    name="resistance"
                    id="resistance"
                  >
                    <option value="">Any</option>
                    <option value="fire">Fire</option>
                    <option value="water">Water</option>
                    <option value="thunder">Thunder</option>
                    <option value="ice">Ice</option>
                    <option value="dragon">Dragon</option>
                  </select>
                </div>
                <div className="filter__menu--option">
                  <h4>Weakness:</h4>
                  <select
                    onChange={(event) => setWeakness(event.target.value)}
                    name="weakness"
                    id="weakness"
                  >
                    <option value="">Any</option>
                    <option value="fire">Fire</option>
                    <option value="water">Water</option>
                    <option value="thunder">Thunder</option>
                    <option value="ice">Ice</option>
                    <option value="dragon">Dragon</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="monster__list">
              {loading ? (
                <MonsterCard loading={true} />
              ) : filteredMonsters.length === 0 ? (
                <p>Monster does not exist.</p>
              ) : (
                filteredMonsters.map((monster) => (
                  <MonsterCard
                    key={monster.id}
                    monster={monster}
                    loading={loading}
                    capitalizeWords={capitalizeWords}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
