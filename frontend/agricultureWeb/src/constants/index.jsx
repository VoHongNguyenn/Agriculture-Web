import {
  ChartColumn,
  Home,
  NotepadText,
  Package,
  PackagePlus,
  Settings,
  ShoppingBag,
  UserCheck,
  UserPlus,
  Users,
} from "lucide-react";
import { BiCategory } from "react-icons/bi";
import { MdPointOfSale } from "react-icons/md";
import { LiaFileImportSolid } from "react-icons/lia";
import { FaFileInvoiceDollar } from "react-icons/fa6";
import { PiInvoice } from "react-icons/pi";

export const navbarLinks = [
  {
    label: "Dashboard",
    icon: Home,
    path: "/admin",
  },
  {
    label: "Accounts",
    icon: Users,
    path: "/admin/accounts",
  },
  {
    label: "Category",
    icon: BiCategory,
    path: "/admin/categories",
  },
  {
    label: "Products",
    icon: Package,
    path: "/admin/products",
  },
  {
    label: "Customer",
    icon: UserPlus,
    path: "/admin/customers",
  },
  {
    label: "OrderBill",
    icon: PiInvoice,
    path: "/admin/orderBills",
  },
  {
    label: "ImportBill",
    icon: FaFileInvoiceDollar,
    path: "/admin/importBills",
  },
  {
    label: "Provider",
    icon: UserCheck,
    path: "/admin/providers",
  },
  //   {
  //     title: "Customers",
  //     links: [
  //       {
  //         label: "Customers",
  //         icon: Users,
  //         path: "/customers",
  //       },
  //       {
  //         label: "New customer",
  //         icon: UserPlus,
  //         path: "/new-customer",
  //       },
  //       {
  //         label: "Verified customers",
  //         icon: UserCheck,
  //         path: "/verified-customers",
  //       },
  //     ],
  //   },
  //   {
  //     title: "Products",
  //     links: [
  //       {
  //         label: "Products",
  //         icon: Package,
  //         path: "/products",
  //       },
  //       {
  //         label: "New product",
  //         icon: PackagePlus,
  //         path: "/new-product",
  //       },
  //       {
  //         label: "Inventory",
  //         icon: ShoppingBag,
  //         path: "/inventory",
  //       },
  //     ],
  //   },
  //   {
  //     title: "Settings",
  //     links: [
  //       {
  //         label: "Settings",
  //         icon: Settings,
  //         path: "/settings",
  //       },
  //     ],
  //   },
];
