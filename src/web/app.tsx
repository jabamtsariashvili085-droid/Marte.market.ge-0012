import { Route, Switch } from "wouter";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import SearchOverlay from "./components/SearchOverlay";
import Index from "./pages/index";
import Products from "./pages/products";
import ProductDetail from "./pages/product-detail";
import Checkout from "./pages/checkout";
import AdminOverview from "./pages/admin/index";
import Inventory from "./pages/admin/inventory";
import Orders from "./pages/admin/orders";
import Analytics from "./pages/admin/analytics";
import Settings from "./pages/admin/settings";
import POS from "./pages/pos";
import { useLocation } from "wouter";

function Layout() {
  const [location] = useLocation();
  const isFullscreen = location.startsWith('/admin') || location === '/pos';

  return (
    <>
      {!isFullscreen && <Navbar />}
      <CartDrawer />
      <SearchOverlay />
      <Switch>
        <Route path="/" component={Index} />
        <Route path="/products" component={Products} />
        <Route path="/product/:id" component={ProductDetail} />
        <Route path="/checkout" component={Checkout} />
        <Route path="/admin" component={AdminOverview} />
        <Route path="/admin/inventory" component={Inventory} />
        <Route path="/admin/orders" component={Orders} />
        <Route path="/admin/analytics" component={Analytics} />
        <Route path="/admin/settings" component={Settings} />
        <Route path="/pos" component={POS} />
        <Route>
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="font-display font-black text-6xl gradient-text mb-4">404</h1>
              <p className="text-muted-foreground mb-6">გვერდი ვერ მოიძებნა</p>
              <a href="/" className="gradient-bg text-white px-6 py-3 rounded-xl font-semibold inline-block">
                მთავარი გვერდი
              </a>
            </div>
          </div>
        </Route>
      </Switch>
    </>
  );
}

function App() {
  return (
    <Provider>
      <Layout />
      {import.meta.env.DEV && <AgentFeedback />}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
