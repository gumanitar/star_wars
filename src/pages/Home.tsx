import { useEffect, useState } from "react";

import "@xyflow/react/dist/style.css";

import { getPeopleList } from "../api/peopleApi";
import type PersonInterface from "../interfaces/PersonInterface";
import PeopleList from "../components/PeopleList";
import PersonModal from "../components/PersonModal";

export default function Home() {
  const [peopleList, setPeopleList] = useState<PersonInterface[] | null>(null);
  const [pagination, setPagination] = useState({
    next: "",
    previous: "",
  });

  const fetchPeople = async (url?: string) => {
    const data = await getPeopleList(url);
    setPeopleList(data.results);
    setPagination({
      next: data.next,
      previous: data.previous,
    });
  };

  useEffect(() => {
    fetchPeople();
  }, []);

  const [selectedPerson, setSelectedPerson] = useState<PersonInterface | null>(
    null
  );
  const handlePersonClick = (person: PersonInterface) => {
    setSelectedPerson(person);
  };

  return (
    <div className="flex justify-center mt-20">
      <div className="w-96 h-[600px] flex flex-col">
        <div className="flex-1 overflow-y-auto">
          {!selectedPerson ? (
            <PeopleList
              peopleList={peopleList ?? []}
              handlePersonClick={handlePersonClick}
            />
          ) : (
            <PersonModal
              person={selectedPerson}
              onClose={() => setSelectedPerson(null)}
            />
          )}
        </div>

        <div className="flex justify-between">
          <button
            type="button"
            className="rounded-md bg-gray-600 px-3 py-2 text-sm font-semibold text-white  hover:bg-gray-500"
            onClick={() => fetchPeople(pagination.previous)}
          >
            previous
          </button>
          <button
            type="button"
            className="rounded-md bg-gray-600 px-3 py-2 text-sm font-semibold text-white  hover:bg-gray-500"
            onClick={() => fetchPeople(pagination.next)}
          >
            next
          </button>
        </div>
      </div>
    </div>
  );
}
