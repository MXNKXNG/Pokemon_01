import { memo } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router";
import { pokemonSlice } from "../RTK/slice";

export const PokemonView = memo(({ el }) => {
  const dispatch = useDispatch();

  return (
    <div className="border-pokemon-box text-black min-w-50 aspect-square bg-gray-200 cursor-pointer text-center flex flex-col text-nowrap truncate text-shadow-pokemon hover:bg-gray-300 hover:scale-105 transition-all shadow-[1px_2px_5px_rgba(0,0,0,0.2)] max-[640px]:min-w-40 max-[640px]:text-xs">
      <button
        className={`flex items-center justify-center w-8 h-8 cursor-pointer m-1.5 px-1.5 border-pokemon-box max-[640px]:w-6 max-[640px]:h-6 py-1 ${el.like ? "text-red-500 bg-amber-100 hover:bg-amber-200" : " hover:bg-gray-100"}`}
        aria-pressed={el.like}
        aira-label={el.like ? "찜 해체" : "찜 하기"}
        onClick={() => {
          dispatch(pokemonSlice.actions.toggleFavorite(el.id));
        }}
      >
        {el.like ? "★" : "☆"}
      </button>
      <Link
        className=" h-full w-full flex flex-col justify-between items-center"
        to={`/${el.id}`}
      >
        <img
          className="px-5 rounded-full sh drop-shadow-[3px_5px_10px_rgba(0,0,0,0.4)]"
          src={el.imgFront}
          alt={el.name}
        />
        <p className="mb-2 px-1 font-semibold">{el.name}</p>
      </Link>
    </div>
  );
});
