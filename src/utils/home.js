import { RiAdminFill } from "react-icons/ri";
import { BiShoppingBag } from "react-icons/bi";
import { HiDocumentText, HiUsers } from "react-icons/hi2";

const generateSummaries = ({
  productsLength = 0,
  usersLength = 0,
  ticketsLength = 0,
  adminsLength = 0,
}) => {
  return [
    {
      id: 1,
      title: "Total Products",
      value: productsLength,
      Icon: BiShoppingBag,
      linkTo: "/products",
    },
    {
      id: 2,
      title: "Total Users",
      value: usersLength,
      Icon: HiUsers,
      linkTo: "/users",
    },
    {
      id: 3,
      title: "Total Tickets",
      value: ticketsLength,
      Icon: HiDocumentText,
      linkTo: "/tickets",
    },
    {
      id: 4,
      title: "Total Admins",
      value: adminsLength,
      Icon: RiAdminFill,
    },
  ];
};

const generateChartData = (
  productsLength,
  usersLength,
  ticketsLength,
  adminsLength,
) => {
  return [
    {
      name: "Products",
      value: productsLength,
    },
    {
      name: "Users",
      value: usersLength,
    },
    {
      name: "Tickets",
      value: ticketsLength,
    },
    {
      name: "Admins",
      value: adminsLength,
    },
  ];
};

const getDashboardCounts = (products, users, tickets) => ({
  productsLength: products.length,
  usersLength: users.length,
  ticketsLength: tickets.length,
  adminsLength: users.filter((user) => user.role.value === "ADMIN").length,
});

export { generateSummaries, generateChartData, getDashboardCounts };
