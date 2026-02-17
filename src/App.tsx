import CartDrawer from "./components/cart/CartDrawer";
import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar";


export default function App() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <AppRoutes />
    </>
  );
}
