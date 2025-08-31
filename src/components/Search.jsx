import { memo, useRef } from "react";
import { useSearchParams } from "react-router";
import imgSearch from "../images/img2.png";

export const Search = memo(() => {
  const [searchParams, setSearchParams] = useSearchParams();
  const textRef = useRef();

  const onSubmit = (e) => {
    e.preventDefault();
    const next = new URLSearchParams(searchParams);
    const textTrim = textRef.current.value.trim();
    textTrim ? next.set("search", textTrim) : next.delete("search");
    setSearchParams(next, { replace: true });
    textRef.current.value = "";
  };

  return (
    <section className="">
      <form className="max-[640px]:text-xs" method="get" onSubmit={onSubmit}>
        <img className="w-15" src={imgSearch} alt="검색창 상단 이미지" />
        <input
          className=" bg-white border-3 border-pokemon-box p-1.5 text-shadow-pokemon outline-none focus:border-3 focus:border-[#2338b0] max-[640px]:w-30 "
          type="text"
          name="search"
          ref={textRef}
          autoComplete="off"
        />
        <button
          className="p-1.5 mx-2 w-20 border-3 border-pokemon-box text-shadow-pokemon cursor-pointer hover:bg-gray-300 active:bg-[#b1b1b1] max-[640px]:w-15"
          type="submit"
        >
          검색
        </button>
      </form>
    </section>
  );
});
