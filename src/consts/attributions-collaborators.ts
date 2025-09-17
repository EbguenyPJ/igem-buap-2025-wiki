import { Collaborator } from "@/types/collaborator";
import MJPhoto from "@/assets/images/photos/MJ_collaborator.png";
import EAPhoto from "@/assets/images/photos/EA_collaborator.png";
import AVPhoto from "@/assets/images/photos/AV_collaborator.png";
import MCPhoto from "@/assets/images/photos/MC_collaborator.jpg";
import MRPhoto from "@/assets/images/photos/MR_collaborator.jpg";
import LHPhoto from "@/assets/images/photos/LH_collaborator.png";
import ARPhoto from "@/assets/images/photos/AR_collaborator.jpg";

export const collaborators: Collaborator[] = [
  {
    avatar: EAPhoto,
    component: "Dry Lab",
    fullName: "Emmanuel Alejandro Ayala Miranda",
    degree: "Physics Degree",
    linkedIn: "https://www.linkedin.com/in/emmanuel-ayala-5145572a0",
    institutionalEmail: "am202319591@alm.buap.mx",
    role: "Student",
    origin: "Toluca, Edo. Mexico",
    profileDescription:
      "My academic profile can be described in 3 main research areas: mathematical modeling of physical systems, atomic physics and its interaction under extreme conditions, and scientific dissemination. I also have experience in developing computational modeles and using programming tools to simulate physical processes.",
    personalQuote: "Live a life you will remember",
  },
  {
    avatar: MJPhoto,
    component: "Dry Lab",
    fullName: "María Guadalupe Juárez Hernández",
    degree: "Biotechnology Degree",
    linkedIn: "https://www.linkedin.com/in/mar-juárez-hernandez-891943345",
    institutionalEmail: "jh202436019@alm.buap.mx",
    role: "Student",
    origin: "Puebla, Pue.",
    profileDescription:
      "I've completed many courses on technology based research tools, statistical interpretation and mathematical modeling. As such, I aspire to contribute significantly to research projects that generate a positive social impact, a goal I have reinforced through my volunteering experiences.",
    personalQuote: "You only need a strong will and a clear purpose – Kureo Mado",
  },
  {
    avatar: MRPhoto,
    component: "Wet lab",
    fullName: "Mariana Ramos Ramirez",
    degree: "Biomedicine Degree",
    linkedIn:
      "https://www.linkedin.com/in/mariana-ramos-ab5465264?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    institutionalEmail: "mariana.ramosram@alumno.buap.mx",
    role: "Student",
    origin: "Puebla, puebla.",
    profileDescription:
      "I am passionate about sharing the knowledge I've gained, which is why I've participated as a workshop leader in scientific dissemination events for diverse audiences and provided academic mentorships to students. My three main areas of interest are microscopy, molecular biology and electrophysiology, as I believe that together they allow a comprehensive approach to studying living organisms.",
    personalQuote: "It does not do to dwell on dreams and forget to live",
  },
  {
    avatar: ARPhoto,
    component: "Wet lab",
    fullName: "Ariadna Aurora Rodríguez Santiago",
    degree: "Biotechnology Degree",
    linkedIn:
      "https://www.linkedin.com/in/ariadna-aurora-rodr%C3%ADguez-santiago-9126632a7?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    institutionalEmail: "ariadna.rodriguezsan@alumno.buap.mx",
    role: "Student",
    origin: "Papantla, Veracruz",
    profileDescription:
      'I have worked on two projects at the Biomolecular Detection Center: a study on the effect of hormones and neurotransmitters on the virulence of pathogenic and opportunistic bacteria, and an investigation into the antimicrobial potential of various endemic plants of Mexico. My personal research interests include reproductive health, neuroendocrinology and embrionary manipulation.',
    personalQuote: "Authenticity and essence in everything you do",
  },
  {
    avatar: AVPhoto,
    component: "Wet lab",
    fullName: "Alejandro Vargas Campos",
    degree: "Biomedicine Degree",
    linkedIn: "https://www.linkedin.com/in/alejandro-vargas-campos",
    institutionalEmail: "vc202462582@alm.buap.mx",
    role: "Student",
    origin: "Puebla, Pue.",
    profileDescription:
      "I've participated in forums about different topics, including health, quality of life, and the human genome in relation to illnesses, environmental reactions, mutations and modifications.Throughout my life journey, I've believed that the purpose of science is not just to be replicated, but also to be questioned, tested and refuted, I sustain this conviction with my responsability as a future professional.",
    personalQuote: "Everything is temporary",
  },
  {
    avatar: LHPhoto,
    component: "Human Practices",
    fullName: "Leslie Monserrat Hernández Hernández",
    degree: "Medicine Degree",
    linkedIn: "https://www.linkedin.com/in/leslie-hernández-hernández-47340b362",
    institutionalEmail: "leslie.hernandezher@alumno.buap.mx",
    role: "Student",
    origin: "Zacatlán, Puebla.",
    profileDescription:
      "I'm currently a member of the project committee of the first executive board of the American College of Obstetricians and Gynecologists (ACOG) student chapter at my university. I firmly believe in the power of scientific dissemination as an act of love and responsibility, and that knowledge looses its purpose if it's not shared. I am certain that healing goes beyond curing a patient; it involves accompanying them, educating them, and approaching their care with empathy.",
    personalQuote:
      "I choose medicine that listens, science that embraces, and knowledge that is shared",
  },
  {
    avatar: MCPhoto,
    component: "Human Practices",
    fullName: "Mónica Alexa Cuautle Martínez",
    degree: "Biotechnology Degree",
    linkedIn: "https://www.linkedin.com/in/mónica-cuautle-12b46a28b-mtz",
    institutionalEmail: "monica.cuautlem@alumno.buap.mx",
    role: "Student",
    origin: "San Pedro Cholula, Puebla",
    profileDescription:
      "I have experience leading community focused projects, from environmental education to supporting small businesses as part of the Employers' Confederation of the Mexican Republic (CORPAMEX) student chapter. My current project aims to boost the production of mezcal agave through the characterization of native microorganisms, and studying sunflowers to retain heavy metals. I firmly believe that science can be leveraged to find practical solutions to societal challenges.",
    personalQuote: "Just flow — you’ll be surprised where you end up and who you meet",
  },
];
