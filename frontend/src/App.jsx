// App.jsx - ROTA CORRIGIDA
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, Suspense, lazy } from "react";

import { CartProvider } from "./contexts/CartContext";
import { AuthProvider } from "./contexts/AuthContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Cart from "./components/Cart";

import "./styles/App.css";

// Lazy loading das páginas principais
const Home = lazy(() => import("./pages/Home"));
const Career = lazy(() => import("./pages/Career"));
const Championships = lazy(() => import("./pages/Championships"));
const Legacy = lazy(() => import("./pages/Legacy"));
const Foundation = lazy(() => import("./pages/Foundation"));

// Páginas extras
const Noticias = lazy(() => import("./pages/Noticias"));
const Timeline = lazy(() => import("./pages/Timeline"));
const Estatisticas = lazy(() => import("./pages/Estatisticas"));
const ContextoHistorico = lazy(() => import("./pages/ContextoHistorico"));
const Comentarios = lazy(() => import("./pages/Comentarios"));
const Biografia = lazy(() => import("./pages/Biografia"));

// Loja e Auth
const Store = lazy(() => import("./pages/store"));
const AuthPage = lazy(() => import("./pages/AuthPage"));

// Páginas de perfil
const Profile = lazy(() => import("./pages/Profile"));
const Orders = lazy(() => import("./pages/Orders"));
const Favorites = lazy(() => import("./pages/Favorites"));

// Páginas legais e auth extras - ROTAS CORRIGIDAS (igual aos links)
const ForgotPasswordPage = lazy(() => import("./pages/ForgotPasswordPage"));
const TermsPage = lazy(() => import("./pages/TermsPage"));
const PrivacyPage = lazy(() => import("./pages/PrivacyPage"));

// Título dinâmico da página
function PageTitle() {
  const location = useLocation();

  useEffect(() => {
    const titles = {
      "/": "Home | Senna",
      "/career": "Carreira | Senna",
      "/championships": "Campeonatos | Senna",
      "/legacy": "Legado | Senna",
      "/foundation": "Instituto | Senna",
      "/noticias": "Notícias | Senna",
      "/timeline": "Linha do Tempo | Senna",
      "/estatisticas": "Estatísticas | Senna",
      "/contexto": "Contexto Histórico | Senna",
      "/comentarios": "Comentários | Senna",
      "/biografia": "Biografia | Senna",
      "/store": "Loja | Senna",
      "/auth": "Entrar | Senna",
      "/perfil": "Meu Perfil | Senna",
      "/pedidos": "Meus Pedidos | Senna",
      "/favoritos": "Favoritos | Senna",
      "/forgot-password": "Recuperar Senha | Senna",  // ← CORRIGIDO
      "/terms": "Termos de Serviço | Senna",          // ← CORRIGIDO
      "/privacy": "Política de Privacidade | Senna", // ← CORRIGIDO
    };

    document.title = titles[location.pathname] || "Senna";
  }, [location]);

  return null;
}

function PageLoader() {
  return (
    <div className="page-loader">
      <div className="loader-spinner"></div>
      <p>Carregando...</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <ScrollToTop />
          <PageTitle />
          <Cart />
          <Navbar />
          
          <main className="main-content">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* Páginas principais */}
                <Route path="/" element={<Home />} />
                <Route path="/career" element={<Career />} />
                <Route path="/championships" element={<Championships />} />
                <Route path="/legacy" element={<Legacy />} />
                <Route path="/foundation" element={<Foundation />} />

                {/* Páginas extras */}
                <Route path="/noticias" element={<Noticias />} />
                <Route path="/timeline" element={<Timeline />} />
                <Route path="/estatisticas" element={<Estatisticas />} />
                <Route path="/contexto" element={<ContextoHistorico />} />
                <Route path="/comentarios" element={<Comentarios />} />
                <Route path="/biografia" element={<Biografia />} />

                {/* Loja e Auth */}
                <Route path="/store" element={<Store />} />
                <Route path="/auth" element={<AuthPage />} />
                
                {/* Rotas de Perfil */}
                <Route path="/perfil" element={<Profile />} />
                <Route path="/pedidos" element={<Orders />} />
                <Route path="/favoritos" element={<Favorites />} />
                
                {/* Páginas legais - ROTAS CORRIGIDAS */}
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />  // ← CORRIGIDO
                <Route path="/terms" element={<TermsPage />} />                    // ← CORRIGIDO
                <Route path="/privacy" element={<PrivacyPage />} />                // ← CORRIGIDO

                {/* 404 - Página não encontrada */}
                <Route
                  path="*"
                  element={
                    <div className="not-found">
                      <h1>404</h1>
                      <p>Página não encontrada</p>
                      <a href="/">Voltar para Home</a>
                    </div>
                  }
                />
              </Routes>
            </Suspense>
          </main>
          
          <Footer />
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;