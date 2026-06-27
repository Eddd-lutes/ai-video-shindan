import { aiTools, diagnosisFlow, getTool } from "@/lib/content";
import type { DiagnosisResult, ToolId } from "@/types/content";

export type DiagnosisAnswers = {
  budget: string;
  volume: string;
  platforms: string[];
  purpose: string[];
  priority: string[];
};

const defaultScores = aiTools.reduce(
  (acc, tool) => {
    acc[tool.id] = 0;
    return acc;
  },
  {} as Record<ToolId, number>
);

function selectedWeight(questionId: keyof DiagnosisAnswers, selected: string[]) {
  const question = diagnosisFlow.questions.find((item) => item.id === questionId);
  if (!question || question.type !== "multi") {
    return {};
  }

  return question.options
    .filter((option) => selected.includes(option.value))
    .reduce(
      (acc, option) => {
        Object.entries(option.weight).forEach(([toolId, score]) => {
          const key = toolId as ToolId;
          acc[key] = (acc[key] ?? 0) + score;
        });
        return acc;
      },
      {} as Record<ToolId, number>
    );
}

function getBudgetCap(value: string) {
  const question = diagnosisFlow.questions.find((item) => item.id === "budget");
  if (!question || question.type !== "single") {
    return 8000;
  }

  return question.options.find((option) => option.value === value)?.budgetCap ?? 8000;
}

function getVolumeMultiplier(value: string) {
  const question = diagnosisFlow.questions.find((item) => item.id === "volume");
  if (!question || question.type !== "single") {
    return 1;
  }

  return question.options.find((option) => option.value === value)?.multiplier ?? 1;
}

function budgetAdjustment(budgetCap: number, volumeMultiplier: number) {
  const pressure = budgetCap / volumeMultiplier;

  if (pressure <= 2500) {
    return {
      kling: 4,
      pika: 4,
      haiper: 3,
      luma: 1,
      runway: -2,
      veo: -3,
      sora: -2
    };
  }

  if (pressure <= 7000) {
    return {
      kling: 3,
      pika: 2,
      haiper: 2,
      luma: 2,
      runway: 1,
      veo: 0,
      sora: 0
    };
  }

  if (pressure <= 15000) {
    return {
      runway: 3,
      veo: 3,
      luma: 2,
      sora: 2,
      kling: 2,
      pika: 0,
      haiper: -1
    };
  }

  return {
    veo: 5,
    runway: 4,
    sora: 4,
    luma: 3,
    kling: 1,
    pika: -1,
    haiper: -2
  };
}

function addScores(base: Record<ToolId, number>, scoreMap: Partial<Record<ToolId, number>>) {
  Object.entries(scoreMap).forEach(([toolId, score]) => {
    const key = toolId as ToolId;
    base[key] = (base[key] ?? 0) + (score ?? 0);
  });
}

function buildReasons(primary: ToolId, answers: DiagnosisAnswers) {
  const tool = getTool(primary);
  const reasons = [
    `${tool.name}は「${tool.bestFor.slice(0, 2).join(" / ")}」に強く、今回の条件と相性が良いです。`,
    `月予算と制作本数のバランスを見ると、いきなり複数ツールへ課金するより${tool.name}を軸に検証する方が安全です。`
  ];

  if (answers.purpose.includes("client")) {
    reasons.push("案件利用が含まれるため、成果物の説明しやすさと修正しやすさを重視しています。");
  }

  if (answers.priority.includes("cost")) {
    reasons.push("コスト優先のため、最初の1カ月は検証範囲を狭めて当たりパターンだけを残す設計です。");
  }

  if (answers.platforms.includes("youtube")) {
    reasons.push("YouTube用素材は尺が伸びやすいので、短いカットに分けて生成する前提で選んでいます。");
  }

  return reasons;
}

function buildWorkflow(primary: ToolId, answers: DiagnosisAnswers) {
  const base = [
    "目的を1行で固定する。例: TikTokで保存される商品比較動画を3本作る",
    "8秒単位のカット表を作り、各カットの被写体・動き・カメラを分ける",
    `${getTool(primary).name}で最初の3カットだけ生成し、当たりの表現を確認する`,
    "伸びた表現だけを横展開し、編集ツールで字幕・音・CTAを追加する"
  ];

  if (answers.purpose.includes("client")) {
    base.splice(1, 0, "クライアントに禁止表現・納品尺・修正回数を先に確認する");
  }

  if (answers.priority.includes("cost")) {
    base.push("契約更新日の3日前に、今月使った生成本数と成果を見て継続判断する");
  }

  return base;
}

export function diagnose(answers: DiagnosisAnswers): DiagnosisResult {
  const scores = { ...defaultScores };

  addScores(scores, selectedWeight("platforms", answers.platforms));
  addScores(scores, selectedWeight("purpose", answers.purpose));
  addScores(scores, selectedWeight("priority", answers.priority));
  addScores(scores, budgetAdjustment(getBudgetCap(answers.budget), getVolumeMultiplier(answers.volume)));

  const ranked = Object.entries(scores)
    .map(([toolId, score]) => ({ toolId: toolId as ToolId, score }))
    .sort((a, b) => b.score - a.score);

  const primary = ranked[0].toolId;
  const secondary = ranked.slice(1, 4).map((item) => item.toolId);
  const tool = getTool(primary);

  return {
    primary,
    secondary,
    score: Math.max(72, Math.min(98, Math.round(72 + ranked[0].score * 1.6))),
    reasons: buildReasons(primary, answers),
    recommendedPlan: tool.suggestedPlan,
    workflow: buildWorkflow(primary, answers)
  };
}
