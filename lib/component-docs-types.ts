// Shared types for generated component documentation.
export interface ApiProp {
  name: string;
  required: boolean;
  type: string;
  description: string;
  default?: string;
}

export interface ApiInterface {
  name: string;
  extends: string;
  props: ApiProp[];
}

export interface UsageExample {
  caption: string;
  code: string;
}

export interface ComponentDocs {
  category: string;
  intro: string;
  whenToUse: string[];
  examples: UsageExample[];
  api: ApiInterface[];
  keyboard: [string, string][];
  accessibility: string[];
}
