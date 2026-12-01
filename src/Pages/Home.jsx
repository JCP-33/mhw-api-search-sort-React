import React, { useEffect, useState } from "react";
import MonsterCard from "../Components/MonsterCard";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import Header from "../Components/Header";
import axios from "axios";

export default function Home({monsters, loading, capitalizeWords}) {

  return (
    <>
      <Nav />
      <Header />
      <div id="monsters">
        <div className="container">
          <div className="row">
            <div className="filter__menu">
              <h2 className="filter__menu--title">Filter by:</h2>
              <div className="filter__menu--wrapper">
                <div className="filter__menu--option">
                  <h4>Type:</h4>
                  <select defaultValue={"Type"} name="type" id="type">
                    <option value="">Any</option>
                    <option value="small">Small</option>
                    <option value="large">Large</option>
                  </select>
                </div>
                <div className="filter__menu--option">
                  <h4>Species:</h4>
                  <select defaultValue={"Species"} name="species" id="species">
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
                  <select defaultValue={"Element"} name="element" id="element">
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
                    defaultValue={"Resistance"}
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
                    defaultValue={"Weakness"}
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
              <MonsterCard monsters={monsters} loading={loading} capitalizeWords={capitalizeWords} />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
