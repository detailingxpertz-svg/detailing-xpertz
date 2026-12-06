import projectData from "./vehicle-projects.json";

export type ProjectImage = { photo: string; title: string };
export type ProjectClip = { src: string; poster: string; title: string };

type ProjectWork = {
  service: string;
  videos: ProjectClip[];
  before?: ProjectImage[];
  preparation?: ProjectImage[];
  finished: ProjectImage[];
};

export type VehicleProject = {
  slug: string;
  title: string;
  hero: ProjectImage;
  work: ProjectWork[];
};

const projects: VehicleProject[] = projectData;

export function getVehicleProjects(service?: string) {
  return service ? projects.filter(({ work }) => work.some((job) => job.service === service)) : projects;
}
