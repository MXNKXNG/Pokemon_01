import { Route, Routes } from "react-router";
import { Detail } from "./pages/Detail";
import { Favorite } from "./pages/Favorite";
import { Header } from "./pages/Header";
import { Home } from "./pages/Home";
import { Main } from "./pages/Main";

export default function App() {
  return (
    <>
      <Routes>
        <Route index element={<Home />} />
        <Route path="/" element={<Header />}>
          <Route path="/main" element={<Main />} />
          <Route path="/favorite" element={<Favorite />} />
          <Route path="/:id" element={<Detail />} />
        </Route>
      </Routes>
    </>
  );
}
