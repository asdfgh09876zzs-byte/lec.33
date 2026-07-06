import { Route, Routes } from "react-router-dom";
import Homepage from "../pages/Homepage";
import AboutPage from "../pages/AboutPage";
import Contactpage from "../pages/Contactpage";
import ProductsPage from "../pages/ProductsPage";
import Singleproduct from "../pages/Singleproduct";
import MainLayout from "../layouts/MainLayout";

export default function AppRouter() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Homepage />} />
          <Route path="AboutPage" element={<AboutPage />} />
          <Route path="Contactpage" element={<Contactpage />} />

          <Route path="ProductsPage" element={<ProductsPage />} />
          <Route
            path="ProductsPage/:ProductNumber"
            element={<Singleproduct />}
          />
        </Route>

        <Route path="*" element={<h2>not found pag</h2>} />
      </Routes>
    </>
  );
}
