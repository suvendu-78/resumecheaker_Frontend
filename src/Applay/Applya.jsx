import Head from "./Head.jsx";
import Footer from "./Footer.jsx";
import { Outlet } from "react-router-dom";

const Applay = () => {
  return (
    <>
      <Head />
      <Outlet />
      <Footer />
    </>
  );
};
export default Applay;
