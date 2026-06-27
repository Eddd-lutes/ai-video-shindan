export type ToolId = "veo" | "kling" | "runway" | "sora" | "pika" | "haiper" | "luma";

export type BenefitStatus = "available" | "coming" | "archive";

export type PromptCategory =
  | "short-video"
  | "youtube"
  | "ads"
  | "product"
  | "cinematic"
  | "character"
  | "education"
  | "workflow";

export type NewsCategory = "news" | "tool" | "pricing" | "update" | "workflow";

export type UpdateKind = "feature" | "fix" | "content" | "roadmap";

export type AiTool = {
  id: ToolId;
  name: string;
  tagline: string;
  bestFor: string[];
  strengths: string[];
  watchouts: string[];
  suggestedPlan: string;
  monthlyCostHint: string;
  color: string;
};

export type Benefit = {
  id: string;
  title: string;
  description: string;
  status: BenefitStatus;
  category: string;
  valueLabel: string;
  publishedAt: string;
  ctaLabel?: string;
  href?: string;
};

export type NewsItem = {
  id: string;
  title: string;
  summary: string;
  category: NewsCategory;
  date: string;
  impact: "high" | "medium" | "low";
  recommendedAction: string;
  relatedTools: ToolId[];
};

export type ProductUpdate = {
  id: string;
  version: string;
  title: string;
  date: string;
  kind: UpdateKind;
  details: string[];
};

export type PromptItem = {
  id: string;
  title: string;
  category: PromptCategory;
  useCase: string;
  tags: string[];
  japaneseQuery: string;
  englishPrompt: string;
  negativePrompt?: string;
  recommendedTools: ToolId[];
  difficulty: "beginner" | "standard" | "advanced";
  estimatedLength: "5-8s" | "8-12s" | "12-20s" | "20s+";
};

export type DiagnosisQuestion =
  | {
      id: "budget";
      label: string;
      type: "single";
      options: Array<{ label: string; value: string; budgetCap: number }>;
    }
  | {
      id: "volume";
      label: string;
      type: "single";
      options: Array<{ label: string; value: string; multiplier: number }>;
    }
  | {
      id: "platforms" | "purpose" | "priority";
      label: string;
      type: "multi";
      options: Array<{ label: string; value: string; weight: Record<ToolId, number> }>;
    };

export type DiagnosisFlow = {
  questions: DiagnosisQuestion[];
};

export type DiagnosisResult = {
  primary: ToolId;
  secondary: ToolId[];
  score: number;
  reasons: string[];
  recommendedPlan: string;
  workflow: string[];
};
