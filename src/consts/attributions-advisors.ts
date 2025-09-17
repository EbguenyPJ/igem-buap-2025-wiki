import { Advisor } from "@/types/advisor";
import BTPhoto from "@/assets/images/photos/BT_advisor.jpeg";
import JVPhoto from "@/assets/images/photos/JV_advisor.jpeg";
import JZPhoto from "@/assets/images/photos/JZ_avisor.jpeg";
import KAPhoto from "@/assets/images/photos/KA_advisor.jpeg";
import JMPhoto from "@/assets/images/photos/JM_advisor.jpeg";
import BVPhoto from "@/assets/images/photos/BV_advisor.jpeg";
import EVPhoto from "@/assets/images/photos/EV_advisor.jpg";
import EFPhoto from "@/assets/images/photos/EF_advisor.jpg";

export const advisors: Advisor[] = [
  {
    name: "Beatriz Tlatelpa Romero",
    email: "beatlarom@gmail.com",
    semblance:
      "Beatriz Tlatelpa Romero is a Master of Medical Science (MMS) with a focus on Research and is a current doctoral candidate at the Faculty of Medicine, National Autonomous University of Mexico (UNAM). For the past two years, she has collaborated with Dr. Luis Guillermo Vázquez de Lara on projects related to the therapeutic effect of pulmonary surfactant on in vitro and in vivo models. Her current research focuses on the development of a pharmaceutical with antifibrosant activity, which has potential clinical applications for conditions such as idiopathic pulmonary fibrosis. She is a member of the Central Investigation Laboratory, which is equipped with advanced technology for biomolecular and cellular studies. Skills: Biomedical research on in vitro and in vivo models, Development of antifibrosant pharmaceuticals, Fluorescence inverted microscopy, Gene expression quantification via RT-PCR (Rotor-Gene Q, Qiagen), Cellular characterization and detection of biomarkers via cytometry, Large scale sample processing with a high-volume centrifuge and ultra refrigeration.",
    avatar: BTPhoto,
  },
  {
    name: "José Luis Martínez Vaquero",
    email: "hellsingvic@hotmail.com",
    semblance:
      "José Luis Martínez Vaquero holds a Master in Biotechnology from the Popular Autonomous University of the State of Puebla (UPAEP). He is currently a member of the Central Investigation Laboratory, where he collaborates on projects with M. Beatriz Tlatelpa Romero. His work is focused on the development and analysis of technologies applied to biomedical research. Skills, Biotechnology applied to biomedical research, Interdisciplinary collaboration on laboratory projects, Providing technical and experimental support in molecular and cellular studies",
    avatar: JVPhoto,
  },
] as const;

export const extraAdvisors: Advisor[] = [
{
  name: "Karen Gómez Archundia",
  email: "ga224470434@alm.buap.mx",
  semblance: "Karen is pursuing a master’s in electronic engineering at BUAP, specializing in neuroscience. She has taught STEAM robotics and electronics, leading students to win LEGO awards. As IEEE BUAP vice-president, she promotes technology education, inspiring students and aiming to become a researcher.",
  avatar: KAPhoto,
},
{
  name: "Juan Manuel Hernandez",
  email: "juanmanuel.herrera.h@gmail.com",
  semblance: "Juan is a mechatronics engineer who graduated from the Autonomous University of Puebla (BUAP) with over 4 years of experience developing solutions for web and industrial applications combining his engineering background with his skills in app development. He is currently a Frontend Developer for a nursing app based in the USA, where he creates intuitive interfaces using React, React Native, and Flutter. His goal is to provide high-end solutions that enhance the user experience and contribute to the growth of the projects he is involved with.",
  avatar: JMPhoto,
},
{
  name: "Jesús Eduardo Zuñiga León",
  email: "Jezuniga@correo.xoc.uam.mx",
  semblance: "Jesús holds a Master’s and Ph.D. in Biotechnology from UAM and is an Associate Research Professor. His expertise includes bioinformatics, microbiology, biochemistry, and genetic engineering. He leads research on developing bioinformatic algorithms and recombinant protein production. He has published internationally, developed bioinformatic software, advises graduate and undergraduate students, teaches bioinformatics courses, and is a member of the National System of Researchers (SNII).",
  avatar: JZPhoto,
},
{
  name: "Enrique Isaí Figueroa Rodríguez",
  email: "enrique.figueroa@alumno.buap.mx",
  semblance: "Enrique is a theoretical physicist currently pursuing his degree at the Autonomous University of Puebla (BUAP) and researcher by passion, he specializes in education through his participation in the Winter School in Educational Mathematics (EIME). He is also experienced in scientific dissemination as a member of the Optic Student Chapter and through presenting research at local and national conferences. His contribution to this project is to develop a solid model that would enable a deeper understanding of the subject and guide the team’s work.",
  avatar: EFPhoto,
},
{
  name: "Bruno Alexis Victoria Velázquez",
  email: "brunovv158@gmail.com",
  semblance: "Bruno is a chemistry student at the Autonomous University of Puebla (BUAP), his work is focused on structural bioinformatics, using C++ and Python to automate protein analysis. His experience ranges from material synthesis, electrochemical studies, and astrophysics to machine learning. He believes the convergence of chemistry, programming and web design can accelerate research and scientific dissemination",
  avatar: BVPhoto,
},
{
  name: "Elizabeth Valencia Álvarez",
  email: "ely.valencia03@gmail.com",
  semblance: "Elizabeth holds a degree in Biotechnology Engineering with a specialization in Functional Genomics and Synthetic Biology. She graduated from Tecnológico de Monterrey in 2024 and is currently pursuing a master's degree in Molecular Biomedicine at the Universidad Autónoma de Madrid. After participating in iGEM in 2022, she was a team leader for the 2023 edition, where her team earned a gold medal and a nomination for the Inclusivity Award. Her professional experience includes working as a research assistant on a protein engineering project, as well as completing virtual internships in bioengineering and bioinformatics. Her main interests focus on developing innovative tools for the diagnosis and treatment of rare genetic diseases, particularly Inborn Errors of Metabolism (IEM).",
  avatar: EVPhoto,
},
] as const; 