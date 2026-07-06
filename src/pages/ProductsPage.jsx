import { Link } from "react-router-dom";
// import Footer from "../components/Footer";

export default function ProductsPage() {
  return (
    <>
      {/* <Footer /> */}
      <div className="flex justify-center  items-center gap-10 mt-[50px]">
        <Link
          to="/ProductsPage/1"
          className="text-2xl text-indigo-600  border-amber-100 rounded-[20px]"
        >
          product 1{" "}
        </Link>
        <Link
          to="/ProductsPage/2"
          className="text-2xl text-indigo-600  border-amber-100 rounded-[20px]"
        >
          {" "}
          product 2{" "}
        </Link>
        <Link
          to="/ProductsPage/3"
          className="text-2xl text-indigo-600  border-amber-100 rounded-[20px]"
        >
          {" "}
          product 3{" "}
        </Link>
      </div>
    </>
  );
}
