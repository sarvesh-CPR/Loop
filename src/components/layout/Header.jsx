import { AnimatePresence,motion } from 'framer-motion'; import { Menu,Search,ShoppingBag,Sparkles,X } from 'lucide-react'; import { Link } from 'react-router-dom'; import { useCart } from '../../store/cartStore'; import { useUiStore } from '../../store/uiStore';
export default function Header() {
  const count = useCart((s) => s.count()),
    { mobileOpen, openCart, openMobile, closeMobile } = useUiStore();
  return (
    <>
      <div className="announcement">
        <Sparkles size={14} /> Free shipping on orders $50+ <span>•</span> Made
        for your everyday
      </div>
      <header className="site-header">
        <button
          className="icon-btn mobile-only"
          aria-label="Open navigation menu"
          onClick={openMobile}
        >
          <Menu />
        </button>
        <Link to="/" className="logo">
          hushly<span>.</span>
        </Link>
        <nav className="desktop-nav">
          <Link to="/shop">Shop</Link>
          <Link to="/bundles">Bundles</Link>
          <Link to="/best-sellers">Best sellers</Link>
          <Link to="/quiz">Find your ritual</Link>
        </nav>
        <div className="header-actions">
          <Link className="help-link" to="/help">
            Need help?
          </Link>
          <Link to="/shop" className="icon-btn" aria-label="Search products">
            <Search />
          </Link>
          <button
            className="icon-btn bag-btn"
            onClick={openCart}
            aria-label={`Open cart with ${count} items`}
          >
            <ShoppingBag />
            <b>{count}</b>
          </button>
        </div>
      </header>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMobile}
          >
            <motion.aside
              className="mobile-menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="icon-btn close-menu" onClick={closeMobile}>
                <X />
              </button>
              <div className="logo">
                hushly<span>.</span>
              </div>
              <nav>
                {[
                  ["/shop", "Shop all"],
                  ["/bundles", "Bundles"],
                  ["/best-sellers", "Best sellers"],
                  ["/quiz", "Find your ritual"],
                  ["/faq", "FAQs"],
                  ["/help", "Contact us"],
                ].map(([to, label]) => (
                  <Link key={to} to={to} onClick={closeMobile}>
                    {label}
                    {label === "Find your ritual" && <Sparkles size={16} />}
                  </Link>
                ))}
              </nav>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

