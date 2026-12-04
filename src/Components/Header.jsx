import React, { useState } from "react";

export default function Header({ monsters, query, setQuery, }) {

  const searchedMonsters = monsters.filter((monster) => {
    return monster.name.toLowerCase().includes(query)
  });

  return (
    <div className="container">
      <div className="row">
        <div className="banner">
          <h1 className="banner__title">
            Monster Hunter: World Search and Sort
          </h1>
          <form id="banner__search">
            <input
              name="monster"
              type="text"
              className="banner__search--input"
              placeholder="Search Monster"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </form>
        </div>
      </div>
    </div>
  );
}
