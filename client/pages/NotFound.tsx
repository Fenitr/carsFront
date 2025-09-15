import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] grid place-items-center text-center">
      <div>
        <h1 className="text-3xl font-bold">Page introuvable</h1>
        <p className="text-muted-foreground mt-2">
          La page demandée n'existe pas.
        </p>
        <Link to="/" className="inline-block mt-4 underline text-primary">
          Revenir à l'accueil
        </Link>
      </div>
    </div>
  );
}
