import {
  Contribution,
  Description,
  Education,
  Engineering,
  Experiments,
  Home,
  HumanPractices,
  Model,
  Notebook,
  Results,
  Sponsors,
} from "@/contents";
import { Advisors } from "./contents/advisors";
import { Collaborators } from "./contents/collaborators";

interface Base {
  name: string | undefined;
}

class Page implements Base {
  name: string | undefined;
  title: string | undefined;
  path: string | undefined;
  component: React.FC | undefined;
  lead: string | undefined;
}

class Folder implements Base {
  name: string | undefined;
  folder: Page[] | undefined;
}

export const pages: (Page | Folder)[] = [
  {
    name: "Home",
    title: "Home",
    path: "/",
    component: Home,
    lead: "Your iGEM Journey Begins Here! We wish you a successful and rewarding season!",
  },
  {
    name: "Attributions",
    folder: [
      {
        name: "Advisors",
        title: "Meet Our Team",
        path: "/advisors",
        component: Advisors,
        lead: "This page is dedicated to introducing the individuals who made our iGEM project possible. Here, you'll find information about our team members, instructors, and advisors.",
      },
      {
        name: "Collaborators",
        title: "Collaborators",
        path: "/collaborators",
        component: Collaborators,
        lead: "Accurate attribution is essential in the iGEM Competition. It ensures that the judges can properly assess your team's contributions and recognize the support provided by external collaborators. This page is dedicated to fulfilling the Attributions requirement for judging.",
      },
      {
        name: "Sponsors",
        title: "Sponsors",
        path: "/sponsors",
        component: Sponsors,
        lead: "Accurate attribution is essential in the iGEM Competition. It ensures that the judges can properly assess your team's contributions and recognize the support provided by external collaborators. This page is dedicated to fulfilling the Attributions requirement for judging.",
      },
    ],
  },
  {
    name: "Team",
    folder: [
      {
        name: "Human Practices",
        title: "Human Practices",
        path: "/human-practices",
        component: HumanPractices,
        lead: "Describe how and why you chose your iGEM project.",
      },
      {
        name: "Project",
        title: "Project Description",
        path: "/project",
        component: Engineering,
        lead: "Demonstrate engineering success in a technical aspect of your project by going through at least one iteration of the engineering design cycle.",
      },
      {
        name: "Dry Lab",
        title: "Dry Lab",
        path: "/dry-lab",
        component: Results,
        lead: "Present the results of your project, along with a detailed analysis and discussion of their significance. Also outline future plans and reflections on the impact of your project.",
      },
      {
        name: "Wet Lab",
        title: "Wet Lab",
        path: "/wet-lab",
        component: Contribution,
        lead: "Make a useful contribution for future iGEM teams and document it on this page.",
      },
    ],
  },
  {
    name: "Wet Lab",
    folder: [
      {
        name: "Protocol",
        title: "Protocol",
        path: "/experiments",
        component: Experiments,
        lead: "Describe the research, experiments, and protocols you used in your project. It is designed to provide sufficient information for other teams to replicate our work.",
      },
      {
        name: "Notebook",
        title: "Notebook",
        path: "/notebook",
        component: Notebook,
        lead: "Describe the research, experiments, and protocols you used in your project. It is designed to provide sufficient information for other teams to replicate our work.",
      },
      {
        name: "Parts",
        title: "Parts",
        path: "/parts",
        component: Notebook,
        lead: "This serves as a chronological record of your team's progress throughout the season. It documents your daily activities, experiments, discussions, and decisions.",
      },
      {
        name: "Engineering",
        title: "Engineering",
        path: "/engineering",
        component: Engineering,
        lead: "Synthetic Biology needs great engineering approaches for characterizing parts, and efficient new methods for characterizing many parts at once. Describe your engineering approaches on this page.",
      },
    ],
  },
  {
    name: "Dry Lab",
    folder: [
      {
        name: "Model",
        title: "Model",
        path: "/model",
        component: Model,
        lead: "Explain your model's assumptions, data, parameters, and results in a way that anyone could understand.",
      },
      {
        name: "Vector",
        title: "Vector",
        path: "/vector",
        component: Description,
        lead: "Explain your vector's features, applications, and significance in a way that anyone could understand.",
      },
    ],
  },
  {
    name: "Human Practices",
    folder: [
      {
        name: "Us",
        title: "Us",
        path: "/us",
        component: HumanPractices,
        lead: "The Us prize recognizes exceptional effort to build a business case and commercialize an iGEM project.",
      },
      {
        name: "Education",
        title: "Education",
        path: "/education",
        component: Education,
        lead: "We ask every team to think deeply and creatively about whether their project is responsible and good for the world. Consider how the world affects your work and how your work affects the world.",
      },
      {
        name: "History",
        title: "History",
        path: "/history",
        component: Education,
        lead: "Innovative educational tools and outreach activities have the ability to establish a two-way dialogue with new communities by discussing public values and the science behind synthetic biology.",
      },
    ],
  },
];
