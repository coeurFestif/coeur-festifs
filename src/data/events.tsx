import { Event } from "../schema/event";
import { useTranslation } from "react-i18next";
import { sortEvents } from "../utils/eventDates";
import choco from "../assets/choco.jpg";
import prismart from "../assets/prismart.png";
import birthday from "../assets/30yB.png";
import gcpp from "../assets/Gcpp.png";
import repit from "../assets/repitProvidence.png";
import debrouillard from "../assets/debrouillard.png";
import drJulien from "../assets/drJulien.png";
import Gallimard from "../assets/Gallimard.jpg";
import Scholastic from "../assets/Scholastic.png";
import renojouets from "../assets/renojouets.jpeg";
import leveeDeFonds from "../assets/levee.jpg";
import halloween from "../assets/halloween.png";
import noelParty from "../assets/noelParty.jpg";
import foireMetier from "../assets/foireMetier.png";
import guignole from "../assets/guignole.png";
import logo from "../assets/logo.png";
// 2026 season (from "update website.pdf")
import aafq from "../assets/aafq.jpg";
import promis from "../assets/promis2026.jpg";
import repit26 from "../assets/repitProvidence2026.jpg";
import mountainSights from "../assets/mountainSights2026.jpg";
import ronaldMcDonald from "../assets/ronaldMcDonald.jpg";
import lemoyne from "../assets/maisonFamilleLemoyne.jpg";
import tremplin from "../assets/maisonTremplin.jpg";
import oqsef from "../assets/oqsef.jpg";
import actionNouvelleVie from "../assets/actionNouvelleVie.jpg";
import renojouets26 from "../assets/renojouets2026.jpg";
import ev26BouleNeige from "../assets/ev26-bouleNeige.jpg";
import ev26FoireSciencesPromis from "../assets/ev26-foireSciencesPromis.jpg";
import ev26Jurassique from "../assets/ev26-jurassique.jpg";
import ev26Sago from "../assets/ev26-sago.jpg";
import ev26Pizza from "../assets/ev26-pizza.jpg";
import ev26Retrouvailles from "../assets/ev26-retrouvailles.jpg";
import ev26FoireSciencesLemoyne from "../assets/ev26-foireSciencesLemoyne.jpg";
import ev26JeuxDecouvertes from "../assets/ev26-jeuxDecouvertes.jpg";
import ev26RetourEcole from "../assets/ev26-retourEcole.jpg";
import ev26Shrek from "../assets/ev26-shrek.jpg";
import ev26KungFuPanda from "../assets/ev26-kungFuPanda.jpg";
import ev26PiqueNique from "../assets/ev26-piqueNique.jpg";
import ev26HalloweenRMH from "../assets/ev26-halloweenRMH.jpg";
import ev26HalloweenCHU from "../assets/ev26-halloweenCHU.jpg";
import ev26HalloweenLemoyne from "../assets/ev26-halloweenLemoyne.jpg";
import ev26EspaceInclusif from "../assets/ev26-espaceInclusif.jpg";
import ev26HalloweenMountain from "../assets/ev26-halloweenMountain.jpg";
import ev26Patissiers from "../assets/ev26-patissiers.jpg";
import ev26FoireMetiers from "../assets/ev26-foireMetiers.jpg";
import ev26Symposium from "../assets/ev26-symposium.jpg";
import ev26CineRepit from "../assets/ev26-cineRepit.jpg";
import ev26CinqASept from "../assets/ev26-5a7.jpg";
import ev26NoelPromis from "../assets/ev26-noelPromis.jpg";
import ev26NoelAAFQ from "../assets/ev26-noelAAFQ.jpg";

/** Stand-in poster for events with no photo yet; kept out of the home hero pile. */
export const PLACEHOLDER_IMAGE = logo;

