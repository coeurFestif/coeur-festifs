import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Les traductions pour chaque langue
const resources = {
  en: {
    translation: {
      events_title: "Upcoming Events",
      events_subtitle: "Discover exciting upcoming events on our site",
      date: "Date",
      location: "Location",
      not_found: "Event not found",
      homepage: {
        title: "Discover upcoming events",
        subtitle: "Discover the latest news and events on our site",
        explore: "Explore",
        partnershipTitle: "Our Partners",
        stats: {
          volunteers: "Volunteers",
          events: "Events",
          partners: "Partners",
          founders: "Founders",
        },
      },

      footer: {
        title: "Events",
        desc: "Bringing joy and unforgettable memories to children in vulnerable situations, one festive day at a time.",
        contact: "Contact us",
        nav: "Navigation",
        rights: "All rights reserved.",
        madeWith: "Made with ♥ for children",
      },

      aboutUs: {
        title: "About us",
        presidentsTitle: "Meet our team",
        presidentsText: "Co-president",
        teamLabel: "Our team",
        benevoleText:
          "We are proud to have 35+ dedicated volunteers who share their time, energy, and passion to brighten the lives of children.",
        missionTitle: "Our Mission",
        missionText:
          "Our mission is simple yet profound: to offer moments of happiness to children living in vulnerable situations by organizing festive, fun, and accessible events. We firmly believe that every child deserves to smile and experience joy, at least for one day.",
        valuesTitle: "Our Values",
        valuesText:
          "We believe in compassion, community, and making the world a better place through charitable actions.",
        desc: "We are Coeurs Festifs, a community project founded by two medical students. Our mission is simple: to bring joy, laughter, and unforgettable memories to children in vulnerable situations, for one festive, fun-filled, magical day. We believe that every child deserves to smile and be fully included. That’s why we organize accessible and engaging activities, guided by values that are deeply important to us: compassion, community, and inclusion. By creating these moments of happiness, we hope to make a small positive difference in their lives… one smile at a time 🌟!",
      },

      contactUs: {
        title: "Contact us",
        subtitle: "For any questions, feel free to contact us here.",
        invalidEmail: "Invalid email address",
        successMessage: "Your message has been sent successfully!",
        errorMessage: "An error occurred. Please try again.",
        form: {
          name: "Name",
          email: "Email",
          message: "Message",
          submit: "Submit",
          sending: "Sending...",
        },
      },

      notFound: {
        title: "404",
        subtitle: "Page not found",
        desc: "The page you're looking for doesn't exist or has been moved.",
        backHome: "Back to home",
      },

      events: {
        title: "Events",
        subtitle: "Discover exciting upcoming events on our site",
        noEventsMessage: "No events scheduled at the moment.",
        viewDetails: "View details",
        upcomingTitle: "Upcoming Events",
        pastTitle: "Past Events",
        noUpcomingMessage: "No upcoming events yet — stay tuned!",
        pastBadge: "Past",
        filterUpcoming: "Upcoming",
        filterPast: "Past",
        notFound: "Event not found",
        notFoundDesc: "This event does not exist or has been removed.",
        share: "Share",
        copied: "Copied!",
        partner: "Partners",
        sponsor: "Sponsors",
        collaboration: " In collaboration with ",
        Footer: {
          title: "Stay connected !",
          desc: "Many exciting events are in the works! Stay connected and follow us on our social media to not miss anything. We are also open to your ideas and project proposals for future partnerships. Feel free to contact us — we would be delighted to collaborate with you! 😊",
          contact: "Contact us",
        },
        events: [
          {
            id: 1,
            title: "ChocoChaud and Snowball Fight",
            date: "Saturday, January 11, 2025",
            location: "1855, rue Dézéry at Répit Providence",
            description:
              "Parents, children and people from the neighborhood, come play games and drink delicious hot chocolate.",
          },
          {
            id: 2,
            title: "Big Hearts, Little Teachers",
            date: "Thursday, April 10, 2025",
            location:
              "Jean-Brillant Pavilion & Humanities and Social Sciences Library, Université de Montréal",
            description:
              "A special event, in collaboration with the Fondation du Dr Julien, will highlight young people who presented a law course at the Université de Montréal. The day will include an exclusive visit to the Humanities and Social Sciences Library, fun activities, and surprises to celebrate their commitment.",
          },
          {
            id: 3,
            title:
              "Annual Picnic of Répit Providence (30th Anniversary of the Organization)",
            date: "Saturday, August 23, 2025",
            location: "Sarah-Maxwell Park",
            description: "Coeurs Festifs participated as a volunteer",
          },
          {
            id: 4,
            title: "PRISMART",
            date: "Saturday, September 6 from 2:00 PM to 7:00 PM",
            location: "Martin Luther King Park",
            description:
              "Coeurs Festifs will have a booth. Come visit us in large numbers!",
          },
          {
            id: 5,
            title: "Levée de Fonds",
            date: "Saturday, November 1, 2025",
            location: "",
            description:
              "💖✨ Thank you all for your incredible generosity! ✨💖\n\n" +
              "Thanks to you, the fundraiser “CCSIG x Festive Hearts for Sainte-Justine au Cœur du Monde” has reached our goal of $1,000! 🎉\n\n" +
              "🎁 Over 25 toys have been purchased and will be distributed to patients during the next mission in Côte d’Ivoire. The remaining funds will be donated directly to the Sainte-Justine au Cœur du Monde foundation to support their work with children.\n\n" +
              "🙏 This achievement would not have been possible without your kindness and support. You’ve truly made a difference!\n\n" +
              "💖 Together, we’ve created smiles and brought a touch of magic to children who need it most. Thank you from the bottom of our hearts!\n\n" +
              "— The CCSIG & Coeur Festifs Team",
          },
          {
            id: 6,
            title: "Halloween Party",
            date: "Friday, October 31, 2025",
            location: "5111 Rue Paré, Montréal, QC H4P 2B1",
            description:
              "Join us for a spooktacular Halloween celebration filled with fun activities!",
          },
          {
            id: 7,
            title: "Career Fair",
            date: "Saturday, November 22, 2025",
            location:
              "3333 chemin de la Côte Sainte-Catherine, Montréal, QC H3T 1C8",
            description: "Come and discover various fields of study with us!",
          },
          {
            id: 8,
            title: "Christmas Party with Promis",
            date: "Saturday, December 13, 2025",
            location:
              "3333 chemin de la Côte Sainte-Catherine, Montréal, QC H3T 1C8",
            description: "Come celebrate Christmas with us!",
          },
          {
            id: 9,
            title: "Dr. Julien's Guignolée with the Garage à Musique",
            date: "Saturday, December 13, 2025",
            location: "2080, avenue Bennett, Montréal, QC H1V 3S6",
            description:
              "Enjoy a warm atmosphere and fun activities while supporting a great cause!",
          },
          {
            id: 10,
            title: "Snowballs and Hot Chocolate",
            date: "Sunday, February 1, 2026",
            location: "1855 Rue Dézéry, Montréal, QC H1W 2S1",
            description:
              "For the second year in a row, Coeurs Festifs joined the kids and families of Répit Providence for a winter activity all about fun and sharing. With games, activities and hot chocolate, young and old enjoyed a warm moment celebrating the joys of winter and making great memories together.",
          },
          {
            id: 11,
            title: "Science Fair",
            date: "Saturday, February 21, 2026",
            location: "3333 Chemin de la Côte-Sainte-Catherine, Montréal, QC H3T 1C8",
            description:
              "The kids at PROMIS were invited to explore the world of science through a series of interactive booths and fun experiments. Building a robotic hand, a lemon battery, a water filter and a lava lamp: hands-on experiments that let them learn by doing, test ideas and give free rein to their scientific curiosity.",
          },
          {
            id: 12,
            title: "A Jurassic Morning",
            date: "Tuesday, March 3, 2026",
            location: "3333 Chemin de la Côte-Sainte-Catherine, Montréal, QC H3T 1C8",
            description:
              "Dinosaurs took over the PROMIS day camp for a morning full of discoveries and themed games! Through activities inspired by the prehistoric world, the kids let their imaginations run wild, took on challenges and set off to discover these fascinating creatures.",
          },
          {
            id: 13,
            title: "Les grands fruits – Cooking Workshop",
            date: "Thursday, March 26, 2026",
            location: "5111 Rue Paré, Montréal, QC H4P 1P4",
            description:
              "Time to get creative in the kitchen! The kids took part in a cooking workshop where they made their own sago drink, a dessert popular in many Asian countries. The cooking was followed by games and sharing, so everyone could discover new flavours while having a great time together.",
          },
          {
            id: 14,
            title: "Cooking Workshop – Make Your Own Pizza",
            date: "Wednesday, May 6, 2026",
            location: "267 Rue Toulouse, Longueuil, QC J4L 4X1",
            description:
              "The kids put on their aprons and became real little chefs for a pizza workshop! From the dough to the toppings, everyone made their own pizza just the way they like it. The activity continued outside with games and fun moments together, in a lively and friendly atmosphere.",
          },
          {
            id: 15,
            title: "Université de Montréal Grand Reunion – Millénium Québecor",
            date: "Saturday, May 9, 2026",
            location: "1375 Avenue Thérèse-Lavoie-Roux, Outremont, QC H2V 0B3",
            description:
              "Coeurs Festifs took part in the Université de Montréal Grand Reunion, a chance to celebrate the bonds that unite the university community. Being there let us contribute to a unifying event and share our community commitment beyond the activities we organize with our partner organizations.",
          },
          {
            id: 16,
            title: "Science Fair",
            date: "Saturday, May 16, 2026",
            location: "1855 Rue Saint-Pierre, Lemoyne, QC J4P",
            description:
              "Curiosity was in the air at this second science fair! The kids discovered all kinds of scientific phenomena through hands-on experiments and interactive booths, including building a robotic hand and making a water filter. A great chance to learn differently, ask questions and discover that science can be as fun as it is fascinating.",
          },
          {
            id: 17,
            title: "Drawing and Crafts",
            date: "Thursday, June 4, 2026",
            location: "5800 Chemin Hudson, Montréal, QC H3S 2G5",
            description:
              "Room for imagination and creativity! The kids took part in a drawing and crafts workshop where they made their own characters and brought their ideas to life. An artistic, playful moment that let them create at their own pace, express themselves and go home with their little creations.",
          },
          {
            id: 18,
            title: "Games Afternoon",
            date: "Wednesday, June 24, 2026",
            location: "",
            description:
              "An afternoon of play, movement and the joy of being together! Alongside the kids, Coeurs Festifs took part in an activity that encouraged sharing, participation and moments of connection. A lovely chance to relax and celebrate the pleasure of being together.",
          },
          {
            id: 19,
            title: "Games and Discoveries Day",
            date: "Friday, July 10, 2026, 1 to 5 PM",
            location: "The Rec Room Royalmount, 5050 Chemin de la Côte-de-Liesse, Mont-Royal, QC H4P 0C9",
            description:
              "Children and families affected by sickle cell disease gathered at The Rec Room Royalmount for a day designed especially for them. On the program: arcade games, lunch offered by Poulet Rouge Royalmount, interactive booths run by CHU Sainte-Justine professionals, and prizes for the participants. A festive day that let families get together, have fun and make precious memories in a welcoming setting.",
          },
          {
            id: 20,
            title: "Back to School 2026",
            date: "Wednesday, August 12, 2026",
            location: "740, rue Saint-Charles Est, Longueuil, QC J4H 1C2",
            description:
              "For the Back to School event organized by Action Nouvelle Vie, Coeurs Festifs volunteers rallied to support the team on site and help the initiative run smoothly. Part of our commitment to supporting community organizations and contributing concretely to initiatives that help young people and their families.",
          },
          {
            id: 21,
            title: "Shrek Movie Night",
            date: "Wednesday, August 19, 2026, 6:15 PM",
            location: "5800 Chemin Hudson, Montréal, QC H3S 2G5",
            description:
              "The Ronald McDonald House turned into a little movie theatre for an evening devoted to Shrek! Kids and their families enjoyed a screening in a cozy, friendly atmosphere. A chance to laugh, relax and share some family entertainment, away from the sometimes demanding routine of hospital stays.",
          },
          {
            id: 22,
            title: "Kung Fu Panda Movie Night",
            date: "Wednesday, August 26, 2026, 6:15 PM",
            location: "5800 Chemin Hudson, Montréal, QC H3S 2G5",
            description:
              "After the success of our first movie night, kids and their families were invited to a new screening, this time featuring Kung Fu Panda! In a home-cinema atmosphere, young and old enjoyed a moment of relaxation, laughter and entertainment. A simple evening to bring a little lightness to families' daily lives.",
          },
          {
            id: 23,
            title: "Annual Picnic",
            date: "Saturday, September 12, 2026",
            location: "1855 Rue Dézéry, Montréal, QC H1W 2S1",
            description:
              "Coeurs Festifs was happy to take part in Répit Providence's annual picnic, a chance to see the kids, families and community members again in a festive atmosphere.",
          },
          {
            id: 24,
            title: "Halloween Party",
            date: "Tuesday, October 20, 2026",
            location: "5800 Chemin Hudson, Montréal, QC H3S 2G5",
            description:
              "Halloween came to the Ronald McDonald House! Coeurs Festifs helped give the kids and their families a moment full of fantasy and good cheer. A chance to add a little magic to their daily lives, celebrate the season and enjoy a festive family break.",
          },
          {
            id: 25,
            title: "Halloween Party",
            date: "Wednesday, October 21, 2026",
            location: "3175 Chemin de la Côte-Sainte-Catherine, Montréal, QC H3T 1C5",
            description:
              "For Halloween, Coeurs Festifs joined the festivities at CHU Sainte-Justine to give the kids a moment of celebration and fun. In a Halloween-themed atmosphere, the goal of the activity was to make room for play, imagination and smiles, bringing a touch of magic to their daily lives.",
          },
          {
            id: 26,
            title: "Halloween Party",
            date: "Friday, October 30, 2026",
            location: "1855 Rue Saint-Pierre, Lemoyne, QC J4P",
            description:
              "The kids at the Maison de la Famille Lemoyne celebrated Halloween with an activity full of creativity and good cheer. Coeurs Festifs took part in this special day to help create a unifying celebration where the kids could enjoy the festive spirit of the season.",
          },
          {
            id: 27,
            title: "Espace Inclusif Launch",
            date: "Saturday, October 31, 2026",
            location: "7101 Avenue du Parc, Montréal, QC H3N 1X9",
            description:
              "Coeurs Festifs took part in the launch of Espace Inclusif, an initiative led by Espace Relève. The gathering highlighted the importance of creating welcoming spaces where every young person can find their place, take part and thrive. We are happy to support initiatives that help build more inclusive and accessible communities.",
          },
          {
            id: 28,
            title: "Halloween Party",
            date: "Saturday, October 31, 2026",
            location: "5111 Rue Paré, Montréal, QC H4P 1P4",
            description:
              "To mark Halloween, Coeurs Festifs joined the Mountain Sights Community Centre for a celebration for the neighbourhood's kids. A chance to get together, enjoy the festive spirit of the season and share moments full of laughter and good cheer.",
          },
          {
            id: 29,
            title: "Les grands pâtissiers",
            date: "Thursday, November 5, 2026",
            location: "267 Rue Toulouse, Longueuil, QC J4L 4X1",
            description:
              "The kids put on their aprons for a baking activity! This workshop let them get their hands in the dough, discover the joy of making treats and let their creativity loose in the kitchen. A delicious experience that brings people together, builds independence and always ends best when you can share the result!",
          },
          {
            id: 30,
            title: "Career Fair",
            date: "Saturday, November 7, 2026",
            location: "3333 Chemin de la Côte-Sainte-Catherine, Montréal, QC H3T 1C8",
            description:
              "What if you could discover a job you had never even thought of? The Career Fair let the kids at PROMIS explore a variety of professions and paths through meetings and conversations about the world of work. The goal: broaden their horizons, spark new ambitions and show them possibilities they don't always have access to in their immediate surroundings.",
          },
          {
            id: 31,
            title: "AAFQ Symposium 2026",
            date: "Saturday, November 7, 2026",
            location: "Grand Hôtel TIMES Laval – Centropolis, 1700, rue Jeanne-Mance, Laval, QC H7T 0R2",
            description:
              "Coeurs Festifs took part in the 2026 Symposium of the Sickle Cell Anemia Association of Quebec, a gathering of the community affected by the disease and the many people involved in supporting it. Our participation reflects our commitment to initiatives that promote the well-being of young people and families, and to stronger ties with the organizations that support them.",
          },
          {
            id: 32,
            title: "Répit Movie Night",
            date: "Friday, December 4, 2026",
            location: "1855 Rue Saint-Pierre, Lemoyne, QC J4P",
            description:
              "A movie night to slow down, get together and relax! Coeurs Festifs helped give kids and their families a chance to share a friendly moment around a film. A little break from daily life to make room for laughter, entertainment and the joy of being together.",
          },
          {
            id: 33,
            title: "Big Community Party – Let's Celebrate Our Children",
            date: "Saturday, December 5, 2026",
            location: "1052, avenue Seigneur-Lussier, Laval, QC H7C 2H3",
            description:
              "Coeurs Festifs took part in the big community party “Célébrons nos enfants” (Let's celebrate our children), an initiative that puts young people and families in the spotlight. The celebration brought everyone together around a shared goal: giving children a space where they can have fun, express themselves and fully enjoy their childhood.",
          },
          {
            id: 34,
            title: "Happy Hour Gathering",
            date: "Thursday, December 10, 2026",
            location: "5800 Chemin Hudson, Montréal, QC H3S 2G5",
            description:
              "Coeurs Festifs joined the families of the Ronald McDonald House for a friendly early-evening gathering. This get-together let families take a break from their daily routine, spend time together and share an evening in a warm atmosphere.",
          },
          {
            id: 35,
            title: "Christmas Party",
            date: "Saturday, December 12, 2026",
            location: "3333 Chemin de la Côte-Sainte-Catherine, Montréal, QC H3T 1C8",
            description:
              "The holiday magic was on at PROMIS! Coeurs Festifs volunteers helped with the celebrations by running several creative workshops, including jewellery making, crafts and face painting. A day full of creativity and festivities so the kids could celebrate Christmas and leave with great memories.",
          },
          {
            id: 36,
            title: "Christmas Party",
            date: "Sunday, December 20, 2026",
            location: "Patro Villeray, 7355 Avenue Christophe-Colomb, Montréal, QC H2R 2S5",
            description:
              "To celebrate the holidays, Coeurs Festifs joined the Sickle Cell Anemia Association of Quebec for a Christmas party for kids and their families. The gathering brought the community together for a festive, unifying moment, where the joy of celebrating together took centre stage.",
          },
          {
            id: 37,
            title: "Treasure Hunt",
            date: "Tuesday, December 22, 2026",
            location: "5111 Rue Paré, Montréal, QC H4P 1P4",
            description:
              "The kids at the Mountain Sights Community Centre were invited on an adventure with a treasure hunt in their neighbourhood! In small teams with adults, they followed clues, solved riddles and took on challenges to move through the course. An activity that called on teamwork, logic and observation, while letting them discover their neighbourhood in a new way.",
          },
        ],
      },

      navBar: {
        home: "Home",
        about: "About",
        contact: "Contact",
        events: "Events",
        donate: "Donate",
      },
    },
  },
  fr: {
    translation: {
      events_title: "Événements",
      events_subtitle:
        "Découvrez les événements passionnants à venir sur notre site",
      date: "Date",
      location: "Lieu",
      not_found: "Événement non trouvé",
      homepage: {
        title: "Découvrez les événements à venir",
        subtitle:
          "Découvrez les dernières actualités et événements sur notre site",
        explore: "Explorer",
        partnershipTitle: "Nos Partenaires",
        stats: {
          volunteers: "Bénévoles",
          events: "Événements",
          partners: "Partenaires",
          founders: "Fondatrices",
        },
      },

      aboutUs: {
        title: "À propos de nous",
        presidentsTitle: "Découvrez notre équipe",
        presidentsText: "Co-présidente",
        teamLabel: "Notre équipe",
        benevoleText:
          "Nous sommes fiers de pouvoir compter sur plus de 35 bénévoles engagés qui partagent leur temps, leur énergie et leur passion pour illuminer la vie des enfants.",
        missionTitle: "Notre Mission",
        missionText:
          "Notre mission est simple et profonde : offrir des moments de bonheur aux enfants vivant en situation de vulnérabilité, en organisant des événements festifs, amusants et accessibles. Nous croyons fermement que chaque enfant mérite de sourire et de vivre des moments de bonheur, au moins l’espace d’une journée.",
        valuesTitle: "Nos Valeurs",
        valuesText:
          "Nous croyons en la compassion, la communauté et à rendre le monde meilleur à travers des actions caritatives.",
        desc: " Nous sommes Cœurs Festifs, un projet communautaire fondé par deux étudiantes en médecine. Notre mission est simple : apporter de la joie, des rires et des souvenirs inoubliables aux enfants en situation de vulnérabilité, le temps d’une journée festive, amusante et remplie de magie. Nous croyons que chaque enfant mérite de sourire et d’être pleinement inclus. C’est pourquoi nous organisons des activités accessibles et engageantes, en mettant au cœur de nos actions des valeurs qui nous tiennent profondément à cœur : la compassion, la communauté et l’inclusion. En créant ces moments de bonheur, nous espérons avoir un petit impact positif dans leur vie...un sourire à la fois🌟!",
      },

      footer: {
        title: "Événements",
        desc: "Apporter de la joie et des souvenirs inoubliables aux enfants en situation de vulnérabilité, une journée festive à la fois.",
        contact: "Contactez-nous",
        nav: "Navigation",
        rights: "Tous droits réservés.",
        madeWith: "Fait avec ♥ pour les enfants",
      },

      contactUs: {
        title: "Contactez-nous",
        subtitle: "Pour toute question, n'hésitez pas à nous contacter ici.",
        invalidEmail: "Adresse courriel invalide",
        successMessage: "Votre message a été envoyé avec succès !",
        errorMessage: "Une erreur s'est produite. Veuillez réessayer.",
        form: {
          name: "Nom",
          email: "Courriel",
          message: "Message",
          submit: "Soumettre",
          sending: "Envoi en cours...",
        },
      },

      notFound: {
        title: "404",
        subtitle: "Page non trouvée",
        desc: "La page que vous cherchez n'existe pas ou a été déplacée.",
        backHome: "Retour à l'accueil",
      },

      events: {
        title: "Événements",
        subtitle:
          "Découvrez les événements passionnants à venir sur notre site",
        noEventsMessage: "Aucun événement prévu pour le moment.",
        viewDetails: "Voir les détails",
        upcomingTitle: "Événements à venir",
        pastTitle: "Événements passés",
        noUpcomingMessage: "Aucun événement à venir pour le moment — restez connectés !",
        pastBadge: "Passé",
        filterUpcoming: "À venir",
        filterPast: "Passés",
        notFound: "Événement introuvable",
        notFoundDesc: "Cet événement n'existe pas ou a été supprimé.",
        share: "Partager",
        copied: "Copié !",
        collaboration: " En collaboration avec ",
        partner: "Partenaires",
        sponsor: "Commanditaires",
        Footer: {
          title: "Restez connectés !",
          desc: "De nombreux événements excitants sont en préparation ! Restez connectés et suivez-nous sur nos réseaux sociaux pour ne rien manquer. Nous sommes également ouverts à vos idées et propositions de projets pour de futurs partenariats. N'hésitez pas à nous contacter — nous serions ravis de collaborer avec vous ! 😊",
          contact: "Contactez-nous",
        },
        events: [
          {
            id: 1,
            title: "ChocoChaud et boules de neige ",
            date: "Samedi 11 janvier 2025",
            location: "1855, rue Dézéry chez Répit Providence",
            description:
              "Parents, enfants et gens du quartier, venez jouer à des jeux et boire un délicieux chocolat chaud. ",
          },
          {
            id: 2,
            title: "Grands cœurs, petits professeurs",
            date: "Jeudi 10 avril 2025",
            location:
              "Pavillon Jean-Brillant & Bibliothèque des lettres et sciences humaines, Université de Montréal",
            description:
              "Un événement spécial, en collaboration avec la Fondation du Dr. Julien, mettra à l’honneur des jeunes ayant présenté un cours en droit à l’Université de Montréal. Au programme : visite exclusive de la Bibliothèque des Sciences et Lettres Humaines, activités ludiques et surprises pour célébrer leur engagement.",
          },
          {
            id: 3,
            title:
              "Pique-nique annuel de Répit Providence (30 ans de l’organisme)",
            date: "Samedi 23 août 2025",
            location: "Sarah-Maxwell Park",
            description: "Coeurs Festifs a participé comme bénévole",
          },
          {
            id: 4,
            title: "PRISMART",
            date: "Samedi 6 septembre de 14h00 à 19h00",
            location: "Parc Martin Luther King",
            description:
              "Coeurs Festifs aura un kiosque. Venez nous voir en grand nombre!",
          },
          {
            id: 5,
            title: "Levée de Fonds",
            date: "Samedi 1er novembre 2025",
            location: "",
            description:
              "💖✨ Merci à tous pour votre générosité! ✨💖\n\n" +
              "Grâce à vous, la collecte de fonds « CCSIG x Cœurs Festifs pour Sainte-Justine au Cœur du Monde » a atteint notre objectif de 1 000 $! 🎉\n\n" +
              "🎁 Plus de 25 jouets ont été achetés et seront distribués aux patients lors de la prochaine mission en Côte d’Ivoire. Le reste des fonds sera remis directement à la fondation Sainte-Justine au Cœur du Monde afin de soutenir leurs actions auprès des enfants.\n\n" +
              "🙏 Cette réussite n’aurait pas été possible sans votre soutien et votre gentillesse. Vous avez fait une vraie différence!\n\n" +
              "💖 Ensemble, nous avons créé des sourires et offert un peu de magie aux enfants qui en ont le plus besoin. Merci de tout cœur!\n\n" +
              "— L’équipe CCSIG & Cœurs Festifs",
          },

          {
            id: 6,
            title: "Fête d'Halloween",
            date: "Vendredi 31 octobre 2025",
            location: "5111 Rue Paré, Montréal, QC H4P 2B1",
            description:
              "Venez passez l’halloween avec nous tout en profitant d’activités divertissantes!",
          },
          {
            id: 7,
            title: "Foire aux métiers",
            date: "Samedi 22 novembre 2025",
            location:
              "3333 chemin de la Côte Sainte-Catherine, Montréal, QC H3T 1C8",
            description:
              "Venez découvrir plusieurs domaines d’études avec nous!",
          },
          {
            id: 8,
            title: "Fête de Noel avec Promis",
            date: "Samedi 13 décembre 2025",
            location:
              "3333 chemin de la Côte Sainte-Catherine, Montréal, QC H3T 1C8",
            description: "Venez fêter Noel à nos côtés!",
          },
          {
            id: 9,
            title: "Guignolée du Dr Julien avec le Garage à Musique",
            date: "Samedi 13 décembre 2025",
            location: "2080, avenue Bennett, Montréal, QC H1V 3S6",
            description:
              "Venez profitez d’une ambiance chaleureuse et des activités ludiques tout en soutenant une belle cause!",
          },
          {
            id: 10,
            title: "Boules de neige et Choco-Cho",
            date: "Dimanche 1er février 2026",
            location: "1855 Rue Dézéry, Montréal, QC H1W 2S1",
            description:
              "Pour une deuxième année consécutive, Cœurs Festifs a retrouvé les jeunes et les familles de Répit Providence pour une activité hivernale placée sous le signe du plaisir et du partage. Entre jeux, animations et chocolat chaud, petits et grands ont pu profiter d'un moment chaleureux pour célébrer les joies de l'hiver et créer de beaux souvenirs ensemble.",
          },
          {
            id: 11,
            title: "Foire aux sciences",
            date: "Samedi 21 février 2026",
            location: "3333 Chemin de la Côte-Sainte-Catherine, Montréal, QC H3T 1C8",
            description:
              "Les jeunes de PROMIS ont été invités à explorer le monde des sciences à travers une série de kiosques interactifs et d'expériences amusantes. Fabrication d'une main robotique, pile au citron, création d'un filtre à eau et lampe effervescente : autant d'expériences qui leur ont permis d'apprendre en manipulant, d'expérimenter et de laisser libre cours à leur curiosité scientifique.",
          },
          {
            id: 12,
            title: "Une matinée jurassique",
            date: "Mardi 3 mars 2026",
            location: "3333 Chemin de la Côte-Sainte-Catherine, Montréal, QC H3T 1C8",
            description:
              "Les dinosaures ont envahi le camp de jour de PROMIS le temps d'une matinée remplie de découvertes et de jeux thématiques ! À travers différentes activités inspirées de l'univers préhistorique, les jeunes ont pu laisser parler leur imagination, relever des défis et partir à la découverte de ces créatures fascinantes.",
          },
          {
            id: 13,
            title: "Les grands fruits – Atelier culinaire",
            date: "Jeudi 26 mars 2026",
            location: "5111 Rue Paré, Montréal, QC H4P 1P4",
            description:
              "Place à la créativité en cuisine ! Les jeunes ont participé à un atelier culinaire durant lequel ils ont préparé leur propre boisson sago, un dessert populaire dans plusieurs pays d'Asie. La préparation a été suivie d'une période de jeux et de partage, permettant à chacun de découvrir de nouvelles saveurs tout en passant un agréable moment ensemble.",
          },
          {
            id: 14,
            title: "Atelier culinaire – Fais ta propre pizza",
            date: "Mercredi 6 mai 2026",
            location: "267 Rue Toulouse, Longueuil, QC J4L 4X1",
            description:
              "Les jeunes ont enfilé leur tablier pour devenir de véritables petits chefs le temps d'un atelier pizza ! De la préparation à la garniture, chacun a pu confectionner sa propre pizza selon ses goûts. L'activité s'est poursuivie à l'extérieur avec des jeux et des moments de complicité, dans une ambiance dynamique et conviviale.",
          },
          {
            id: 15,
            title: "Grandes Retrouvailles de l'Université de Montréal – Millénium Québecor",
            date: "Samedi 9 mai 2026",
            location: "1375 Avenue Thérèse-Lavoie-Roux, Outremont, QC H2V 0B3",
            description:
              "Cœurs Festifs a pris part aux Grandes Retrouvailles de l'Université de Montréal, une occasion de célébrer les liens qui unissent la communauté universitaire. Cette participation a permis de contribuer à un événement rassembleur et de faire rayonner l'engagement communautaire au-delà des activités organisées avec nos organismes partenaires.",
          },
          {
            id: 16,
            title: "Foire aux sciences",
            date: "Samedi 16 mai 2026",
            location: "1855 Rue Saint-Pierre, Lemoyne, QC J4P",
            description:
              "La curiosité était au rendez-vous lors de cette deuxième foire aux sciences ! Les jeunes ont pu découvrir différents phénomènes scientifiques grâce à des expériences pratiques et des kiosques interactifs, notamment la fabrication d'une main robotique et la création d'un filtre à eau. Une belle occasion d'apprendre autrement, de poser des questions et de découvrir que les sciences peuvent être aussi amusantes que fascinantes.",
          },
          {
            id: 17,
            title: "Dessins et bricolage",
            date: "Jeudi 4 juin 2026",
            location: "5800 Chemin Hudson, Montréal, QC H3S 2G5",
            description:
              "Place à l'imagination et à la créativité ! Les jeunes ont participé à un atelier de dessin et de bricolage durant lequel ils ont pu confectionner leurs propres personnages et donner vie à leurs idées. Un moment artistique et ludique qui leur a permis de créer à leur rythme, de s'exprimer et de repartir avec leurs petites créations.",
          },
          {
            id: 18,
            title: "Après-midi jeux",
            date: "Mercredi 24 juin 2026",
            location: "",
            description:
              "Un après-midi consacré au jeu, au mouvement et au plaisir de se retrouver ! En compagnie des jeunes, Cœurs Festifs a pris part à une activité favorisant les échanges, la participation et les moments de complicité. Une belle occasion de profiter d'un moment de détente et de célébrer le plaisir d'être ensemble.",
          },
          {
            id: 19,
            title: "Journée Jeux et Découvertes",
            date: "Vendredi 10 juillet 2026, de 13 h à 17 h",
            location: "The Rec Room Royalmount, 5050 Chemin de la Côte-de-Liesse, Mont-Royal, QC H4P 0C9",
            description:
              "Les enfants et les familles touchés par l'anémie falciforme se sont réunis au Rec Room Royalmount pour une journée spécialement pensée pour eux. Au programme : jeux d'arcade, dîner offert par Poulet Rouge Royalmount, kiosques interactifs animés par des professionnels du CHU Sainte-Justine et prix remis aux participant·e·s. Une journée festive qui a permis aux familles de se retrouver, de s'amuser et de créer de précieux souvenirs dans un environnement accueillant.",
          },
          {
            id: 20,
            title: "Retour à l'école 2026",
            date: "Mercredi 12 août 2026",
            location: "740, rue Saint-Charles Est, Longueuil, QC J4H 1C2",
            description:
              "À l'occasion de l'événement Retour à l'école organisé par Action Nouvelle Vie, les bénévoles de Cœurs Festifs se sont mobilisés pour soutenir l'équipe sur place et contribuer au bon déroulement de cette initiative. Une participation qui s'inscrit dans notre volonté d'appuyer les organismes communautaires et de contribuer concrètement aux initiatives qui accompagnent les jeunes et leurs familles.",
          },
          {
            id: 21,
            title: "Soirée ciné Shrek",
            date: "Mercredi 19 août 2026, 18 h 15",
            location: "5800 Chemin Hudson, Montréal, QC H3S 2G5",
            description:
              "La Maison Ronald McDonald s'est transformée en petit cinéma le temps d'une soirée consacrée à Shrek ! Les jeunes et leurs familles ont pu profiter d'une projection dans une ambiance confortable et conviviale. Une occasion de rire, de se détendre et de partager un moment de divertissement en famille, loin du quotidien parfois exigeant des séjours à l'hôpital.",
          },
          {
            id: 22,
            title: "Soirée ciné Kung Fu Panda",
            date: "Mercredi 26 août 2026, 18 h 15",
            location: "5800 Chemin Hudson, Montréal, QC H3S 2G5",
            description:
              "Après le succès de notre première soirée cinéma, les jeunes et leurs familles ont été conviés à une nouvelle projection, cette fois-ci autour de Kung Fu Panda ! Dans une ambiance de cinéma maison, petits et grands ont pu profiter d'un moment de détente, de rires et de divertissement. Une soirée toute simple pour apporter un peu de légèreté au quotidien des familles.",
          },
          {
            id: 23,
            title: "Pique-nique annuel",
            date: "Samedi 12 septembre 2026",
            location: "1855 Rue Dézéry, Montréal, QC H1W 2S1",
            description:
              "Cœurs Festifs a eu le plaisir de prendre part au pique-nique annuel de Répit Providence, une occasion de retrouver les jeunes, les familles et les membres de la communauté dans une ambiance festive.",
          },
          {
            id: 24,
            title: "Fête d'Halloween",
            date: "Mardi 20 octobre 2026",
            location: "5800 Chemin Hudson, Montréal, QC H3S 2G5",
            description:
              "Les festivités d'Halloween se sont invitées à la Maison Ronald McDonald ! Cœurs Festifs a contribué à offrir aux jeunes et à leurs familles un moment rempli de fantaisie et de bonne humeur. Une occasion de mettre un peu de magie dans leur quotidien, de célébrer la saison et de profiter d'une pause festive en famille.",
          },
          {
            id: 25,
            title: "Fête d'Halloween",
            date: "Mercredi 21 octobre 2026",
            location: "3175 Chemin de la Côte-Sainte-Catherine, Montréal, QC H3T 1C5",
            description:
              "À l'occasion d'Halloween, Cœurs Festifs s'est joint aux festivités du CHU Sainte-Justine pour offrir aux jeunes un moment de célébration et de divertissement. Dans une ambiance aux couleurs de l'Halloween, cette activité avait pour objectif de faire place au jeu, à l'imagination et aux sourires, en apportant une touche de magie à leur quotidien.",
          },
          {
            id: 26,
            title: "Fête d'Halloween",
            date: "Vendredi 30 octobre 2026",
            location: "1855 Rue Saint-Pierre, Lemoyne, QC J4P",
            description:
              "Les jeunes de la Maison de la Famille Lemoyne ont célébré Halloween lors d'une activité placée sous le signe de la créativité et de la bonne humeur. Cœurs Festifs a pris part à cette journée spéciale afin de contribuer à une célébration rassembleuse, où les jeunes ont pu profiter de l'esprit festif de cette période de l'année.",
          },
          {
            id: 27,
            title: "Lancement Espace Inclusif",
            date: "Samedi 31 octobre 2026",
            location: "7101 Avenue du Parc, Montréal, QC H3N 1X9",
            description:
              "Cœurs Festifs a pris part au lancement Espace Inclusif, une initiative portée par Espace Relève. Cette rencontre a été l'occasion de souligner l'importance de créer des milieux accueillants où chaque jeune peut trouver sa place, participer et s'épanouir. Nous sommes heureux de soutenir les initiatives qui contribuent à bâtir des communautés plus inclusives et accessibles.",
          },
          {
            id: 28,
            title: "Fête d'Halloween",
            date: "Samedi 31 octobre 2026",
            location: "5111 Rue Paré, Montréal, QC H4P 1P4",
            description:
              "Pour souligner Halloween, Cœurs Festifs s'est joint au Centre communautaire Mountain Sights afin de contribuer à une célébration destinée aux jeunes du quartier. Une occasion de se retrouver, de profiter de l'ambiance festive de la saison et de partager des moments remplis de rires et de bonne humeur.",
          },
          {
            id: 29,
            title: "Les grands pâtissiers",
            date: "Jeudi 5 novembre 2026",
            location: "267 Rue Toulouse, Longueuil, QC J4L 4X1",
            description:
              "Les jeunes ont enfilé leur tablier pour une activité placée sous le signe de la pâtisserie ! Cet atelier leur a permis de mettre la main à la pâte, de découvrir le plaisir de préparer des douceurs et de laisser libre cours à leur créativité en cuisine. Une expérience gourmande qui rassemble, stimule l'autonomie et se termine toujours mieux lorsqu'on peut partager le résultat !",
          },
          {
            id: 30,
            title: "Foire aux métiers",
            date: "Samedi 7 novembre 2026",
            location: "3333 Chemin de la Côte-Sainte-Catherine, Montréal, QC H3T 1C8",
            description:
              "Et si l'on pouvait découvrir un métier auquel on n'avait encore jamais pensé ? La Foire aux métiers a permis aux jeunes de PROMIS d'explorer une diversité de professions et de parcours grâce à des rencontres et à des échanges autour du monde du travail. L'objectif : élargir leurs horizons, éveiller de nouvelles ambitions et leur faire découvrir des possibilités auxquelles ils n'ont pas toujours accès dans leur environnement immédiat.",
          },
          {
            id: 31,
            title: "Symposium AAFQ 2026",
            date: "Samedi 7 novembre 2026",
            location: "Grand Hôtel TIMES Laval – Centropolis, 1700, rue Jeanne-Mance, Laval, QC H7T 0R2",
            description:
              "Cœurs Festifs a pris part au Symposium 2026 de l'Association d'anémie falciforme du Québec, un rendez-vous réunissant la communauté touchée par la maladie ainsi que différents acteurs engagés dans son accompagnement. Cette participation s'inscrit dans notre volonté de soutenir les initiatives qui favorisent le bien-être des jeunes et des familles et de renforcer les liens avec les organismes qui les accompagnent.",
          },
          {
            id: 32,
            title: "Soirée ciné Répit",
            date: "Vendredi 4 décembre 2026",
            location: "1855 Rue Saint-Pierre, Lemoyne, QC J4P",
            description:
              "Une soirée cinéma pour ralentir, se retrouver et profiter d'un moment de détente ! Cœurs Festifs a contribué à offrir aux jeunes et à leurs familles une occasion de partager un moment convivial autour du cinéma. Une petite pause dans le quotidien pour laisser place aux rires, au divertissement et au plaisir d'être ensemble.",
          },
          {
            id: 33,
            title: "Grande fête collective – Célébrons nos enfants",
            date: "Samedi 5 décembre 2026",
            location: "1052, avenue Seigneur-Lussier, Laval, QC H7C 2H3",
            description:
              "Cœurs Festifs a participé à la grande fête collective « Célébrons nos enfants », une initiative mettant les jeunes et les familles à l'honneur. Cette célébration a été l'occasion de se rassembler autour d'un objectif commun : offrir aux enfants un espace où ils peuvent s'amuser, s'exprimer et profiter pleinement de leur enfance.",
          },
          {
            id: 34,
            title: "5 à 7",
            date: "Jeudi 10 décembre 2026",
            location: "5800 Chemin Hudson, Montréal, QC H3S 2G5",
            description:
              "Cœurs Festifs a retrouvé les familles de la Maison Ronald McDonald pour un 5 à 7 placé sous le signe de la convivialité. Ce moment de rassemblement a permis aux familles de faire une pause dans leur quotidien, de profiter d'un moment ensemble et de partager une soirée dans une atmosphère chaleureuse.",
          },
          {
            id: 35,
            title: "Fête de Noël",
            date: "Samedi 12 décembre 2026",
            location: "3333 Chemin de la Côte-Sainte-Catherine, Montréal, QC H3T 1C8",
            description:
              "La magie des Fêtes était au rendez-vous chez PROMIS ! Les bénévoles de Cœurs Festifs ont contribué aux célébrations en animant plusieurs ateliers créatifs, dont la confection de bijoux, le bricolage et le maquillage artistique. Une journée remplie de créativité et de festivités pour permettre aux jeunes de célébrer Noël et de repartir avec de beaux souvenirs.",
          },
          {
            id: 36,
            title: "Fête de Noël",
            date: "Dimanche 20 décembre 2026",
            location: "Patro Villeray, 7355 Avenue Christophe-Colomb, Montréal, QC H2R 2S5",
            description:
              "Pour célébrer la période des Fêtes, Cœurs Festifs s'est joint à l'Association d'anémie falciforme du Québec pour une fête de Noël destinée aux jeunes et à leurs familles. Cette rencontre a permis de réunir la communauté autour d'un moment festif et rassembleur, où la joie de célébrer ensemble était à l'honneur.",
          },
          {
            id: 37,
            title: "Chasse aux trésors",
            date: "Mardi 22 décembre 2026",
            location: "5111 Rue Paré, Montréal, QC H4P 1P4",
            description:
              "Les jeunes du Centre communautaire Mountain Sights ont été invités à partir à l'aventure lors d'une chasse aux trésors dans leur quartier ! Répartis en petites équipes et accompagnés d'adultes, ils ont dû suivre des indices, résoudre des énigmes et relever différents défis pour progresser dans leur parcours. Une activité qui a fait appel à leur esprit d'équipe, leur logique et leur sens de l'observation, tout en leur permettant de découvrir leur quartier autrement.",
          },
        ],
      },

      navBar: {
        home: "Accueil",
        about: "À propos",
        contact: "Contact",
        events: "Événements",
        donate: "Faire un don",
      },
    },
  },
};

