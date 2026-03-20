import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./screens/home/App";
import { MovieDetails } from "./screens/movie/MovieDetails";
import { Layout } from "./components/Layout";

export function MainRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<App />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
