import Box from "../assets/svg/Box.svg";
import BoxPlus from "../assets/svg/BoxPlus.svg";
import MoneyBag from "../assets/svg/MoneyBag.svg";
import People from "../assets/svg/People.svg";
import Bill from "../assets/svg/Bill.svg";
import ChartLineUp from "../assets/svg/ChartLineUp.svg";
import ShoppingCart from "../assets/svg/ShoppingCart.svg";
import { Link } from "react-router-dom";

export const Home = () => {
  const TodoList = [
    // Caffito Agro - Gestión de Animales
    {
      id: 1,
      title: "Gestionar Animales",
      description: "Alta, baja y modificación de animales",
      icon: People,
      color: "bg-green-500",
      borderColor: "border-green-500",
      hoverColor: "hover:bg-green-500/10",
      link: "/agro/animales",
    },
    {
      id: 2,
      title: "Control de Peso",
      description: "Registra y controla el peso de los animales",
      icon: ChartLineUp,
      color: "bg-blue-500",
      borderColor: "border-blue-500",
      hoverColor: "hover:bg-blue-500/10",
      link: "/agro/pesos",
    },
    {
      id: 3,
      title: "Gestionar Productos",
      description: "Productos para las dietas de los animales",
      icon: Box,
      color: "bg-purple-500",
      borderColor: "border-purple-500",
      hoverColor: "hover:bg-purple-500/10",
      link: "/agro/productos",
    },
    {
      id: 4,
      title: "Gestionar Dietas",
      description: "Crea y administra las dietas",
      icon: BoxPlus,
      color: "bg-orange-500",
      borderColor: "border-orange-500",
      hoverColor: "hover:bg-orange-500/10",
      link: "/agro/dietas",
    },
    {
      id: 5,
      title: "Control Sanitario",
      description: "Registra controles de sanidad",
      icon: Bill,
      color: "bg-red-500",
      borderColor: "border-red-500",
      hoverColor: "hover:bg-red-500/10",
      link: "/agro/sanidad",
    },
    {
      id: 6,
      title: "Reproducción",
      description: "Control reproductivo de los animales",
      icon: People,
      color: "bg-pink-500",
      borderColor: "border-pink-500",
      hoverColor: "hover:bg-pink-500/10",
      link: "/agro/reproduccion",
    },
    {
      id: 7,
      title: "Gestionar Corrales",
      description: "Administra los corrales y sus dietas",
      icon: MoneyBag,
      color: "bg-yellow-500",
      borderColor: "border-yellow-500",
      hoverColor: "hover:bg-yellow-500/10",
      link: "/agro/corrales",
    },
    {
      id: 8,
      title: "Historial de Dietas",
      description: "Consulta el historial de dietas por corral",
      icon: ShoppingCart,
      color: "bg-indigo-500",
      borderColor: "border-indigo-500",
      hoverColor: "hover:bg-indigo-500/10",
      link: "/agro/historial-dietas",
    },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Bienvenido a Caffito Agro</h2>
      <p className="text-gray-600 mb-6">
        Sistema de gestión ganadera - Cosas que puedes hacer:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {TodoList.map((item) => (
          <Link key={item.id} to={item.link} className="block">
            <div
              className={`p-4 rounded-lg border-2  ${item.borderColor} ${item.hoverColor} hover:shadow-xl transition duration-500`}
            >
              <div className="flex items-center space-x-4">
                <div className={`p-2 rounded-full ${item.color} bg-opacity-20`}>
                  <img src={item.icon} alt={item.title} className="w-8 h-8" />
                </div>
                <div>
                  <h3
                    className={`font-semibold ${item.color.replace(
                      "bg-",
                      "text-"
                    )}`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
