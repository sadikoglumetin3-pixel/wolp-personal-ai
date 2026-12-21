export type NavigationItem = {
  label: string;
  href: `#${string}`;
};

export type FeatureIcon = "workspace" | "automation" | "control";

export type Feature = {
  number: string;
  title: string;
  description: string;
  icon: FeatureIcon;
};

export type WorkflowStep = {
  title: string;
  description: string;
};

export type SecurityItem = {
  number: string;
  label: string;
};
