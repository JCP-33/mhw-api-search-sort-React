import React from "react";

export default function Header() {
  return (
    <div className="container">
      <div className="row">
        <div className="banner">
          <h1 className="banner__title">Monster Hunter: World Search and Sort</h1>
          <form className="banner__search">
            <input
              type="text"
              className="banner__search--input"
              placeholder="Monster Name"
            />
            {/* <button className="banner__search--button" type="submit">
                  Search
                </button> */}
          </form>
        </div>
      </div>
    </div>
  );
}
