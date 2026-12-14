import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, ChevronDown, ChevronUp } from "lucide-react";

type Project = {
  title: string;
  focus?: string;
  description: string;
  tags: string[];
  image: string;
  githubUrl?: string;
  liveUrl?: string;
  status?: string;
};

const projects: Project[] = [
  {
    title: "Plateforme d’actualités tech avec gestion complète des articles",
    focus: "Rôle : API REST + auth JWT + back-office admin + éditeur riche",
    description:
      "Application web permettant de consulter des articles classés par catégorie, avec un espace administrateur sécurisé pour créer, modifier et publier du contenu via un éditeur riche.",
    tags: ["Node.js", "Express", "JWT", "Quill", "Render"],
    image: `${import.meta.env.BASE_URL}images/visuels/technews.jpg`,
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
    status: "En cours",
  },
  {
    title: "Annuaire de restaurant",
    focus: "Focus : mobile-first, responsive, animations CSS, loader",
    description:
      "Création du site en suivant les maquettes fournies sur Figma. L'objectif de ce projet est de développer en mobile first et d'appliquer le responsive design. Parmi les demandes, création d'un loader, appliquer des animations CSS et keyframes.",
    tags: ["HTML", "CSS", "Sass"],
    image: `${import.meta.env.BASE_URL}images/visuels/ohmyfood.jpg`,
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
    githubUrl: "https://github.com/pabarn-dev/Ninacarducci",
    liveUrl: "https://pabarn-dev.github.io/Ninacarducci",
  },
];

const ProjectCard = ({ project }: { project: Project }) => {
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
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-smooth hover:scale-110"
        />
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

        <div className="flex gap-4 pt-4">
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
