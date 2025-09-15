import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createCar, getCar, updateCar, type Car } from "@/lib/api";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

export default function CarForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);
  const qc = useQueryClient();

  const [form, setForm] = useState<Omit<Car, "id">>({
    marque: "",
    modele: "",
    annee: new Date().getFullYear(),
    prix: 0,
    couleur: "",
    kilometrage: 0,
    carburant: "Essence",
    description: "",
  });

  const { data } = useQuery({
    queryKey: ["car", id],
    queryFn: () => getCar(Number(id)),
    enabled: isEdit,
  });

  useEffect(() => {
    if (data && isEdit) {
      const { id: _id, created_at, updated_at, user_id, ...rest } = data;
      setForm(rest);
    }
  }, [data, isEdit]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      if (isEdit) return updateCar(Number(id), form);
      return createCar(form);
    },
    onSuccess: () => {
      toast.success(
        isEdit
          ? "Voiture mise à jour avec succès"
          : "Voiture créée avec succès",
      );
      qc.invalidateQueries({ queryKey: ["cars"] });
      navigate("/voitures");
    },
    onError: (e: any) => toast.error(e?.message || "Erreur d'enregistrement"),
  });

  function update<K extends keyof typeof form>(
    key: K,
    value: (typeof form)[K],
  ) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle>
            {isEdit ? "Modifier la voiture" : "Ajouter une voiture"}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveMutation.mutate();
            }}
            className="grid gap-4"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="marque">Marque</Label>
                <Input
                  id="marque"
                  value={form.marque}
                  onChange={(e) => update("marque", e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="modele">Modèle</Label>
                <Input
                  id="modele"
                  value={form.modele}
                  onChange={(e) => update("modele", e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="annee">Année</Label>
                <Input
                  id="annee"
                  type="number"
                  value={form.annee}
                  onChange={(e) => update("annee", Number(e.target.value))}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="prix">Prix (€)</Label>
                <Input
                  id="prix"
                  type="number"
                  value={form.prix}
                  onChange={(e) => update("prix", Number(e.target.value))}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="couleur">Couleur</Label>
                <Input
                  id="couleur"
                  value={form.couleur}
                  onChange={(e) => update("couleur", e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="kilometrage">Kilométrage</Label>
                <Input
                  id="kilometrage"
                  type="number"
                  value={form.kilometrage}
                  onChange={(e) =>
                    update("kilometrage", Number(e.target.value))
                  }
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="carburant">Carburant</Label>
                <Input
                  id="carburant"
                  value={form.carburant}
                  onChange={(e) => update("carburant", e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
              >
                Annuler
              </Button>
              <Button type="submit" disabled={saveMutation.isPending}>
                {saveMutation.isPending
                  ? "Enregistrement..."
                  : isEdit
                    ? "Enregistrer"
                    : "Créer"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
