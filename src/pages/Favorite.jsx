import { useNavigate, useSearchParams } from "react-router";
import { PokemonView } from "../components/PokemonView";
import { useFilterList } from "../hooks/useFilterList";

export const Favorite = () => {
  const [searchParams] = useSearchParams();
  const q = searchParams.get("search");
  const list = useFilterList({ query: q, favoriteOnly: true });
  const navigate = useNavigate();

  return (
    <section className="flex pt-42 pb-10 pr-5 pl-5 min-[640px]:pt-48 text-shadow-pokemon">
      <ul className="flex flex-wrap gap-2 w-full justify-center">
        {list.length ? (
          list.map((el) => <PokemonView el={el} key={el.id} />)
        ) : (
          <button
            onClick={() => navigate(-1)}
            className="border-pokemon-box p-4 m-5 cursor-pointer max-[640px]:m-0 max-[640px]:text-xs hover:bg-gray-200 active:invert-100"
          >
            Please click the “Like” button
          </button>
        )}
      </ul>
    </section>
  );
};
