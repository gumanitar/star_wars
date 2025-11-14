import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import getFilmsList from "../api/filmsApi";
import type FilmInterface from "../interfaces/FilmInterface";

type FilmsContextType = {
  filmsList: FilmInterface[];
};

const FilmsContext = createContext<FilmsContextType | undefined>(undefined);

export const useFilms = () => {
  const context = useContext(FilmsContext);
  if (!context) throw new Error("useFilms must be used within a FilmsProvider");
  return context;
};

export const FilmsProvider = ({ children }: { children: ReactNode }) => {
  const [filmsList, setFilmsList] = useState<FilmInterface[]>([]);

  useEffect(() => {
    const fetchFilms = async () => {
      try {
        const fetchedFilms = await getFilmsList();
        if (Array.isArray(fetchedFilms) && fetchedFilms.length > 0) {
          setFilmsList(fetchedFilms);
        }
      } catch (error) {
        throw error
      }
    };

    fetchFilms();
  }, []);

  return (
    <FilmsContext.Provider value={{ filmsList }}>
      {children}
    </FilmsContext.Provider>
  );
};

export default FilmsContext;
