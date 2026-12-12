import { Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import SEOHead from "@/components/SEOHead";

const NotFound = () => {
  const location = useLocation();

  return (
    <main id="contenu-principal" className="flex min-h-screen items-center justify-center bg-muted">
      <Helmet defer={false}>
        <meta name="prerender-status-code" content="404" />
      </Helmet>
      <SEOHead
        title="Page introuvable | MFinances"
        description="Cette page n'existe pas sur le site MFinances."
        canonical={`https://mfinances.be${location.pathname}`}
        noIndex
      />
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Oops! Page introuvable</p>
        <Link to="/" className="text-primary underline hover:text-primary/90">
          Retour à l'accueil
        </Link>
      </div>
    </main>
  );
};

export default NotFound;
