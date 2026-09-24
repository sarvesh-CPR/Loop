import { useUiStore } from "../../store/uiStore";
import Header from "./Header";
import Footer from "./Footer";
import CartDrawer from "../cart/CartDrawer";
import Toast from "../ui/Toast";
export default function AppLayout({ children }) {
  const { cartOpen, closeCart, toast } = useUiStore();
  return (
    <div className="app-shell">
      <Header />
      {children}
      <Footer />
      <CartDrawer open={cartOpen} onClose={closeCart} />
      <Toast message={toast} />
    </div>
  );
}
