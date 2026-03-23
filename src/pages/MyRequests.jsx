import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Loader2, Clock, CheckCircle2, ClipboardList } from "lucide-react";
import { getMyRequests } from "../lib/adoptions";

const statusConfig = {
  "En attente": { icon: Clock, color: "text-amber-600 bg-amber-50 border-amber-200" },
  "Acceptee": { icon: CheckCircle2, color: "text-green-700 bg-green-50 border-green-200" },
};

export default function MyRequests() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    getMyRequests()
      .then(setRequests)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-16 lg:pt-20">
      <div className="max-w-[720px] mx-auto px-6 lg:px-8 py-10 lg:py-16">
        <h1 className="font-display text-4xl lg:text-5xl font-light text-forest-900 mb-3 animate-fade-up text-center">
          Mes demandes
        </h1>
        <p className="text-warm-500 font-light text-center mb-12 animate-fade-up delay-1">
          Suivez l'etat de vos demandes d'adoption.
        </p>

        {loading ? (
          <div className="text-center py-16">
            <Loader2 size={28} className="mx-auto text-forest-900 animate-spin" />
          </div>
        ) : requests.length > 0 ? (
          <div className="space-y-4 animate-fade-up delay-2">
            {requests.map((req) => {
              const config = statusConfig[req.status] || statusConfig["En attente"];
              const StatusIcon = config.icon;
              const detailPath = req.animal_source === "community"
                ? `/communaute/${req.animal_id}`
                : `/animaux/${req.animal_id}`;

              return (
                <div
                  key={req.id}
                  className="border border-warm-100 rounded-sm p-5 flex items-center gap-5"
                >
                  <img
                    src={req.animal_image}
                    alt={req.animal_name}
                    className="w-20 h-20 object-cover rounded-sm shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <Link
                      to={detailPath}
                      className="font-display text-xl font-light text-forest-900 hover:underline underline-offset-4"
                    >
                      {req.animal_name}
                    </Link>
                    <p className="text-xs text-warm-500 mt-0.5">
                      {req.animal_species} · Demande du{" "}
                      {new Date(req.created_at).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <div className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-sm border ${config.color} shrink-0`}>
                    <StatusIcon size={14} />
                    {req.status}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 animate-fade-in">
            <ClipboardList size={32} className="mx-auto text-warm-300 mb-4" />
            <p className="font-display text-2xl font-light text-forest-900 mb-2">
              Aucune demande
            </p>
            <p className="text-warm-500 text-sm font-light mb-8">
              Vous n'avez pas encore fait de demande d'adoption.
            </p>
            <Link
              to="/animaux"
              className="btn-expand inline-flex items-center gap-2 border-2 border-forest-900 text-forest-900 px-6 py-2.5 rounded-sm text-sm font-medium hover:bg-forest-900 hover:text-white transition-all duration-300"
            >
              Decouvrir nos animaux
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
