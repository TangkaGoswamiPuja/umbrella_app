import { Outlet, useLocation } from "react-router";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import WeatherBackground from "../components/layout/WeatherBackground";

const Mainlayout = () => {
  const { pathname } = useLocation();
  return (
    <div className="flex min-h-screen flex-col">
      <WeatherBackground />
      <Header />
      {/* key: page bodlale notun page smooth-bhabe uthe ashe */}
      <main key={pathname} className="w-full flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Mainlayout;
