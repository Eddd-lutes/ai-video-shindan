import type { Metadata } from "next";
import { DiagnosisStudio } from "@/components/diagnosis/diagnosis-studio";

export const metadata: Metadata = {
  title: "AI診断",
  description: "月予算、制作本数、投稿先、用途からおすすめAI動画生成ツールを診断。"
};

export default function DiagnosisPage() {
  return <DiagnosisStudio />;
}
