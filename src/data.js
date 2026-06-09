/**
 * Portfolio data — extracted from index.html for testability.
 */

const AC = {
  "AC11.01":{ s:3, l:"Implémenter des conceptions simples", c:1 },
  "AC11.02":{ s:3, l:"Élaborer des conceptions simples", c:1 },
  "AC11.03":{ s:3, l:"Faire des essais et évaluer leurs résultats en regard des spécifications", c:1 },
  "AC11.04":{ s:2, l:"Développer des interfaces utilisateurs", c:1 },
  "AC12.01":{ s:3, l:"Analyser un problème avec méthode (décomposition algorithmique, structures de données)", c:2 },
  "AC12.02":{ s:3, l:"Comparer des algorithmes pour des problèmes classiques (tris, recherche...)", c:2 },
  "AC12.03":{ s:2, l:"Formaliser et mettre en œuvre des outils mathématiques pour l'informatique", c:2 },
  "AC13.01":{ s:4, l:"Identifier les composants (matériels et logiciels) d'un système numérique", c:3 },
  "AC13.02":{ s:4, l:"Utiliser les fonctionnalités de base d'un système multitâches / multiutilisateurs", c:3 },
  "AC13.03":{ s:4, l:"Installer et configurer un système d'exploitation et des outils de développement", c:3 },
  "AC13.04":{ s:3, l:"Maîtriser les services réseaux de base (DHCP, DNS, Routage, Passerelle)", c:3 },
  "AC13.05":{ s:3, l:"Assurer l'interopérabilité des services au sein d'une architecture hétérogène", c:3 },
  "AC14.01":{ s:3, l:"Mettre à jour et interroger une base de données relationnelle", c:4 },
  "AC14.02":{ s:3, l:"Optimiser les modèles de données de l'entreprise", c:4 },
  "AC14.03":{ s:3, l:"Concevoir une base de données relationnelle à partir d'un cahier des charges", c:4 },
  "AC14.04":{ s:3, l:"Transposer un modèle conceptuel en modèle logique et physique", c:4 },
  "AC15.01":{ s:3, l:"Appréhender les besoins du client et de l'utilisateur", c:5 },
  "AC15.02":{ s:2, l:"Établir un diagnostic stratégique (analyse SWOT, objectifs SMART...)", c:5 },
  "AC15.03":{ s:3, l:"Identifier les acteurs et les différentes phases d'un cycle de développement", c:5 },
  "AC15.04":{ s:3, l:"Identifier les solutions techniques appropriées au contexte", c:5 },
  "AC15.05":{ s:3, l:"Planifier les étapes du développement d'une application (Gantt, Agile)", c:5 },
  "AC15.06":{ s:3, l:"Modéliser les données et les processus (MCD/MOO)", c:5 },
  "AC16.01":{ s:3, l:"Appréhender l'écosystème numérique", c:6 },
  "AC16.02":{ s:3, l:"Maîtriser les bases de la communication professionnelle", c:6 },
  "AC16.03":{ s:4, l:"Rechercher des informations techniques et organisationnelles", c:6 },
  "AC16.04":{ s:3, l:"Acquérir les compétences interpersonnelles pour travailler en équipe", c:6 },
  "AC16.05":{ s:2, l:"Produire une communication de qualité (graphisme, mise en page)", c:6 },
  "AC23.01":{ s:3, l:"Sécuriser le système d'information (vulnérabilités, politiques de sécurité)", c:3 },
  "AC23.02":{ s:4, l:"Configurer les services réseaux avancés (virtualisation, domaines AD, DHCP avancé)", c:3 },
  "AC23.03":{ s:3, l:"Surveiller et analyser l'activité du système et du réseau", c:3 },
  "AC25.01":{ s:4, l:"Installer et configurer un poste de travail (Master Windows 11 optimisé)", c:5 },
  "AC25.02":{ s:4, l:"Installer et configurer un serveur et ses services (FOG, Ubuntu)", c:5 },
  "AC25.04":{ s:3, l:"Tester la sécurité d'une application ou d'un service (audit des failles)", c:5 },
  "AC25.05":{ s:3, l:"Sécuriser un service communicant (démonstration par l'attaque)", c:5 },
  "AC26.01":{ s:3, l:"Configurer un service réseau sécurisé", c:6 },
  "AC26.02":{ s:3, l:"Administrer un système de manière sécurisée (Kali Linux, outils spécialisés)", c:6 },
  "AC26.03":{ s:3, l:"Travailler en mode collaboratif au sein d'une équipe réseau (spécifique DACS)", c:6 },
  "AC26.04":{ s:4, l:"Automatiser des tâches d'administration (scripts PowerShell, déploiement PXE)", c:6 },
  "AC35.01":{ s:2, l:"Mesurer les impacts économiques et technologiques d'un projet", c:5 },
};

