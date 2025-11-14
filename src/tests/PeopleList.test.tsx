import { render, screen, fireEvent } from "@testing-library/react";
import { describe, test, expect, vi } from "vitest";
import PeopleList from "../components/PeopleList";

describe("PeopleList", () => {
  const people = [
    {
      id: 1,
      name: "Luke Skywalker",
      height: "172",
      mass: "77",
      hair_color: "blond",
      skin_color: "fair",
      eye_color: "blue",
      birth_year: "19BBY",
      gender: "male",
      homeworld: 1,
      films: [2, 6, 3, 1, 7],
      species: [1],
      vehicles: [14, 30],
      starships: [12, 22],
      created: "2014-12-09T13:50:51.644000Z",
      edited: "2014-12-20T21:17:56.891000Z",
      url: "https://sw-api.starnavi.io/people/1/",
    },
  ];

  const handleClick = vi.fn();

  test("renders people list", () => {
    render(<PeopleList peopleList={people} handlePersonClick={handleClick} />);

    expect(screen.getByText("Luke Skywalker")).toBeInTheDocument();
  });

  test("calls handlePersonClick on click", () => {
    render(<PeopleList peopleList={people} handlePersonClick={handleClick} />);

    fireEvent.click(screen.getByText("Luke Skywalker"));

    expect(handleClick).toHaveBeenCalledWith(people[0]);
  });
});
