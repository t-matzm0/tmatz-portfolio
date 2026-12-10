// トップページ Career 用の要約（会社名・年次は出さず「会社の種類＋年数」で見せる）
// 年数は開始年・終了年から計算する。endYear 省略は現在まで（ビルド時点の年で計算）。
export interface CareerOverviewEntry {
  label: string;
  startYear: number;
  endYear?: number;
  detail: string;
}

export const careerOverview: CareerOverviewEntry[] = [
  {
    label: "大手SIer",
    startYear: 2013,
    endYear: 2018,
    detail: "金融機関向け基幹システムの新規開発・保守",
  },
  {
    label: "コンサル（IT中心）",
    startYear: 2018,
    // うち BIG4 系ファームは 2020〜2026 の約6年（固定値として detail に記載）
    detail: "うちBIG4系ファーム約6年。戦略からIT・PMOまで",
  },
];

export function careerYears(entry: CareerOverviewEntry): number {
  const end = entry.endYear ?? new Date().getFullYear();
  return end - entry.startYear;
}