// Strings for the Partiful-anchored redesign (docs/DESIGN.md). Kept in one
// block so the older keys above stay untouched.
const ui = {
  fr: {
    nav: { menu: "Ouvrir le menu", close: "Fermer le menu", home: "Accueil" },
    home: {
      kicker: "Des fêtes pour les enfants",
      heroL1: "Des moments",
      heroL2: "qui prennent",
      heroL3: "vie.",
      heroLead:
        "Des fêtes accessibles pour les enfants en situation de vulnérabilité, organisées main dans la main avec les organismes de leur quartier.",
      ctaEvents: "Voir nos fêtes",
      ctaJoin: "Devenir bénévole",
      ctaAbout: "Lire notre histoire",
      pileLabel: "Affiches de nos fêtes",
      pileNext: "Affiche suivante",
      says: "Jusqu'ici, <v>{{v}} bénévoles</v> ont organisé ou soutenu <e>{{e}} fêtes</e>, avec <o>{{o}} organismes</o> <m>partenaires et commanditaires de Montréal.</m>",
      howTitle: "Une fête, en trois temps.",
      howNote: "et beaucoup de bénévoles motivés !",
      step1Title: "On s'associe à un organisme du quartier.",
      step1Text: "Répit Providence, PROMIS, Mountain Sights… Ce sont eux qui connaissent les familles et les lieux.",
      step2Title: "On prépare tout avec nos bénévoles.",
      step2Text: "Activités, jeux, décor, accueil : {{n}} bénévoles ont déjà mis la main à la pâte.",
      step3Title: "Les enfants vivent leur journée.",
      step3Text: "Une fête accessible, où chaque enfant est accueilli, célébré et pleinement inclus.",
      yearTitle: "{{year}}, <h>mois par mois.</h>",
      yearLead: "Chaque affiche est une fête. Touchez-en une pour la revivre.",
      yearBusy: "{{count}} fêtes en 3 mois !",
      usKicker: "notre histoire",
      aboutTitle: "Deux étudiantes en médecine, une idée simple.",
      aboutText:
        "Chaque enfant mérite de sourire et d'être pleinement inclus. On organise des activités accessibles et engageantes, guidées par trois valeurs : la compassion, la communauté et l'inclusion.",
      photoAlt: "Les deux co-fondatrices de Cœurs Festifs, souriantes",
      photoCaption: "les fondatrices",
      photoNote: "c'est nous !",
      merci: "merci !",
      creditsTitle: "Avec la complicité de {{count}} organismes",
      nextKicker: "Prochaine fête",
      statVolunteers: "bénévoles engagés",
      statEvents: "événements organisés ou soutenus",
      statPartners: "organismes partenaires",
      worksWith: "Avec qui on travaille",
    },
    events: {
      lead: "Ce qui s'en vient, et tout ce qu'on a déjà célébré ensemble.",
      emptyTitle: "La prochaine fête se prépare.",
      emptyText:
        "Aucune date n'est annoncée pour l'instant. Suivez-nous sur Instagram pour l'apprendre en premier, ou écrivez-nous pour organiser un événement avec votre organisme.",
      followInstagram: "Suivre sur Instagram",
      proposePartnership: "Proposer un partenariat",
      undated: "Date à confirmer",
      undatedGroup: "Sans date",
      today: "Aujourd'hui",
      tomorrow: "Demain",
      inDays: "Dans {{count}} jours",
      statusUpcoming: "À venir",
      statusPast: "Passé",
      addToCalendar: "Ajouter au calendrier",
      directions: "Itinéraire",
      back: "Tous les événements",
      prev: "Précédent",
      next: "Suivant",
      when: "Quand",
      where: "Où",
      posterAlt: "Affiche de l'événement : {{title}}",
    },
    about: {
      lead: "Un projet communautaire né à Montréal, porté par deux co-présidentes et des dizaines de bénévoles.",
      valuesLead: "Ce qui guide chaque fête qu'on organise.",
      compassion: "Le bien-être et les besoins des enfants passent avant tout, dans chacune de nos actions.",
      community: "On croit à la force du collectif pour créer des changements durables et positifs.",
      inclusion: "Chaque enfant mérite d'être pleinement inclus, célébré et soutenu, sans exception.",
      compassionTitle: "Compassion",
      communityTitle: "Communauté",
      inclusionTitle: "Inclusion",
      joinTitle: "Envie de s'impliquer ?",
      joinText: "Bénévoles, organismes, commanditaires : écrivez-nous, on vous répond.",
    },
    footer: { follow: "Nous suivre", email: "Courriel" },
  },
  en: {
    nav: { menu: "Open menu", close: "Close menu", home: "Home" },
    home: {
      kicker: "Parties for kids",
      heroL1: "Moments",
      heroL2: "that come",
      heroL3: "alive.",
      heroLead:
        "Accessible parties for children in vulnerable situations, organized hand in hand with the community groups in their neighbourhood.",
      ctaEvents: "See our parties",
      ctaJoin: "Become a volunteer",
      ctaAbout: "Read our story",
      pileLabel: "Posters from our parties",
      pileNext: "Next poster",
      says: "So far, <v>{{v}} volunteers</v> have organized or supported <e>{{e}} parties</e>, with <o>{{o}} organizations</o> <m>partners and sponsors from Montréal.</m>",
      howTitle: "A party, in three steps.",
      howNote: "and lots of eager volunteers!",
      step1Title: "We team up with a local organization.",
      step1Text: "Répit Providence, PROMIS, Mountain Sights… They are the ones who know the families and the places.",
      step2Title: "We prepare everything with our volunteers.",
      step2Text: "Activities, games, decorations, welcome: {{n}} volunteers have already pitched in.",
      step3Title: "The kids get their day.",
      step3Text: "An accessible party where every child is welcomed, celebrated and fully included.",
      yearTitle: "{{year}}, <h>month by month.</h>",
      yearLead: "Every poster is a party. Tap one to relive it.",
      yearBusy: "{{count}} parties in 3 months!",
      usKicker: "our story",
      aboutTitle: "Two medical students, one simple idea.",
      aboutText:
        "Every child deserves to smile and to be fully included. We run accessible, engaging activities guided by three values: compassion, community and inclusion.",
      photoAlt: "The two co-founders of Coeurs Festifs, smiling",
      photoCaption: "the founders",
      photoNote: "that's us!",
      merci: "thank you!",
      creditsTitle: "With the help of {{count}} organizations",
      nextKicker: "Next party",
      statVolunteers: "dedicated volunteers",
      statEvents: "events hosted or supported",
      statPartners: "partner organizations",
      worksWith: "Who we work with",
    },
    events: {
      lead: "What's coming up, and everything we've celebrated together so far.",
      emptyTitle: "The next party is in the works.",
      emptyText:
        "No date has been announced yet. Follow us on Instagram to hear first, or write to us to host an event with your organization.",
      followInstagram: "Follow on Instagram",
      proposePartnership: "Propose a partnership",
      undated: "Date to be confirmed",
      undatedGroup: "Undated",
      today: "Today",
      tomorrow: "Tomorrow",
      inDays: "In {{count}} days",
      statusUpcoming: "Upcoming",
      statusPast: "Past",
      addToCalendar: "Add to calendar",
      directions: "Directions",
      back: "All events",
      prev: "Previous",
      next: "Next",
      when: "When",
      where: "Where",
      posterAlt: "Event poster: {{title}}",
    },
    about: {
      lead: "A community project born in Montréal, led by two co-presidents and dozens of volunteers.",
      valuesLead: "What guides every party we host.",
      compassion: "Children's well-being and needs come first, in everything we do.",
      community: "We believe in the power of the collective to create lasting, positive change.",
      inclusion: "Every child deserves to be fully included, celebrated and supported, without exception.",
      compassionTitle: "Compassion",
      communityTitle: "Community",
      inclusionTitle: "Inclusion",
      joinTitle: "Want to get involved?",
      joinText: "Volunteers, organizations, sponsors: write to us and we'll get back to you.",
    },
    footer: { follow: "Follow us", email: "Email" },
  },
};
resources.fr.translation.ui = ui.fr;
resources.en.translation.ui = ui.en;

i18n.use(initReactI18next).init({
  resources,
  lng: "fr", // Langue par défaut
  fallbackLng: "fr",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
