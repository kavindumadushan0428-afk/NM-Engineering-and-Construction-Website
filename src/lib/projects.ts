export const projectStatuses = ["Completed", "Ongoing"] as const;
export type ProjectStatus = (typeof projectStatuses)[number];

export type Project = {
  id: string;
  title: string;
  status: ProjectStatus;
  sample?: boolean;
  location?: string;
  image: string;
  alt: string;
  description: string;
  service: string;
};

// Add approved work newest first. Use a service slug from data.ts.
// Changing the status moves a project between the two lists on both pages.
export const projects: Project[] = [
  ...designStudies.map((study, index): Project => ({
    ...study,
    id: "sample-" + study.id,
    status: index < 3 ? "Completed" : "Ongoing",
    sample: true,
  })),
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
import { designStudies } from "./data";
