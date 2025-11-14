import type PersonInterface from "../interfaces/PersonInterface";

export default function PeopleList({
  peopleList,
  handlePersonClick,
}: {
  peopleList: PersonInterface[];
  handlePersonClick: (person: PersonInterface) => void;
}) {

  return (
    <ul role="list" className="divide-y divide-gray/5">
      {peopleList.map((person) => (
        <li onClick={() => handlePersonClick(person)} key={person.id} className="flex justify-between gap-x-3 py-3">
          <div className="flex min-w-0 gap-x-4">
            <div className="min-w-0 flex-auto">
              <p className="text-sm/6 font-semibold text-gray">
                {person.name}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