const LVL_LABEL = { 1:'Découverte', 2:'Notions', 3:'Intermédiaire', 4:'Maîtrise', 5:'Expert' };

const P = {
  s1:[
    { icon:"fa-solid fa-database", title:"SAÉ BD — Modélisation",
      desc:"Conception complète d'une base de données relationnelle.",
      tech:["PowerAMC","SQL","Merise"],
      acs:["AC14.01","AC14.02","AC14.03","AC14.04","AC15.01","AC15.06"], rendu:"Rapport_Modelisation.pdf" },
    { icon:"fa-solid fa-desktop", title:"SAÉ Intro Système",
      desc:"Configuration sécurisée de postes Windows et Linux.",
      tech:["Linux","Windows","Bash"],
      acs:["AC13.01","AC13.02","AC13.03","AC15.01","AC15.04","AC16.03"], rendu:"Projet_Intro_SYS.pdf" },
  ],
  s2:[
    { icon:"fa-brands fa-java", title:"SAÉ Java — Fête des Lumières",
      desc:"Logiciel d'optimisation de parcours touristiques.",
      tech:["Java","Swing","Agile/Scrum","Gantt"],
      acs:["AC11.01","AC11.02","AC11.03","AC12.01","AC12.02","AC12.03","AC15.01","AC15.02","AC15.03","AC15.04","AC15.05"], rendu:"Rendu_Gestion_Java.pdf" },
  ],
  s3:[
    { icon:"fa-solid fa-shield-halved", title:"SAÉ Cybersécurité — IP Spoofing",
      desc:"Démonstration d'attaque réseau de type IP Spoofing.",
      tech:["Kali Linux","Scapy","Wireshark"],
      acs:["AC25.04","AC25.05","AC26.01","AC26.02"], rendu:"RenduIpSPoof.pdf" },
  ],
};

const EXP = [
  { icon:"fa-solid fa-server", title:"Stage — Déploiement Centralisé FOG (UCBL — GEP)",
    company:"Université Claude Bernard Lyon 1",
    desc:"Remise en service de 26 laptops via FOG Project.",
    tech:["FOG Project","Ubuntu","PXE / DHCP","Sysprep"],
    acs:["AC23.02","AC23.03","AC25.01","AC25.02","AC26.04"], rendu:"RapportStageGEP.pdf",
    stage:true, duration:"2 mois — 01/2026 → 04/2026" },
  { icon:"fa-solid fa-eye", title:"Stage d'observation — LEC Lyon",
    company:"LEC Lyon — 2021 (2 semaines)",
    desc:"Découverte du monde professionnel IT.",
    tech:["Matériel informatique","Gestion des stocks"],
    acs:["AC13.01","AC16.03"], rendu:"error.html",
    stage:true, duration:"2 semaines — 2021" },
];

const compDefs = [
  { id:1, name:"Réaliser",    col:"var(--c1)", level:"Niveaux 1→3",
    desc:"Concevoir, coder, tester et intégrer des solutions informatiques",
    acs:["AC11.01","AC11.02","AC11.03","AC11.04"] },
  { id:2, name:"Optimiser",   col:"var(--c2)", level:"Niveaux 1→2",
    desc:"Proposer des applications optimisées en fonction de critères spécifiques",
    acs:["AC12.01","AC12.02","AC12.03"] },
  { id:3, name:"Administrer", col:"var(--c3)", level:"Niveaux 1→3",
    desc:"Installer, configurer et maintenir des infrastructures et services",
    acs:["AC13.01","AC13.02","AC13.03","AC13.04","AC13.05","AC23.01","AC23.02","AC23.03"] },
  { id:4, name:"Gérer",       col:"var(--c4)", level:"Niveaux 1→2",
    desc:"Concevoir, gérer et exploiter les données de l'entreprise",
    acs:["AC14.01","AC14.02","AC14.03","AC14.04"] },
  { id:5, name:"Conduire",    col:"var(--c5)", level:"Niveaux 1→2",
    desc:"Satisfaire les besoins des utilisateurs et piloter des projets",
    acs:["AC15.01","AC15.02","AC15.03","AC15.04","AC15.05","AC15.06","AC25.01","AC25.02","AC25.04","AC25.05","AC35.01"] },
  { id:6, name:"Collaborer",  col:"var(--c6)", level:"Niveaux 1→3",
    desc:"Acquérir et exploiter les aptitudes pour travailler en équipe informatique",
    acs:["AC16.01","AC16.02","AC16.03","AC16.04","AC16.05","AC26.01","AC26.02","AC26.03","AC26.04"] },
];

module.exports = { AC, LVL_LABEL, P, EXP, compDefs };
