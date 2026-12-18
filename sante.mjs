// Fonction de test : vérifie que le déploiement Netlify répond (fichier de départ, à adapter)
import { application } from "../../data.mjs";

export default async () => {
  return new Response(
    JSON.stringify({ statut: "ok", ...application }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
};

export const config = { path: "/api/sante" };
