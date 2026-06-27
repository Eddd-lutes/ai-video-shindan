export const siteConfig = {
  name: "Rariru AI 診断",
  shortName: "Rariru AI診断",
  description:
    "月予算、制作本数、投稿先、用途から、ムダ課金せず今月使うAI動画生成ツールを選ぶ診断アプリ。",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-domain.example",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
  lineOpenChatUrl:
    process.env.NEXT_PUBLIC_LINE_OPENCHAT_URL ??
    "https://line.me/ti/g2/CmDhvdBSKTXHJKIF1X1bE3o0-MRr8h39LHaltg?utm_source=invitation&utm_medium=link_copy&utm_campaign=default",
  adminPasscode: process.env.NEXT_PUBLIC_ADMIN_PASSCODE ?? "change-this-passcode"
};
