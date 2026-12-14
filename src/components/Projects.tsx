import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ChevronDown, ChevronUp, PlayCircle } from "lucide-react";
import ProjectGallery, { type Media } from "@/components/ProjectGallery";

type Project = {
  title: string;
  focus?: string;
  description: string;
  tags: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  status?: string;
  gallery?: Media[];
};

const BASE = import.meta.env.BASE_URL;

/** Vidéo de démo (si présente) puis captures, rangées dans public/projets/<slug>/. */
const gallery = (slug: string, images: [file: string, alt: string][], video = true): Media[] => [
  ...(video
    ? [
        {
          type: "video" as const,
          src: `${BASE}projets/${slug}/demo.webm`,
          poster: `${BASE}projets/${slug}/${images[0][0]}`,
          alt: "Vidéo de démonstration",
        },
      ]
    : []),
  ...images.map(([file, alt]) => ({ type: "image" as const, src: `${BASE}projets/${slug}/${file}`, alt })),
];

const projects: Project[] = [
  {
    title: "Plateforme d’actualités tech avec gestion complète des articles",
    focus: "Rôle : full-stack TypeScript, API REST sécurisée, back-office, migration TypeScript",
    description:
      "Plateforme d’actualités et de tests high-tech : articles, tests notés et comparatifs, recherche plein texte, commentaires modérés et espace d’administration avec éditeur riche (images, graphiques, sondages). Migration complète du projet vers TypeScript strict (backend, frontend, types d’API partagés et tests), sans aucun changement de comportement : réponses de l’API, base de données et écrans comparés à la version précédente. Sécurité : JWT avec refresh token, double authentification, passkeys, CSP stricte. Plus de 800 tests (Vitest, Supertest, Playwright), déploiement Docker + Caddy sur VPS.",
    tags: ["TypeScript", "React 19", "Node.js", "Express 5", "SQLite", "Docker", "Playwright"],
    image: `${import.meta.env.BASE_URL}images/visuels/technews.jpg`,
    gallery: gallery("technews", [["01.jpg", "Accueil et actualités"], ["02.jpg", "Page d’un article"], ["04.jpg", "Test avec graphiques"], ["05.jpg", "Mode sombre"], ["mobile.jpg", "Version mobile"]]),
    githubUrl: "https://github.com/pabarn-dev/tech-news",
    liveUrl: "https://technews.pab-dev.fr/",
  },
  {
    title: "La Pizzeria : commande en ligne et gestion d’une pizzeria",
    focus: "Rôle : conception full-stack, paiement Stripe, temps réel, back-office complet",
    description:
      "Application de commande de pizzas à emporter avec paiement Stripe (mode test), choix du créneau, suivi en direct et carte de fidélité. Côté personnel : écran cuisine en temps réel pensé pour la tablette, tableau de bord (ventes, tendances, affluence), comptabilité avec clôtures infalsifiables, planning, pointage et fiches de paie. Sécurité : rôles, double authentification du gérant, journal d’audit. Testée avec Vitest et Playwright (ordinateur, mobile, accessibilité).",
    tags: ["React 19", "TypeScript", "Express 5", "SQLite + Drizzle", "Stripe", "SSE", "Playwright"],
    image: `${import.meta.env.BASE_URL}images/visuels/lapizzeria.jpg`,
    gallery: gallery("lapizzeria", [["01.jpg", "Parcours client sur mobile"], ["02.jpg", "Cuisine sur tablette, en temps réel"], ["03.jpg", "Tableau de bord du gérant"], ["04.jpg", "Comptabilité, planning et paie"]]),
    status: "En cours",
  },
  {
    title: "Annuaire de restaurant",
    focus: "Focus : mobile-first, responsive, animations CSS, loader",
    description:
      "Création du site en suivant les maquettes fournies sur Figma. L'objectif de ce projet est de développer en mobile first et d'appliquer le responsive design. Parmi les demandes, création d'un loader, appliquer des animations CSS et keyframes.",
    tags: ["HTML", "CSS", "Sass"],
    image: `${import.meta.env.BASE_URL}images/visuels/ohmyfood.jpg`,
    gallery: gallery("ohmyfood", [["01.jpg", "Accueil"], ["02.jpg", "Liste des restaurants"], ["03.jpg", "Menu d’un restaurant"], ["04.jpg", "Plats et desserts"], ["mobile.jpg", "Version mobile"]]),
    githubUrl: "https://github.com/pabarn-dev/OhMyFood",
    liveUrl: "https://pabarn-dev.github.io/OhMyFood/",
  },
  {
    title: "Refonte d'une app de location immobilière, Kasa",
    focus: "Rôle : refonte React, composants modulaires, routing",
    description:
      "Refonte du site Web Kasa avec utilisation d'une base de données. React a été utilisé pour le front-end notamment via la création de composants modulaires, ainsi que l'utilisation du système de routes pour créer plusieurs pages. Ce fut une expérience enrichissante de concevoir et de mettre en œuvre des composants en suivant la syntaxe spécifique de React. ",
    tags: ["React", "JavaScript", "Sass"],
    image: `${import.meta.env.BASE_URL}images/visuels/kasa.jpg`,
    gallery: gallery("kasa", [["01.jpg", "Accueil"], ["02.jpg", "Fiche logement"], ["03.jpg", "Description et équipements"], ["04.jpg", "À propos"], ["mobile.jpg", "Version mobile"]]),
    githubUrl: "https://github.com/pabarn-dev/Kasa",
    liveUrl: "https://pabarn-dev.github.io/Kasa/",
  },
  {
    title: "Débogage et mise en place de test pour 724events",
    focus: "Rôle : debug prod + reprise UI + tests (Jest / RTL)",
    description:
      "Débogage et remise en production d’un site vitrine pour une agence événementielle. Affichage dynamique des événements (cards, modales, carrousel, pagination, filtres). Mise en place de tests unitaires.",
    tags: ["React", "JavaScript", "Jest", "SCSS"],
    image: `${import.meta.env.BASE_URL}images/visuels/724events.jpg`,
    gallery: gallery("724events", [["01.jpg", "Accueil"], ["03.jpg", "Événements"], ["04.jpg", "Détail d’un événement"]]),
    githubUrl: "https://github.com/pabarn-dev/724events",
    liveUrl: "https://pabarn-dev.github.io/724events/",
  },
  {
    title: "Projet Booki",
    focus: "Focus : intégration fidèle Figma + responsive",
    description:
      "Premiers pas dans l'univers HTML/CSS sur ce projet. Création d'une page responsive mobile, tablette et desktop à partir d'une maquette Figma.",
    tags: ["HTML", "CSS", "Figma"],
    image: `${import.meta.env.BASE_URL}images/visuels/booki.jpg`,
    gallery: gallery("booki", [["01.jpg", "Accueil et recherche"], ["02.jpg", "Hébergements"], ["03.jpg", "Activités"], ["mobile.jpg", "Version mobile"]]),
    githubUrl: "https://github.com/pabarn-dev/Booki",
    liveUrl: "https://pabarn-dev.github.io/Booki/",
  },
  {
    title: "Gestion d'un site bancaire",
    focus: "Rôle : intégration API + state Redux",
    description:
      "Intégration du front-end et du back-end via une API. Transformation du site statique en application web responsive avec React et Redux.",
    tags: ["React", "Redux", "JavaScript"],
    image: `${import.meta.env.BASE_URL}images/visuels/argentbank.jpg`,
    githubUrl: "https://github.com/pabarn-dev/Argentbank",
  },
  {
    title: "Projet Nina Carducci",
    focus: "Focus : accessibilité, SEO, performance (Lighthouse 90+)",
    description:
      "Optimisations de la one page d'une photographe afin de la rendre plus accessible aux utilisateurs ayant une déficience visuelle grâce aux principes d'accessibilités. Le redimensionnement et la conversion des images aux bon formats, permet d'améliorer les performances d'affichages. L'objectif demandé est d'obtenir un score d'au moins 90 sur Lighthouse. Une amélioration du SEO à notamment était effectuée en ajoutant une balise meta title, en renommant les images et en contribuant les balises ALT.",
    tags: ["HTML", "CSS", "Lighthouse"],
    image: `${import.meta.env.BASE_URL}images/visuels/carducci.jpg`,
    gallery: gallery("carducci", [["01.jpg", "Accueil"], ["02.jpg", "À propos"], ["03.jpg", "Portfolio filtrable"], ["05.jpg", "Services"], ["mobile.jpg", "Version mobile"]]),
    githubUrl: "https://github.com/pabarn-dev/Ninacarducci",
    liveUrl: "https://pabarn-dev.github.io/Ninacarducci",
  },
];

