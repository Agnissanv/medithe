import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import PublicLayout from './components/PublicLayout.jsx';
import Login from './pages/Login.jsx';
import RequireRole from './components/RequireRole.jsx';
import Introuvable from './pages/Introuvable.jsx';
import Home from './pages/Home.jsx';
import Produits from './pages/Produits.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import OrderTracking from './pages/OrderTracking.jsx';
import About from './pages/About.jsx';
import Confidentialite from './pages/Confidentialite.jsx';
import { SqueletteEcranPlein } from './components/Squelettes.jsx';

const AdminLayout = lazy(() => import('./components/AdminLayout.jsx'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard.jsx'));
const AdminProducts = lazy(() => import('./pages/admin/AdminProducts.jsx'));
const AdminOrders = lazy(() => import('./pages/admin/AdminOrders.jsx'));
const AdminClosers = lazy(() => import('./pages/admin/AdminClosers.jsx'));
const AdminPixels = lazy(() => import('./pages/admin/AdminPixels.jsx'));
const AdminApparence = lazy(() => import('./pages/admin/AdminApparence.jsx'));
const AdminPromoCodes = lazy(() => import('./pages/admin/AdminPromoCodes.jsx'));
const AdminMediatheque = lazy(() => import('./pages/admin/AdminMediatheque.jsx'));

const CloserLayout = lazy(() => import('./components/CloserLayout.jsx'));
const CloserOrders = lazy(() => import('./pages/closing/CloserOrders.jsx'));

const LivreurLayout = lazy(() => import('./components/LivreurLayout.jsx'));
const LivreurOrders = lazy(() => import('./pages/livraison/LivreurOrders.jsx'));
const LivreurHistorique = lazy(() => import('./pages/livraison/LivreurHistorique.jsx'));

function ChargementZone() {
  return <SqueletteEcranPlein />;
}

export default function App() {
  return (
    <Routes>
      {/* Vitrine publique */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/produits" element={<Produits />} />
        <Route path="/produit/:id" element={<ProductDetail />} />
        <Route path="/panier" element={<Cart />} />
        <Route path="/commande" element={<Checkout />} />
        <Route path="/suivi" element={<OrderTracking />} />
        <Route path="/a-propos" element={<About />} />
        <Route path="/confidentialite" element={<Confidentialite />} />
        <Route path="*" element={<Introuvable />} />
      </Route>

      {/* Connexion unique pour toute l'équipe (admin, closer, livreur) */}
      <Route path="/connexion" element={<Login />} />

      {/* Espace admin protégé */}
      <Route element={<RequireRole roles={['admin']} />}>
        <Route path="/admin" element={
          <Suspense fallback={<ChargementZone />}><AdminLayout /></Suspense>
        }>
          <Route index element={<Suspense fallback={<ChargementZone />}><AdminDashboard /></Suspense>} />
          <Route path="produits" element={<Suspense fallback={<ChargementZone />}><AdminProducts /></Suspense>} />
          <Route path="commandes" element={<Suspense fallback={<ChargementZone />}><AdminOrders /></Suspense>} />
          <Route path="closers" element={<Suspense fallback={<ChargementZone />}><AdminClosers /></Suspense>} />
          <Route path="pixels" element={<Suspense fallback={<ChargementZone />}><AdminPixels /></Suspense>} />
          <Route path="apparence" element={<Suspense fallback={<ChargementZone />}><AdminApparence /></Suspense>} />
          <Route path="codes-promo" element={<Suspense fallback={<ChargementZone />}><AdminPromoCodes /></Suspense>} />
          <Route path="medias" element={<Suspense fallback={<ChargementZone />}><AdminMediatheque /></Suspense>} />
        </Route>
      </Route>

      {/* Espace closing protégé */}
      <Route element={<RequireRole roles={['closer']} />}>
        <Route path="/closing" element={
          <Suspense fallback={<ChargementZone />}><CloserLayout /></Suspense>
        }>
          <Route index element={<Suspense fallback={<ChargementZone />}><CloserOrders /></Suspense>} />
        </Route>
      </Route>

      <Route element={<RequireRole roles={['livreur']} />}>
        <Route path="/livraison" element={
          <Suspense fallback={<ChargementZone />}><LivreurLayout /></Suspense>
        }>
          <Route index element={<Suspense fallback={<ChargementZone />}><LivreurOrders /></Suspense>} />
          <Route path="historique" element={<Suspense fallback={<ChargementZone />}><LivreurHistorique /></Suspense>} />
        </Route>
      </Route>
    </Routes>
  );
}