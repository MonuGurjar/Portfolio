export interface ProjectItem {
  id: string;
  name: string;
  tabLabel: string;
  title: string;
  tagline: string;
  category: string;
  status: "ACTIVE" | "EXPERIMENTAL" | "COMPLETED";
  statusColor?: string;
  tags: string[];
  githubUrl: string;
  demoUrl?: string;
  caseStudyId: string;
}

export interface Project {
  id: string;
  name: string;
  title: string;
  tagline: string;
  category: string;
  status: "ACTIVE" | "EXPERIMENTAL" | "COMPLETED";
  statusColor?: string;
  tags: string[];
  githubUrl: string;
  demoUrl?: string;
  caseStudyId: string;
  items?: ProjectItem[];
}

export interface CaseStudy {
  id: string;
  title: string;
  overview: string;
  problem: string;
  architecture: string;
  dataset: string;
  model: string;
  accuracy: string;
  features: string[];
  challenges: string;
  github: string;
  demo?: string;
}

export interface ProductionEndpoint {
  name: string;
  domain: string;
  service: string;
  url: string;
  description: string;
  stack: string[];
  status: "ONLINE" | "SHIPPED" | "DEPLOYED";
  statusColor: string;
}

export interface WorkstationSpec {
  label: string;
  value: string;
  detail: string;
  color?: string;
}

export interface AIModelStatus {
  name: string;
  specs: string;
  status: "ACTIVE" | "RUNNING" | "READY" | "LOADED" | "IDLE" | "OFFLINE";
  statusColor: string;
}

export interface SystemMetrics {
  fps: number;
  memory: string;
  battery: string;
  time: string;
  timezone: string;
  os: string;
  gpu: string;
}
