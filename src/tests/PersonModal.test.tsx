import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, test, expect, vi, beforeEach } from "vitest";
import PersonModal from "../components/PersonModal";
import type PersonInterface from "../interfaces/PersonInterface";
import type StarshipInterface from "../interfaces/StarshipInterface";

vi.mock("../api/starshipsApi", () => ({
  default: vi.fn(),
}));

vi.mock("../contexts/FilmsContext", () => ({
  useFilms: vi.fn(() => ({
    films: {
      1: { id: 1, title: "A New Hope" },
      2: { id: 2, title: "Empire Strikes Back" },
    },
  })),
}));

vi.mock("../utils/flowBuilder", () => ({
  default: vi.fn(() => ({
    nodes: [
      { id: "person-1", position: { x: 0, y: 0 }, data: { label: "Luke" } },
    ],
    edges: [],
  })),
}));

import getStarshipList from "../api/starshipsApi";
import flowBuilder from "../utils/flowBuilder";

describe("PersonModal component", () => {
  const mockPerson: PersonInterface = {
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
  };

  const mockOnClose = vi.fn();

  const mockStarships: StarshipInterface[] = [
    {
      id: 9,
      name: "Death Star",
      model: "DS-1 Orbital Battle Station",
      manufacturer:
        "Imperial Department of Military Research, Sienar Fleet Systems",
      cost_in_credits: "1000000000000",
      length: "120000",
      max_atmosphering_speed: "n/a",
      crew: "342,953",
      passengers: "843,342",
      cargo_capacity: "1000000000000",
      consumables: "3 years",
      hyperdrive_rating: "4.0",
      MGLT: "10",
      starship_class: "Deep Space Mobile Battlestation",
      pilots: [],
      films: [1],
      created: "2014-12-10T16:36:50.509000Z",
      edited: "2014-12-20T21:26:24.783000Z",
      url: "https://sw-api.starnavi.io/starships/9/",
    },
    {
      id: 22,
      name: "Imperial shuttle",
      model: "Lambda-class T-4a shuttle",
      manufacturer: "Sienar Fleet Systems",
      cost_in_credits: "240000",
      length: "20",
      max_atmosphering_speed: "850",
      crew: "6",
      passengers: "20",
      cargo_capacity: "80000",
      consumables: "2 months",
      hyperdrive_rating: "1.0",
      MGLT: "50",
      starship_class: "Armed government transport",
      pilots: [13, 14, 1],
      films: [2, 3],
      created: "2014-12-15T13:04:47.235000Z",
      edited: "2014-12-20T21:23:49.900000Z",
      url: "https://sw-api.starnavi.io/starships/22/",
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
    (getStarshipList as any).mockResolvedValue(mockStarships);
  });

  test("renders modal with close button", () => {
    render(<PersonModal person={mockPerson} onClose={mockOnClose} />);
    expect(screen.getByText("✕")).toBeInTheDocument();
  });

  test("calls onClose when close button is clicked", () => {
    render(<PersonModal person={mockPerson} onClose={mockOnClose} />);
    fireEvent.click(screen.getByText("✕"));
    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  test("calls flowBuilder with person, films, and starships", async () => {
    render(<PersonModal person={mockPerson} onClose={mockOnClose} />);

    await waitFor(() => {
      expect(flowBuilder).toHaveBeenCalled();
    });
  });
});
