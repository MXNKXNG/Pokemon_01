import { useMemo } from "react";
import { useSelector } from "react-redux";

export const useFilterList = (check = {}) => {
  const { query = "", favoriteOnly = false } = check;
  const pokemonData = useSelector((state) => state.pokemon);

  const filterList = useMemo(() => {
    const q = (query || "").trim();
    const list = favoriteOnly
      ? pokemonData.data.filter((el) => el.like)
      : pokemonData.data;
    return q ? list.filter((el) => el.name.includes(q)) : list;
  }, [pokemonData, favoriteOnly, query]);

  return filterList;
};
