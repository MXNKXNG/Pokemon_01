import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router";
import { PokemonView } from "../components/PokemonView";
import { useFilterList } from "../hooks/useFilterList";
import { fetchPokemon } from "../RTK/thunk";

export const Main = () => {
  const [searchParams] = useSearchParams();
  const q = searchParams.get("search");
  const list = useFilterList({ query: q });

  const dispatch = useDispatch();

  const pokemonData = useSelector((state) => state.pokemon);

  useEffect(() => {
    if (pokemonData.status === "idle") {
      dispatch(fetchPokemon(151));
    }
  }, [dispatch, pokemonData.status]);

  return (
    <section className="flex pt-42 pb-10 px-5 min-[640px]:pt-48">
      <ul className="flex flex-wrap gap-2 w-full justify-center">
        {list.map((el) => (
          <PokemonView el={el} key={el.id} />
        ))}
      </ul>
    </section>
  );
};