const ProjectCard = ({ project }: { project: Project }) => {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const hasGallery = !!project.gallery?.length;
  const [expanded, setExpanded] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const descRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = descRef.current;
    if (!el) return;

    const isOverflowing = el.scrollHeight > el.clientHeight;
    setCanExpand(isOverflowing);
  }, [project.description]);

  return (
    <Card className="overflow-hidden bg-card border-border transition-smooth hover:border-primary/50">
      <div className="relative aspect-video overflow-hidden">
        {project.status && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow">
            {project.status}
          </span>
        )}
        {hasGallery ? (
          <button
            type="button"
            onClick={() => setGalleryOpen(true)}
            aria-label={`Voir la démo : ${project.title}`}
            className="group block h-full w-full"
          >
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover transition-smooth group-hover:scale-110"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-smooth group-hover:bg-black/40">
              <span className="flex items-center gap-2 rounded-full bg-background/90 px-4 py-2 text-sm font-semibold text-foreground opacity-0 shadow transition-smooth group-hover:opacity-100 group-focus-visible:opacity-100">
                <PlayCircle className="h-5 w-5 text-primary" />
                Voir la démo
              </span>
            </span>
          </button>
        ) : (
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover transition-smooth hover:scale-110"
          />
        )}
      </div>

      <div className="p-6 space-y-4">
        <h3 className="text-2xl font-semibold">{project.title}</h3>

        {project.focus && (
          <p className="text-sm font-medium text-primary/90 line-clamp-1">
            {project.focus}
          </p>
        )}

        <p
          ref={descRef}
          className={`text-muted-foreground ${
            expanded ? "" : "line-clamp-3"
          }`}
        >
          {project.description}
        </p>

        {canExpand && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
          >
            {expanded ? (
              <>
                Réduire <ChevronUp className="h-4 w-4" />
              </>
            ) : (
              <>
                Voir plus <ChevronDown className="h-4 w-4" />
              </>
            )}
          </button>
        )}

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 pt-4">
          {hasGallery && (
            <Button variant="secondary" size="sm" className="gap-2" onClick={() => setGalleryOpen(true)}>
              <PlayCircle className="h-4 w-4" />
              Démo
            </Button>
          )}

          {project.githubUrl && (
            <Button asChild variant="outline" size="sm" className="gap-2">
              <a href={project.githubUrl} target="_blank" rel="noreferrer">
                <Github className="h-4 w-4" />
                Code
              </a>
            </Button>
          )}

          {project.liveUrl && (
            <Button
              asChild
              size="sm"
              className="gap-2 transition-transform hover:animate-pulseHover">
              <a href={project.liveUrl} target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </a>
            </Button>
          )}
        </div>
      </div>

      {hasGallery && (
        <ProjectGallery
          title={project.title}
          media={project.gallery!}
          open={galleryOpen}
          onOpenChange={setGalleryOpen}
        />
      )}
    </Card>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="bg-muted/30 px-6 py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-16 space-y-4 text-center">
          <h2 className="text-4xl font-bold md:text-5xl">Mes projets</h2>
          <p className="mx-auto max-w-2xl text-xl text-muted-foreground">
            Une sélection de mes travaux récents et de mes projets parallèles
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
