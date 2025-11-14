import { ReactFlow, Background, Controls } from "@xyflow/react";
import type PersonInterface from "../interfaces/PersonInterface";
import type StarshipInterface from "../interfaces/StarshipInterface";
import { useEffect, useState, useMemo } from "react";
import { useFilms } from "../contexts/FilmsContext";
import flowBilder from "../utils/flowBuilder";

import getStarshipList from "../api/starshipsApi";

export default function PersonModal({
  person,
  onClose,
}: {
  person: PersonInterface;
  onClose: () => void;
}) {
  const { filmsList } = useFilms();
  const [starshipList, setStarshipList] = useState<StarshipInterface[]>([]);
  const starshipsId = person.starships ?? [];

  useEffect(() => {
    const fetchStarships = async () => {
      const data = await getStarshipList(starshipsId);
      setStarshipList(data);
    };

    if (starshipsId.length > 0) {
      fetchStarships();
    }
  }, [starshipsId]);

  const { nodes, edges } = useMemo(
    () => flowBilder(person, filmsList, starshipList),
    [person, filmsList, starshipList]
  );

  return (
    <div className="fixed inset-0 bg-[rgba(0,0,0,0.6)] flex items-center justify-center">
      <div className="w-[80vw] h-[80vh] bg-white rounded-[12px] relative">
        <button
          onClick={onClose}
          className="absolute top-[10px] right-[10px] z-[10]"
        >
          ✕
        </button>

        <ReactFlow nodes={nodes} edges={edges} fitView>
          <Background />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}