export const useEventData = (): Event[] => {
  const { t } = useTranslation();

  const events: Event[] = [
    {
      id: "1",
      startsAt: "2025-01-11",
      title: t("events.events.0.title"),
      date: t("events.events.0.date"),
      location: t("events.events.0.location"),
      capacity: 100,
      description: t("events.events.0.description"),
      partner: ["Répit providence"],
      Sponsor: ["Fondation Réno-Jouets"],
      SponsorImg: [renojouets],
      partnerImg: [repit],
      image: choco,
      isAvailable: true,
      isPast: true,
    },
    {
      id: "2",
      startsAt: "2025-04-10",
      title: t("events.events.1.title"),
      date: t("events.events.1.date"),
      location: t("events.events.1.location"),
      description: t("events.events.1.description"),
      image: gcpp,
      partner: ["Fondation du Dr Julien"],
      partnerImg: [drJulien],
      Sponsor: ["Scholastic", "Librairie Gallimard", "Les Débrouillards"],
      SponsorImg: [Scholastic, Gallimard, debrouillard],
      isAvailable: true,
      isPast: true,
    },
    {
      id: "3",
      startsAt: "2025-08-23",
      title: t("events.events.2.title"),
      date: t("events.events.2.date"),
      location: t("events.events.2.location"),
      description: t("events.events.2.description"),
      image: birthday,
      isAvailable: true,
      isPast: true,
    },
    {
      id: "4",
      startsAt: "2025-09-06T14:00",
      endsAt: "2025-09-06T19:00",
      title: t("events.events.3.title"),
      date: t("events.events.3.date"),
      location: t("events.events.3.location"),
      description: t("events.events.3.description"),
      partner: ["La Maison de la culture de Côte-des-Neiges"],
      image: prismart,
      isAvailable: true,
      isPast: true,
    },
    {
      id: "5",
      startsAt: "2025-11-01",
      title: t("events.events.4.title"),
      date: t("events.events.4.date"),
      location: t("events.events.4.location"),
      description: t("events.events.4.description"),
      partner: [
        "CCSIG",
        "Sainte-Justine au Coeur du Monde",
        "Carrefour Jeunesse Emploi Côte-des-Neiges",
      ],
      image: leveeDeFonds,
      isAvailable: true,
      isPast: true,
    },
    {
      id: "6",
      startsAt: "2025-10-31",
      title: t("events.events.5.title"),
      date: t("events.events.5.date"),
      location: t("events.events.5.location"),
      description: t("events.events.5.description"),
      isAvailable: true,
      isPast: true,
      partner: ["Centre communautaire Mountain Sights"],
      image: halloween,
    },
    {
      id: "7",
      startsAt: "2025-11-22",
      title: t("events.events.6.title"),
      date: t("events.events.6.date"),
      location: t("events.events.6.location"),
      description: t("events.events.6.description"),
      isAvailable: true,
      isPast: true,
      partner: ["Promis", "Mini Molars Club"],
      image: foireMetier,
    },
    {
      id: "8",
      startsAt: "2025-12-13",
      title: t("events.events.7.title"),
      date: t("events.events.7.date"),
      location: t("events.events.7.location"),
      description: t("events.events.7.description"),
      isAvailable: true,
      isPast: true,
      partner: ["Promis"],
      image: noelParty,
    },
    {
      id: "9",
      startsAt: "2025-12-13",
      title: t("events.events.8.title"),
      date: t("events.events.8.date"),
      location: t("events.events.8.location"),
      description: t("events.events.8.description"),
      isAvailable: true,
      isPast: true,
      partner: ["Centre spécialisé de pédiatrie sociale", "Garage à Musique"],
      image: guignole,
    },
    {
      id: "10",
      startsAt: "2026-02-01",
      title: t("events.events.9.title"),
      date: t("events.events.9.date"),
      location: t("events.events.9.location"),
      description: t("events.events.9.description"),
      partner: ["Répit Providence"],
      partnerImg: [repit26],
      Sponsor: ["Fondation Réno-Jouets"],
      SponsorImg: [renojouets26],
      image: ev26BouleNeige,
      isAvailable: true,
    },
    {
      id: "11",
      startsAt: "2026-02-21",
      title: t("events.events.10.title"),
      date: t("events.events.10.date"),
      location: t("events.events.10.location"),
      description: t("events.events.10.description"),
      partner: ["PROMIS"],
      partnerImg: [promis],
      Sponsor: ["Fondation Réno-Jouets"],
      SponsorImg: [renojouets26],
      image: ev26FoireSciencesPromis,
      isAvailable: true,
    },
    {
      id: "12",
      startsAt: "2026-03-03",
      title: t("events.events.11.title"),
      date: t("events.events.11.date"),
      location: t("events.events.11.location"),
      description: t("events.events.11.description"),
      partner: ["PROMIS"],
      partnerImg: [promis],
      image: ev26Jurassique,
      isAvailable: true,
    },
    {
      id: "13",
      startsAt: "2026-03-26",
      title: t("events.events.12.title"),
      date: t("events.events.12.date"),
      location: t("events.events.12.location"),
      description: t("events.events.12.description"),
      partner: ["Centre communautaire Mountain Sights"],
      partnerImg: [mountainSights],
      image: ev26Sago,
      isAvailable: true,
    },
    {
      id: "14",
      startsAt: "2026-05-06",
      title: t("events.events.13.title"),
      date: t("events.events.13.date"),
      location: t("events.events.13.location"),
      description: t("events.events.13.description"),
      partner: ["Maison Tremplin de Longueuil"],
      partnerImg: [tremplin],
      image: ev26Pizza,
      isAvailable: true,
    },
    {
      id: "15",
      startsAt: "2026-05-09",
      title: t("events.events.14.title"),
      date: t("events.events.14.date"),
      location: t("events.events.14.location"),
      description: t("events.events.14.description"),
      partner: ["Millénium Québecor UdeM"],
      image: ev26Retrouvailles,
      isAvailable: true,
    },
    {
      id: "16",
      startsAt: "2026-05-16",
      title: t("events.events.15.title"),
      date: t("events.events.15.date"),
      location: t("events.events.15.location"),
      description: t("events.events.15.description"),
      partner: ["Maison de la Famille Lemoyne"],
      partnerImg: [lemoyne],
      image: ev26FoireSciencesLemoyne,
      isAvailable: true,
    },
    {
      id: "17",
      startsAt: "2026-06-04",
      title: t("events.events.16.title"),
      date: t("events.events.16.date"),
      location: t("events.events.16.location"),
      description: t("events.events.16.description"),
      partner: ["Maison Ronald McDonald de Montréal"],
      partnerImg: [ronaldMcDonald],
      image: PLACEHOLDER_IMAGE,
      isAvailable: true,
    },
    {
      id: "18",
      startsAt: "2026-06-24",
      title: t("events.events.17.title"),
      date: t("events.events.17.date"),
      location: t("events.events.17.location"),
      description: t("events.events.17.description"),
      partner: ["Sports Laval"],
      image: PLACEHOLDER_IMAGE,
      isAvailable: true,
    },
    {
      id: "19",
      startsAt: "2026-07-10T13:00",
      endsAt: "2026-07-10T17:00",
      title: t("events.events.18.title"),
      date: t("events.events.18.date"),
      location: t("events.events.18.location"),
      description: t("events.events.18.description"),
      partner: ["Association d'anémie falciforme du Québec", "DrepaNoPain", "CHU Sainte-Justine"],
      partnerImg: [aafq],
      Sponsor: ["Poulet Rouge"],
      image: ev26JeuxDecouvertes,
      isAvailable: true,
    },
    {
      id: "20",
      startsAt: "2026-08-12",
      title: t("events.events.19.title"),
      date: t("events.events.19.date"),
      location: t("events.events.19.location"),
      description: t("events.events.19.description"),
      partner: ["Action Nouvelle Vie"],
      partnerImg: [actionNouvelleVie],
      image: ev26RetourEcole,
      isAvailable: true,
    },
    {
      id: "21",
      startsAt: "2026-08-19T18:15",
      title: t("events.events.20.title"),
      date: t("events.events.20.date"),
      location: t("events.events.20.location"),
      description: t("events.events.20.description"),
      partner: ["Maison Ronald McDonald de Montréal"],
      partnerImg: [ronaldMcDonald],
      image: ev26Shrek,
      isAvailable: true,
    },
    {
      id: "22",
      startsAt: "2026-08-26T18:15",
      title: t("events.events.21.title"),
      date: t("events.events.21.date"),
      location: t("events.events.21.location"),
      description: t("events.events.21.description"),
      partner: ["Maison Ronald McDonald de Montréal"],
      partnerImg: [ronaldMcDonald],
      image: ev26KungFuPanda,
      isAvailable: true,
    },
    {
      id: "23",
      startsAt: "2026-09-12",
      title: t("events.events.22.title"),
      date: t("events.events.22.date"),
      location: t("events.events.22.location"),
      description: t("events.events.22.description"),
      partner: ["Répit Providence"],
      partnerImg: [repit26],
      image: ev26PiqueNique,
      isAvailable: true,
    },
    {
      id: "24",
      startsAt: "2026-10-20",
      title: t("events.events.23.title"),
      date: t("events.events.23.date"),
      location: t("events.events.23.location"),
      description: t("events.events.23.description"),
      partner: ["Maison Ronald McDonald de Montréal"],
      partnerImg: [ronaldMcDonald],
      image: ev26HalloweenRMH,
      isAvailable: true,
    },
    {
      id: "25",
      startsAt: "2026-10-21",
      title: t("events.events.24.title"),
      date: t("events.events.24.date"),
      location: t("events.events.24.location"),
      description: t("events.events.24.description"),
      partner: ["CHU Sainte-Justine"],
      image: ev26HalloweenCHU,
      isAvailable: true,
    },
    {
      id: "26",
      startsAt: "2026-10-30",
      title: t("events.events.25.title"),
      date: t("events.events.25.date"),
      location: t("events.events.25.location"),
      description: t("events.events.25.description"),
      partner: ["Maison de la Famille Lemoyne"],
      partnerImg: [lemoyne],
      image: ev26HalloweenLemoyne,
      isAvailable: true,
    },
    {
      id: "27",
      startsAt: "2026-10-31",
      title: t("events.events.26.title"),
      date: t("events.events.26.date"),
      location: t("events.events.26.location"),
      description: t("events.events.26.description"),
      partner: ["Espace Relève"],
      image: ev26EspaceInclusif,
      isAvailable: true,
    },
    {
      id: "28",
      startsAt: "2026-10-31",
      title: t("events.events.27.title"),
      date: t("events.events.27.date"),
      location: t("events.events.27.location"),
      description: t("events.events.27.description"),
      partner: ["Centre communautaire Mountain Sights"],
      partnerImg: [mountainSights],
      image: ev26HalloweenMountain,
      isAvailable: true,
    },
    {
      id: "29",
      startsAt: "2026-11-05",
      title: t("events.events.28.title"),
      date: t("events.events.28.date"),
      location: t("events.events.28.location"),
      description: t("events.events.28.description"),
      partner: ["Maison Tremplin de Longueuil"],
      partnerImg: [tremplin],
      image: ev26Patissiers,
      isAvailable: true,
    },
    {
      id: "30",
      startsAt: "2026-11-07",
      title: t("events.events.29.title"),
      date: t("events.events.29.date"),
      location: t("events.events.29.location"),
      description: t("events.events.29.description"),
      partner: ["PROMIS"],
      partnerImg: [promis],
      image: ev26FoireMetiers,
      isAvailable: true,
    },
    {
      id: "31",
      startsAt: "2026-11-07",
      title: t("events.events.30.title"),
      date: t("events.events.30.date"),
      location: t("events.events.30.location"),
      description: t("events.events.30.description"),
      partner: ["Association d'anémie falciforme du Québec"],
      partnerImg: [aafq],
      image: ev26Symposium,
      isAvailable: true,
    },
    {
      id: "32",
      startsAt: "2026-12-04",
      title: t("events.events.31.title"),
      date: t("events.events.31.date"),
      location: t("events.events.31.location"),
      description: t("events.events.31.description"),
      partner: ["Maison de la Famille Lemoyne"],
      partnerImg: [lemoyne],
      image: ev26CineRepit,
      isAvailable: true,
    },
    {
      id: "33",
      startsAt: "2026-12-05",
      title: t("events.events.32.title"),
      date: t("events.events.32.date"),
      location: t("events.events.32.location"),
      description: t("events.events.32.description"),
      partner: ["OQSEF"],
      partnerImg: [oqsef],
      image: PLACEHOLDER_IMAGE,
      isAvailable: true,
    },
    {
      id: "34",
      startsAt: "2026-12-10",
      title: t("events.events.33.title"),
      date: t("events.events.33.date"),
      location: t("events.events.33.location"),
      description: t("events.events.33.description"),
      partner: ["Maison Ronald McDonald de Montréal"],
      partnerImg: [ronaldMcDonald],
      image: ev26CinqASept,
      isAvailable: true,
    },
    {
      id: "35",
      startsAt: "2026-12-12",
      title: t("events.events.34.title"),
      date: t("events.events.34.date"),
      location: t("events.events.34.location"),
      description: t("events.events.34.description"),
      partner: ["PROMIS"],
      partnerImg: [promis],
      image: ev26NoelPromis,
      isAvailable: true,
    },
    {
      id: "36",
      startsAt: "2026-12-20",
      title: t("events.events.35.title"),
      date: t("events.events.35.date"),
      location: t("events.events.35.location"),
      description: t("events.events.35.description"),
      partner: ["Association d'anémie falciforme du Québec"],
      partnerImg: [aafq],
      image: ev26NoelAAFQ,
      isAvailable: true,
    },
    {
      id: "37",
      startsAt: "2026-12-22",
      title: t("events.events.36.title"),
      date: t("events.events.36.date"),
      location: t("events.events.36.location"),
      description: t("events.events.36.description"),
      partner: ["Centre communautaire Mountain Sights"],
      partnerImg: [mountainSights],
      image: PLACEHOLDER_IMAGE,
      isAvailable: true,
    },
  ];

  // Past/upcoming is derived from startsAt (see utils/eventDates), so an event
  // moves to "Passés" by itself the day after it happens.
  return sortEvents(events.filter((e) => e.isAvailable));
};
