import { Link } from "react-router-dom";

export default function MonsterCard({ monster, capitalizeWords, loading }) {
  return (
    <>
      {loading ? (
        new Array(58).fill(null).map((_, index) => (
          <div className="monster" key={index}>
            <div className="monster__content">
              <div className="monster__img--wrapper">
                <div className="monster__img--skeleton"></div>
                <div className="monster__title monster__title--skeleton"></div>
              </div>
              <div className="monster__specs">
                <div className="monster__para monster__para--skeleton"></div>
                <div className="monster__para monster__para--skeleton"></div>
                <div className="monster__para monster__para--skeleton"></div>
              </div>
            </div>
          </div>
        ))
      ) : (
        <Link to={`/${monster.id}`} className="monster" key={monster.id}>
          <div className="monster__content">
            <figure className="monster__img--wrapper">
              <img
                src={`${process.env.PUBLIC_URL}/monsters/${monster.name}.png`}
                alt=""
                className="monster__img"
              />
              <figcaption className="monster__title">{monster.name}</figcaption>
            </figure>
            <div className="monster__specs">
              <p className="monster__para monster__type">
                <b>Type:</b> {capitalizeWords(monster.type)}
              </p>
              <p className="monster__para monster__species">
                <b>Species:</b> {capitalizeWords(monster.species)}
              </p>
              <p className="monster__para monster__element">
                <b>Elements:</b>{" "}
                {capitalizeWords(monster.elements.join(", ")) || "None"}
              </p>
            </div>
          </div>
        </Link>
      )}
    </>
  );
}
