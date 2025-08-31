import { useMemo } from "react";
import { Link } from "react-router";
import imgEven from "../images/img.jpg";
import imgBall from "../images/img4.png";
import imgOdd from "../images/img5.jpg";

export const Home = () => {
  const img = useMemo(() => {
    return Date.now() % 2 === 0 ? imgOdd : imgEven;
  }, []);

  return (
    <section className=" flex flex-col justify-center items-center bg-gray-200 h-screen p-20">
      <img
        className="text-gray-600 max-w-[80%] max-h-[80%] aspect-auto border-5 border-t-white border-l-white shadow-[5px_5px_10px]"
        src={img}
        alt="Home image"
      />
      <Link className="m-5" to={"/main"}>
        <img
          className="w-15 max-[640px]:w-12 animate-[bounce_1.2s_linear_infinite] border-2 border-[#c3c3c3] rounded-full shadow-[0px_10px_20px_rgba(0,0,0,0.2)] hover:border-2 hover:border-yellow-400"
          src={imgBall}
          alt="Go to the main page"
          title="Go to the main"
        />
      </Link>
    </section>
  );
};
