import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useFilterList } from "../hooks/useFilterList";

export const Detail = () => {
  const list = useFilterList();
  const [clicked, setClicked] = useState(false);
  const params = useParams();
  const selectPokemon = list.find((el) => el.id === Number(params.id));

  const navigate = useNavigate();
  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/", { replace: true });
  };

  return (
    <section
      className="flex justify-center items-center min-h-dvh pt-30 bg-gray-200 text-black border-pokemon-box animate-fade-in select-none text-shadow-pokemon"
      onClick={goBack}
    >
      {selectPokemon ? (
        <div
          className="flex justify-center items-center border-2 border-pokemon-box max-w-100 aspect-[3/4] mx-15 p-4 shadow-2xl bg-[#10113e] inset-shadow-[2px_4px_5px_rgba(255,255,255,1)] max-[640px]:max-w-90 max-[640px]:mx-5 max-[640px]:p-3"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative flex flex-col justify-between items-center max-w-90 pt-4 pb-2 px-3 gap-5 aspect-[3/4] bg-white inset-shadow-[1px_1px_10px_white] max-[640px]:text-xs max-[640px]:max-w-80">
            <h1 className="text-4xl text-nowrap px-5 py-1 font-semibold border-pokemon-box text-center cursor-pointer active:bg-[#ededed] max-[640px]:text-3xl">
              {selectPokemon.name}
            </h1>
            <p className="absolute text-[#6e6e6e] top-20 font-medium max-[640px]:top-18">
              {selectPokemon.species[0].genus}
            </p>
            <button
              onClick={(e) => {
                setClicked((prev) => !prev);
                e.stopPropagation();
              }}
              aria-label={selectPokemon.name}
              className="absolute top-30 cursor-pointer inset-shadow-[-2px_-2px_20px_rgba(0,0,0,0.2)] shadow-[0px_10px_20px_rgba(0,0,0,0.2)] aspect-square rounded-[50%] min-w-[70%] max-[640px]:max-w-[50%] max-[640px]:top-25 "
            >
              <img
                className={`absolute w-[100%] p-5 top-0 left-0 transition-all duration-300 ${clicked ? "scale-0" : "z-10"} `}
                src={selectPokemon.imgFront}
                alt=""
              />

              <img
                className={`absolute w-[100%] p-5 top-0 left-0 transition-all duration-300 ${clicked ? "z-10" : "scale-0"}`}
                src={selectPokemon.imgBack}
                alt=""
              />
            </button>
            <div className="border-pokemon-box cursor-pointer active:bg-[#ededed] ">
              <p className="px-6 py-2 font-semibold">
                {selectPokemon.description}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <button
          className="border-pokemon-box px-4 py-2 cursor-pointer hover:bg-gray-300 active:invert-75"
          onClick={goBack}
        >
          ?????
        </button>
      )}
    </section>
  );
};
