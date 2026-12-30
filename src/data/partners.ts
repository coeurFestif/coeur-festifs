import aafq from "../assets/aafq.jpg";
import promis from "../assets/promis2026.jpg";
import repit from "../assets/repitProvidence2026.jpg";
import mountainSights from "../assets/mountainSights2026.jpg";
import ronaldMcDonald from "../assets/ronaldMcDonald.jpg";
import lemoyne from "../assets/maisonFamilleLemoyne.jpg";
import tremplin from "../assets/maisonTremplin.jpg";
import oqsef from "../assets/oqsef.jpg";
import carrefour from "../assets/CJE2026.jpg";
import actionNouvelleVie from "../assets/actionNouvelleVie.jpg";
import garageMusique from "../assets/garageMusique.png";
import renojouets from "../assets/renojouets2026.jpg";
import editionsFrancophonie from "../assets/editionsFrancophonie.jpg";
import scholastic from "../assets/Scholastic.png";
import debrouillard from "../assets/debrouillard.png";
import nuba from "../assets/nuba.jpg";

export interface Org {
  name: string;
  img: string;
}

/** Community partners: active collaborators on events. */
export const PARTNERS: Org[] = [
  { img: aafq, name: "Association d'anémie falciforme du Québec" },
  { img: promis, name: "PROMIS" },
  { img: repit, name: "Répit Providence" },
  { img: mountainSights, name: "Centre communautaire Mountain Sights" },
  { img: ronaldMcDonald, name: "Maison Ronald McDonald de Montréal" },
  { img: lemoyne, name: "Maison de la Famille Lemoyne" },
  { img: tremplin, name: "Maison Tremplin de Longueuil" },
  { img: oqsef, name: "OQSEF" },
  { img: carrefour, name: "Carrefour Jeunesse Emploi CDN–Outremont–VMR" },
  { img: actionNouvelleVie, name: "Action Nouvelle Vie" },
  { img: garageMusique, name: "Garage à Musique" },
];

/** Sponsors: donated goods or funds for specific events. */
export const SPONSORS: Org[] = [
  { img: renojouets, name: "Fondation Réno-Jouets" },
  { img: editionsFrancophonie, name: "Les Éditions de la Francophonie" },
  { img: scholastic, name: "Scholastic Canada" },
  { img: debrouillard, name: "Les Débrouillards" },
  { img: nuba, name: "Nûba Atelier" },
];

/** From aboutUs.benevoleText. Update both if the team grows. */
export const VOLUNTEER_COUNT = "35+";
