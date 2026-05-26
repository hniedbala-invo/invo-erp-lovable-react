import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();
  useEffect(() => {
    console.error("404 — route not found:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-background px-4 text-center">
      <p className="font-sans text-eyebrow uppercase text-brand">Error 404</p>
      <h1 className="font-display text-display-lg text-foreground">Page not found</h1>
      <p className="max-w-[420px] font-sans text-body text-text-muted-alt">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Button asChild variant="primary"><a href="/">Back to home</a></Button>
    </div>
  );
};

export default NotFound;
