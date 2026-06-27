"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardList,
  Gauge,
  MessageCircle,
  RotateCcw,
  Sparkles
} from "lucide-react";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Panel, SectionHeader } from "@/components/ui/panel";
import { siteConfig } from "@/lib/config";
import { aiTools, diagnosisFlow, getTool } from "@/lib/content";
import { diagnose, type DiagnosisAnswers } from "@/lib/diagnosis";
import { cn } from "@/lib/utils";

const initialAnswers: DiagnosisAnswers = {
  budget: "",
  volume: "",
  platforms: [],
  purpose: [],
  priority: []
};

const labels = {
  budget: "月予算",
  volume: "制作本数",
  platforms: "投稿先",
  purpose: "目的",
  priority: "優先"
};

function toggleValue(values: string[], value: string) {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}

export function DiagnosisStudio() {
  const questions = diagnosisFlow.questions;
  const total = questions.length;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<DiagnosisAnswers>(initialAnswers);

  const result = useMemo(() => diagnose(answers), [answers]);

  function setSingle(id: "budget" | "volume", value: string) {
    setAnswers((current) => ({ ...current, [id]: value }));
  }

  function setMulti(id: "platforms" | "purpose" | "priority", value: string) {
    setAnswers((current) => ({ ...current, [id]: toggleValue(current[id], value) }));
  }

  function restart() {
    setAnswers(initialAnswers);
    setStep(0);
  }

  const isResult = step >= total;

  if (isResult) {
    const primaryTool = getTool(result.primary);
    const secondaryTools = result.secondary.map((tool) => getTool(tool));

    return (
      <div className="mx-auto max-w-2xl space-y-6 py-4">
        <SectionHeader
          eyebrow="Result"
          title="診断結果"
          description="あなたの回答から、今月の最適ツールを選びました。"
        />

        <Panel className="hairline p-5 md:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Badge variant="accent">Recommendation</Badge>
              <h2 className="mt-5 text-4xl font-semibold text-white">{primaryTool.name}</h2>
              <p className="mt-2 text-base leading-7 text-muted-foreground">{primaryTool.tagline}</p>
            </div>
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[.06]">
              <Sparkles className="h-8 w-8" style={{ color: primaryTool.color }} />
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-white/10 bg-black/20 p-4">
              <Gauge className="h-4 w-4 text-accent" />
              <p className="mt-3 text-2xl font-semibold text-white">{result.score}%</p>
              <p className="mt-1 text-xs text-muted-foreground">適合度</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-black/20 p-4 sm:col-span-2">
              <ClipboardList className="h-4 w-4 text-gold" />
              <p className="mt-3 text-sm font-semibold text-white">契約プラン</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{result.recommendedPlan}</p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold text-white">おすすめ理由</h3>
            <div className="mt-3 space-y-2">
              {result.reasons.map((reason) => (
                <div key={reason} className="flex gap-3 rounded-lg border border-white/10 bg-white/[.045] p-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <p className="text-sm leading-6 text-muted-foreground">{reason}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold text-white">おすすめ制作フロー</h3>
            <div className="mt-3 space-y-2">
              {result.workflow.map((stepText, index) => (
                <div key={stepText} className="grid grid-cols-[32px_1fr] gap-3 rounded-lg border border-white/10 bg-black/20 p-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/[.08] text-xs font-semibold text-white">
                    {index + 1}
                  </span>
                  <p className="self-center text-sm leading-6 text-muted-foreground">{stepText}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold text-white">次点候補</h3>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {secondaryTools.map((tool) => (
                <div key={tool.id} className="rounded-lg border border-white/10 bg-white/[.045] p-3">
                  <p className="text-sm font-semibold text-white">{tool.name}</p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">{tool.monthlyCostHint}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-accent/30 bg-accent/[.06] p-4">
            <div className="flex items-start gap-3">
              <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <div>
                <h3 className="text-sm font-semibold text-white">迷ったら相談OK(無料)</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  オープンチャット「らりるの部屋」で、診断結果やツール選びを気軽に相談できます。
                </p>
              </div>
            </div>
            <Button asChild variant="primary" className="mt-4 w-full">
              <a href={siteConfig.lineOpenChatUrl} target="_blank" rel="noreferrer noopener">
                <MessageCircle className="h-4 w-4" />
                オープンチャットに参加する
              </a>
            </Button>
          </div>
        </Panel>

        <Button variant="ghost" onClick={restart} className="w-full">
          <RotateCcw className="h-4 w-4" />
          最初からやり直す
        </Button>

        <section>
          <SectionHeader title="おすすめAIの比較" description="同じ条件でも、目的が変わると最適解が変わります。" />
          <div className="grid gap-4 md:grid-cols-2">
            {aiTools.map((tool) => (
              <Panel key={tool.id} className="p-5">
                <div className="mb-4 h-1.5 w-16 rounded-full" style={{ backgroundColor: tool.color }} />
                <h3 className="text-lg font-semibold text-white">{tool.name}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{tool.tagline}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {tool.bestFor.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </Panel>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const question = questions[step];
  const canNext =
    question.type === "single" ? answers[question.id] !== "" : answers[question.id].length > 0;
  const isLast = step === total - 1;

  return (
    <div className="mx-auto max-w-2xl space-y-6 py-4">
      <SectionHeader
        eyebrow="AI Diagnosis"
        title="AI診断"
        description="質問に1つずつ答えると、今月契約すべきAI動画ツールが分かります。"
      />

      <div>
        <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
          <span>ステップ {step + 1} / {total}</span>
          <span>{labels[question.id]}</span>
        </div>
        <div className="flex gap-1.5">
          {questions.map((q, index) => (
            <div
              key={q.id}
              className={cn("h-1.5 flex-1 rounded-full", index <= step ? "bg-accent" : "bg-white/[.12]")}
            />
          ))}
        </div>
      </div>

      <Panel className="p-5 md:p-6">
        <div className="mb-5 flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-white">{question.label}</h2>
          <Badge>{question.type === "single" ? "1つ選択" : "複数可"}</Badge>
        </div>

        <div className="grid gap-2.5">
          {question.options.map((option) => {
            const selected =
              question.type === "single"
                ? answers[question.id] === option.value
                : answers[question.id].includes(option.value);

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  if (question.type === "single") {
                    setSingle(question.id, option.value);
                  } else {
                    setMulti(question.id, option.value);
                  }
                }}
                className={cn(
                  "flex min-h-14 items-center justify-between rounded-xl border px-4 text-left text-sm transition",
                  selected
                    ? "border-accent/45 bg-accent/12 text-white shadow-[0_0_24px_rgba(140,255,210,.08)]"
                    : "border-white/10 bg-white/[.045] text-muted-foreground hover:border-white/18 hover:bg-white/[.075] hover:text-white"
                )}
              >
                <span>{option.label}</span>
                {selected ? <Check className="h-5 w-5 shrink-0 text-accent" /> : null}
              </button>
            );
          })}
        </div>

        {question.type === "multi" ? (
          <p className="mt-3 text-xs text-muted-foreground">あてはまるものをすべて選んでください(1つ以上)。</p>
        ) : null}
      </Panel>

      <div className="flex items-center justify-between gap-3">
        <Button
          variant="ghost"
          onClick={() => setStep((current) => Math.max(0, current - 1))}
          disabled={step === 0}
        >
          <ArrowLeft className="h-4 w-4" />
          戻る
        </Button>
        <Button
          variant="primary"
          onClick={() => setStep((current) => current + 1)}
          disabled={!canNext}
        >
          {isLast ? "結果を見る" : "次へ"}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
