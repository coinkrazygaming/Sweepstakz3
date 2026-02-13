import Layout from "@/components/Layout";
import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Home, ArrowRight } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <Layout>
      <div className="flex-1 flex items-center justify-center py-20">
        <div className="text-center max-w-lg px-4">
          <div className="text-7xl font-bold text-gaming-purple mb-4">404</div>
          <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
          <p className="text-lg text-muted-foreground mb-8">
            The page you're looking for doesn't exist. This might be a page we're still
            building, or it may have been moved.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/" className="btn-primary">
              <Home className="w-4 h-4 mr-2" />
              Return Home
            </Link>
            <button className="btn-secondary">
              Contact Support <ArrowRight className="w-4 h-4 ml-2" />
            </button>
          </div>

          {/* Placeholder notice */}
          <div className="mt-12 card-outline p-6">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold">Tip:</span> Are you looking for a specific feature?
              Ask us to build it! This platform is designed to be extended with your custom pages
              and functionality.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;
