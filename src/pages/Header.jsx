import { memo, useEffect, useRef } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { Search } from "../components/Search";
import imgBall from "../images/img4.png";

export const Header = memo(() => {
  const { pathname } = useLocation();
  const pathRef = useRef(pathname);

  useEffect(() => {
    if (pathname === "/main" || pathname === "/favorite") {
      pathRef.current = pathname;
    }
  }, [pathname]);

  return (
    <>
      <header className="fixed w-screen bg-gray-200 flex flex-col justify-between text-nowrap z-50 border-pokemon-box text-black text-shadow-pokemon">
        <div className="flex items-end gap-2 px-8 pb-3 justify-between h-30 max-[640px]:px-4 max-[640px]:h-24">
          <Link
            className="text-yellow-400 [text-shadow:3px_3px_0_#2338b0,-3px_-3px_0_#2338b0,3px_-3px_0_#2338b0,-3px_3px_0_#2338b0] font-bold flex font-pokemon text-6xl max-[640px]:text-4xl mr-5 hover:scale-105 transition-all"
            to={"/"}
          >
            PokéMoN
          </Link>
          <Search />
        </div>
        <div className="flex justify-center items-center gap-10 p-1 bg-gray-300 border-pokemon-box max-[640px]:text-xs text-center">
          <Link
            className={`hover:bg-gray-200 border-pokemon-box w-[10%] active:bg-[#b1b1b1] ${pathname === "/main" ? "text-red-600" : pathname !== "/main" && pathname !== "/favorite" && pathRef.current === "/main" ? "text-red-600" : "text-black"}`}
            to={"/main"}
          >
            All
          </Link>
          <Link
            className={`hover:bg-gray-200 border-pokemon-box w-[15%] active:bg-[#b1b1b1] ${pathname === "/favorite" ? "text-red-600" : pathname !== "/main" && pathname !== "/favorite" && pathRef.current === "/favorite" ? "text-red-600" : "text-black"}`}
            to={"/favorite"}
          >
            Favorite
          </Link>
        </div>
      </header>
      <img
        className="w-10 m-10 cursor-pointer bottom-0 right-0 fixed z-50 hover:border-2 border-[#c3c3c3] hover:border-yellow-400 rounded-4xl animate-[spin_3.5s_linear_infinite] max-[640px]:w-8"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        src={imgBall}
        alt="Scroll to Top"
        title="TOP"
      />
      <div>
        <Outlet />
      </div>
    </>
  );
});
