import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";

interface InactivePageProps {
  path: string;
  title: string;
}

const InactivePage = ({ path, title }: InactivePageProps) => {
  usePageMeta({
    path,
    title: `${title} - Arrio`,
    description: "This page is currently inactive. Visit arrio.ai for more information.",
    noindex: true,
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-6 px-6">
        <h1 className="text-2xl font-light text-foreground">{title}</h1>
        <p className="text-muted-foreground">This page is not currently active.</p>
        <Link
          to="/"
          className="inline-block text-primary hover:text-primary/80 underline underline-offset-4 transition-colors"
        >
          ← Back to arrio.ai
        </Link>
      </div>
    </div>
  );
};

export default InactivePage;
