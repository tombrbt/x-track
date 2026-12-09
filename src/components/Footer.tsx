
const cols = [
  {
    title: "Solution",
    links: ["Points clés", "Fonctionnalités", "Données", "Tarifs"],
  },
  {
    title: "Entreprise",
    links: ["À propos", "Nos engagements", "Carrières", "Presse"],
  },
  {
    title: "Ressources",
    links: ["FAQ", "Documentation", "Support", "Contact"],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] bg-ink-900">
      <div className="container-x py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="X-TRACK" className="h-8 w-auto" />
            <p className="mt-6 max-w-xs text-sm/6 text-balance text-gray-300">
              Sécurité. Contrôle. Tranquillité. Le boîtier connecté qui protège
              les flottes de poids lourds en temps réel.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <p className="text-sm/6 font-semibold text-white">
                {col.title}
              </p>
              <ul className="mt-6 space-y-4">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm/6 text-gray-400 transition-colors hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-8 text-sm/6 text-gray-400 sm:flex-row">
          <p>© {new Date().getFullYear()} X-TRACK. Tous droits réservés.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">Mentions légales</a>
            <a href="#" className="hover:text-white">Confidentialité</a>
            <a href="#" className="hover:text-white">RGPD</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
