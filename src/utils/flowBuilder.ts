import type PersonInterface from "../interfaces/PersonInterface";
import type FilmInterface from "../interfaces/FilmInterface";
import type StarshipInterface from "../interfaces/StarshipInterface";

export default function flowBuilder(
  person: PersonInterface,
  filmsList: FilmInterface[],
  starshipList: StarshipInterface[]
) {
  const filmsId = person.films ?? [];

  const personNode = {
    id: `person-${person.id}`,
    position: { x: 0, y: 0 },
    data: { label: person.name },
  };

  const filmNodes = filmsList
    .filter((film) => filmsId.includes(film.id))
    .map((film, i) => ({
      id: `film-${film.id}`,
      position: { x: i * 200, y: 100 },
      data: { label: film.title },
    }));

  const starshipNodes = starshipList.map((ship, i) => ({
    id: `ship-${ship.id}`,
    position: { x: i * 200, y: 200 },
    data: { label: ship.name },
  }));

  const nodes = [personNode, ...filmNodes, ...starshipNodes];

  const filmEdges = filmsId.map((filmId) => ({
    id: `edge-person-${filmId}`,
    source: `person-${person.id}`,
    target: `film-${filmId}`,
  }));

  const filmStarshipEdges = filmsList
    .filter((film) => filmsId.includes(film.id))
    .flatMap((film) => {
      const commonStarships = film.starships.filter((shipId) =>
        person.starships.includes(shipId)
      );
      return commonStarships.map((shipId) => ({
        id: `edge-film-${film.id}-ship-${shipId}`,
        source: `film-${film.id}`,
        target: `ship-${shipId}`,
      }));
    });

  const edges = [...filmEdges, ...filmStarshipEdges];

  return { nodes, edges };
}
