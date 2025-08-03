import {
  createBrowserRouter,
  RouterProvider,
  Route,
  Link,
  Outlet,
  ScrollRestoration,
} from "react-router-dom";
import {
  CartPage,
  CheckoutPage,
  CustomerLayout,
  CustomerOrderBillPage,
  CustomerProfilePage,
  HomePage,
  LoginCustomerPage,
  ProductsPage,
  SingleProductPage,
  IntroducePage,
} from "./page";
import {
  AdminAccountPage,
  AdminAddAccountPage,
  AdminAddImportBillPage,
  AdminAddProductPage,
  AdminCategoryPage,
  AdminCustomerPage,
  AdminDashboardPage,
  AdminImportBillDetailPage,
  AdminImportBillPage,
  AdminLayout,
  AdminOrderBillDetailPage,
  AdminOrderBillPage,
  AdminProductPage,
  AdminProfilePage,
  AdminProviderDetailPage,
  AdminProviderPage,
  AdminSingleAccountPage,
  AdminSingleCustomerPage,
  AdminSingleProductPage,
  AdminUpdateAccountPage,
  AdminUpdateCategoryPage,
  AdminUpdateOrderStatusPage,
  AdminUpdateProductPage,
  AdminUpdateProviderPage,
  LoginAdminPage,
} from "./admin/adminPage";
import { AdminRoute } from "./service/guard";
import AdminAddProviderPage from "./admin/adminPage/AdminAddProviderPage";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <CustomerLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "/products",
        element: <ProductsPage />,
      },
      {
        path: "/products/:id",
        element: <SingleProductPage />,
      },
      {
        path: "/cart",
        element: <CartPage />,
      },
      {
        path: "/loginCustomer",
        element: <LoginCustomerPage />,
      },
      {
        path: "/customerProfile",
        element: <CustomerProfilePage />,
      },
      {
        path: "/customerOrderBill/:id",
        element: <CustomerOrderBillPage />,
      },
      {
        path: "/checkout",
        element: <CheckoutPage />,
      },
      {
        path: "/introduce",
        element: <IntroducePage />,
      },
    ],
  },
  {
    path: "/admin",
    // element: <AdminLayout />,
    element: <AdminRoute element={<AdminLayout />} />,
    children: [
      {
        index: true,
        element: <AdminDashboardPage />,
      },
      {
        path: "accounts",
        element: <AdminAccountPage />,
      },
      {
        path: "accounts/:id",
        element: <AdminSingleAccountPage />,
      },
      {
        path: "accounts/addAccount",
        element: <AdminAddAccountPage />,
      },
      {
        path: "accounts/updateAccount/:id",
        element: <AdminUpdateAccountPage />,
      },
      {
        path: "products",
        element: <AdminProductPage />,
      },
      {
        path: "products/:id",
        element: <AdminSingleProductPage />,
      },
      {
        path: "products/addProduct",
        element: <AdminAddProductPage />,
      },
      {
        path: "products/updateProduct/:id",
        element: <AdminUpdateProductPage />,
      },
      {
        path: "categories",
        element: <AdminCategoryPage />,
      },
      {
        path: "categories/updateCategory/:id",
        element: <AdminUpdateCategoryPage />,
      },
      {
        path: "customers",
        element: <AdminCustomerPage />,
      },
      {
        path: "customers/:id",
        element: <AdminSingleCustomerPage />,
      },
      {
        path: "orderBills",
        element: <AdminOrderBillPage />,
      },
      {
        path: "orderBills/:id",
        element: <AdminOrderBillDetailPage />,
      },
      {
        path: "orderBills/updateStatusOrderBill/:id",
        element: <AdminUpdateOrderStatusPage />,
      },
      {
        path: "profile",
        element: <AdminProfilePage />,
      },
      {
        path: "importBills",
        element: <AdminImportBillPage />,
      },
      {
        path: "importBills/:id",
        element: <AdminImportBillDetailPage />,
      },
      {
        path: "importBills/addImportBill",
        element: <AdminAddImportBillPage />,
      },
      {
        path: "providers",
        element: <AdminProviderPage />,
      },
      {
        path: "providers/:id",
        element: <AdminProviderDetailPage />,
      },
      {
        path: "providers/addProvider",
        element: <AdminAddProviderPage />,
      },
      {
        path: "providers/updateProvider/:id",
        element: <AdminUpdateProviderPage />,
      },
    ],
  },
  {
    path: "/loginAdmin",
    element: <LoginAdminPage />,
  },
]);

function App() {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
