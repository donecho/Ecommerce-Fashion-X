import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";
import { WishlistProvider } from "./context/WishlistContext";
import { OrderProvider } from "./context/OrderContext";
import { CartProvider } from "./context/CartContext";
import { Toaster } from "react-hot-toast";
import { RatingProvider } from "./context/RatingContext";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <ThemeProvider>
       <RatingProvider>

      <AuthProvider>
        
        <WishlistProvider>
          <OrderProvider>
            <CartProvider>

              <App />

              <Toaster
                position="top-right"
                toastOptions={{
                  style: {
                    borderRadius: "12px",
                    background: "#333",
                    color: "#fff",
                  },
                }}
              />

            </CartProvider>
          </OrderProvider>
        </WishlistProvider>
      </AuthProvider>
       </RatingProvider>
    </ThemeProvider>
  </BrowserRouter>
);
