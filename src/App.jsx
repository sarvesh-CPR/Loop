import { HelmetProvider } from 'react-helmet-async'
import { Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import Home from './pages/Home'
import Shop from './pages/Shop'
import BestSellers from './pages/BestSellers'
import ProductDetails from './pages/ProductDetails'
import Bundles from './pages/Bundles'
import Quiz from './pages/Quiz'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderSuccess from './pages/OrderSuccess'
import FAQ from './pages/FAQ'
import Help from './pages/Help'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Shipping from './pages/Shipping'
import NotFound from './pages/NotFound'

function App() {
  return <HelmetProvider><AppLayout><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/shop" element={<Shop />} />
    <Route path="/best-sellers" element={<BestSellers />} />
    <Route path="/product/:slug" element={<ProductDetails />} />
    <Route path="/bundles" element={<Bundles />} />
    <Route path="/quiz" element={<Quiz />} />
    <Route path="/faq" element={<FAQ />} />
    <Route path="/help" element={<Help />} />
    <Route path="/privacy" element={<Privacy />} />
    <Route path="/terms" element={<Terms />} />
    <Route path="/shipping" element={<Shipping />} />
    <Route path="/cart" element={<Cart />} />
    <Route path="/checkout" element={<Checkout />} />
    <Route path="/order-success" element={<OrderSuccess />} />
    <Route path="*" element={<NotFound />} />
  </Routes></AppLayout></HelmetProvider>
}

export default App

