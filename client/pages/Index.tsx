import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

export default function Index() {
  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-red-600 via-red-500 to-rose-600 text-primary-foreground">
        <div
          className="absolute inset-0 opacity-20 mix-blend-screen"
          aria-hidden
        >
          <svg
            className="absolute -top-10 -right-10 w-[520px] h-[520px]"
            viewBox="0 0 600 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="300" cy="300" r="300" fill="white" />
          </svg>
        </div>
        <div className="grid lg:grid-cols-2 gap-8 p-8 lg:p-12 items-center">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide">
              CARS · Gestion de vente
            </p>
            <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight">
              Vendez vos voitures plus vite avec un tableau de bord clair
            </h1>
            <p className="mt-4 text-white/90 max-w-xl">
              Créez, publiez et suivez vos annonces facilement depuis une
              interface claire et dédiée aux vendeurs.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button
                asChild
                size="lg"
                className="bg-white text-primary hover:bg-white/95 shadow-md"
              >
                <Link to="/register">Commencer gratuitement</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-white/10 border border-white/30 text-white hover:bg-white/20 shadow-sm"
              >
                <Link to="/login">Se connecter</Link>
              </Button>
              <Button
                asChild
                variant="ghost"
                size="lg"
                className="text-white bg-white/5 hover:bg-white/15 border-white/20"
              >
                <Link to="/voitures">Voir mes voitures</Link>
              </Button>
            </div>
          </div>
          <div className="relative">
            <Card className="bg-white/95 backdrop-blur border-white/40">
              <CardContent className="p-6">
                <div className="grid grid-cols-2 gap-4">
                  <Stat label="Annonces actives" value="24" />
                  <Stat label="Ventes ce mois" value="8" />
                  <Stat label="Prix moyen" value="14 500 €" />
                  <Stat label="Temps moyen" value="6 j" />
                </div>
                <div className="mt-6 grid gap-3">
                  <Feature text="Création rapide d'annonces" />
                  <Feature text="Gestion centralisée des annonces" />
                  <Feature text="Suivi des performances et ventes" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <InfoCard
          title="Créer une voiture"
          desc="Ajoutez marque, modèle, année, prix, couleur, km, carburant et description."
          link="/voitures/nouveau"
        />
        <InfoCard
          title="Gérer vos annonces"
          desc="Consultez, modifiez et supprimez vos voitures en un clic."
          link="/voitures"
        />
        <InfoCard
          title="Statistiques"
          desc="Visualisez ventes, prix moyens et performance de vos annonces."
          link="/voitures"
        />
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border bg-white p-4 text-slate-900 shadow-sm">
      <div className="text-xs uppercase text-slate-500">{label}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  );
}

function Feature({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2 text-slate-900">
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M20 6L9 17l-5-5" />
      </svg>
      <span>{text}</span>
    </div>
  );
}

function InfoCard({
  title,
  desc,
  link,
}: {
  title: string;
  desc: string;
  link: string;
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground mt-1">{desc}</p>
        <Button asChild className="mt-4">
          <Link to={link}>Accéder</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
