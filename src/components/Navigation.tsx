import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import AccountMenu from "./AccountMenu";
import logo from "../assets/Caffito_Agro.png";
import {
  FaHome,
  FaCog,
  FaBars,
  FaTimes,
  FaPaw,
  FaWeight,
  FaBox,
  FaUtensils,
  FaHeartbeat,
  FaBaby,
  FaWarehouse,
  FaHistory,
} from "react-icons/fa";

const Navigation: React.FC = () => {
  const location = useLocation();
  const currentPath = location.pathname;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const getNavItemClass = (path: string) => {
    const baseClass =
      "px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 cursor-pointer";
    const isActive =
      path === "/" ? currentPath === "/" : currentPath.startsWith(path);

    if (isActive) {
      if (path === "/") return `${baseClass} bg-blue-600 text-white`;
      if (path === "/agro/animales")
        return `${baseClass} bg-green-600 text-white`;
      if (path === "/agro/pesos") return `${baseClass} bg-blue-600 text-white`;
      if (path === "/agro/productos")
        return `${baseClass} bg-purple-600 text-white`;
      if (path === "/agro/dietas")
        return `${baseClass} bg-orange-600 text-white`;
      if (path === "/agro/sanidad") return `${baseClass} bg-red-600 text-white`;
      if (path === "/agro/reproduccion")
        return `${baseClass} bg-pink-600 text-white`;
      if (path === "/agro/corrales")
        return `${baseClass} bg-yellow-600 text-white`;
      if (path === "/agro/historial-dietas")
        return `${baseClass} bg-indigo-600 text-white`;
      if (path === "/configuracion")
        return `${baseClass} bg-gray-600 text-white`;
      if (path === "/cuenta") return `${baseClass} bg-teal-600 text-white`;
      return `${baseClass} bg-gray-700 text-white`;
    }

    return `${baseClass} text-gray-300 hover:bg-gray-700 hover:text-white`;
  };

  return (
    <nav className="bg-gray-800 w-full z-50">
      <div className="flex items-center justify-between h-16 w-full">
        <div className="flex items-center w-full">
          <div className="flex-shrink-0 px-5">
            <Link to="/" className="text-white font-bold">
              <img src={logo} alt="Logo" className="w-24 h-16" />
            </Link>
          </div>
          <div className="block w-full">
            <div className="flex w-full items-baseline justify-between space-x-4">
              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-4">
                <Link to="/" className={getNavItemClass("/")}>
                  <FaHome className="w-5 h-5" />
                  <span className="hidden xl:inline">Inicio</span>
                </Link>

                <Link
                  to="/agro/animales"
                  className={getNavItemClass("/agro/animales")}
                >
                  <FaPaw className="w-5 h-5" />
                  <span className="hidden xl:inline">Animales</span>
                </Link>
                <Link
                  to="/agro/pesos"
                  className={getNavItemClass("/agro/pesos")}
                >
                  <FaWeight className="w-5 h-5" />
                  <span className="hidden xl:inline">Pesos</span>
                </Link>
                <Link
                  to="/agro/productos"
                  className={getNavItemClass("/agro/productos")}
                >
                  <FaBox className="w-5 h-5" />
                  <span className="hidden xl:inline">Productos</span>
                </Link>
                <Link
                  to="/agro/dietas"
                  className={getNavItemClass("/agro/dietas")}
                >
                  <FaUtensils className="w-5 h-5" />
                  <span className="hidden xl:inline">Dietas</span>
                </Link>
                <Link
                  to="/agro/sanidad"
                  className={getNavItemClass("/agro/sanidad")}
                >
                  <FaHeartbeat className="w-5 h-5" />
                  <span className="hidden xl:inline">Sanidad</span>
                </Link>
                <Link
                  to="/agro/reproduccion"
                  className={getNavItemClass("/agro/reproduccion")}
                >
                  <FaBaby className="w-5 h-5" />
                  <span className="hidden xl:inline">Reproducción</span>
                </Link>
                <Link
                  to="/agro/corrales"
                  className={getNavItemClass("/agro/corrales")}
                >
                  <FaWarehouse className="w-5 h-5" />
                  <span className="hidden xl:inline">Corrales</span>
                </Link>
                <Link
                  to="/agro/historial-dietas"
                  className={getNavItemClass("/agro/historial-dietas")}
                >
                  <FaHistory className="w-5 h-5" />
                  <span className="hidden xl:inline">Historial</span>
                </Link>
              </div>

              {/* Desktop Account Menu */}
              <div className="hidden md:block">
                <div className="flex items-center space-x-4">
                  <Link
                    to="/configuracion"
                    className={getNavItemClass("/configuracion")}
                  >
                    <FaCog className="w-5 h-5" />
                    <span className="hidden xl:inline">Configuración</span>
                  </Link>

                  <AccountMenu getNavItemClass={getNavItemClass} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center px-4">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-gray-300 hover:text-white p-2"
          >
            {isMobileMenuOpen ? (
              <FaTimes className="w-6 h-6" />
            ) : (
              <FaBars className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <Link
              to="/"
              className={getNavItemClass("/")}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaHome className="w-5 h-5" />
              <span>Inicio</span>
            </Link>

            <Link
              to="/agro/animales"
              className={getNavItemClass("/agro/animales")}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaPaw className="w-5 h-5" />
              <span>Animales</span>
            </Link>
            <Link
              to="/agro/pesos"
              className={getNavItemClass("/agro/pesos")}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaWeight className="w-5 h-5" />
              <span>Pesos</span>
            </Link>
            <Link
              to="/agro/productos"
              className={getNavItemClass("/agro/productos")}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaBox className="w-5 h-5" />
              <span>Productos</span>
            </Link>
            <Link
              to="/agro/dietas"
              className={getNavItemClass("/agro/dietas")}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaUtensils className="w-5 h-5" />
              <span>Dietas</span>
            </Link>
            <Link
              to="/agro/sanidad"
              className={getNavItemClass("/agro/sanidad")}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaHeartbeat className="w-5 h-5" />
              <span>Sanidad</span>
            </Link>
            <Link
              to="/agro/reproduccion"
              className={getNavItemClass("/agro/reproduccion")}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaBaby className="w-5 h-5" />
              <span>Reproducción</span>
            </Link>
            <Link
              to="/agro/corrales"
              className={getNavItemClass("/agro/corrales")}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaWarehouse className="w-5 h-5" />
              <span>Corrales</span>
            </Link>
            <Link
              to="/agro/historial-dietas"
              className={getNavItemClass("/agro/historial-dietas")}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaHistory className="w-5 h-5" />
              <span>Historial</span>
            </Link>

            <Link
              to="/configuracion"
              className={getNavItemClass("/configuracion")}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <FaCog className="w-5 h-5" />
              <span>Configuración</span>
            </Link>

            <AccountMenu
              getNavItemClass={getNavItemClass}
              showText
              setIsMobileMenuOpen={setIsMobileMenuOpen}
            />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
