import { designStudies } from "./data";
export const projectStatuses = ["Completed", "Ongoing"] as const;
export type ProjectStatus = (typeof projectStatuses)[number];

export type Project = {
  id: string;
  title: string;
  status: ProjectStatus;
  sample?: boolean;
  area?: string;
  storeys?: string;
  year?: number;
  scope?: string[];
  before?: string;
  after?: string;
  milestones?: { date: string; title: string; image: string }[];

  location?: string;
  image: string;
  alt: string;
  description: string;
  service: string;
};

const examples: Project[] = [
  ...designStudies.map((study, index): Project => ({
    ...study,
    id: "sample-" + study.id,
    status: index < 3 ? "Completed" : "Ongoing",
    sample: true,
  })),
];
// Approved work replaces sample cards on both pages. Keep IDs stable for shared URLs.
export const approvedProjects: Project[] = [
  // {
  //   id: "unique-project-slug",
  //   title: "Approved project name",
  //   status: "Ongoing", // or "Completed"
  //   location: "Town", // optional
  //   image: "/Image/Projects/your-photo.webp",
  //   alt: "Describe what the photograph shows",
  //   description: "Describe the scope and current progress.",
  //   service: "architectural-design",
  // },
];

export const projects = approvedProjects.length ? approvedProjects : examples;
