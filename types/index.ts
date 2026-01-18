// 災害タイプ
export type DisasterType = 
  | 'typhoon'           // 台風
  | 'heavy-rain'        // 豪雨
  | 'snow'              // 大雪
  | 'storm-surge'       // 高潮
  | 'earthquake'        // 地震
  | 'tsunami'           // 津波
  | 'tornado'           // 竜巻
  | 'lightning'         // 落雷
  | 'landslide'         // 土砂災害
  | 'heatwave'          // 熱波
  | 'cold-wave'         // 寒波
  | 'flood';            // 洪水

// 被害規模
export type DamageLevel = 'minor' | 'moderate' | 'severe' | 'catastrophic';

// 災害事例
export interface DisasterCase {
  id: string;
  title: string;
  type: DisasterType;
  date: string;
  location: string;
  thumbnailUrl: string;
  description: string;
  videoUrl?: string;
  casualties: number; // 死者・行方不明者数
  damageLevel: DamageLevel; // 被害規模
  injured?: number; // 負傷者数（オプション）
}

// タイムラインポイント
export interface TimelinePoint {
  id: string;
  timestamp: string; // 例: "2023-07-15 10:00"
  weatherInfo: {
    temperature?: number;
    precipitation?: number;
    windSpeed?: number;
    pressure?: number;
    description: string;
  };
  damage: {
    description: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
  };
  events: string[]; // その時点で起きた出来事
}

// 行動ログ
export interface ActionLog {
  id: string;
  timestamp: string;
  disasterCaseId: string;
  userJudgment: string; // ユーザーの判断
  reasoning: string; // 判断理由
  informationViewed: string[]; // 見た情報
  createdAt: Date;
}

// プロ解説
export interface ExpertAnalysis {
  disasterCaseId: string;
  keyPoints: {
    time: string;
    title: string;
    description: string;
    illustration?: string;
  }[];
  riskAssessments: {
    time: string;
    decision: string;
    riskLevel: 'low' | 'medium' | 'high';
    explanation: string;
  }[];
  recommendations: {
    time: string;
    action: string;
    explanation: string;
  }[];
}

// 振り返りデータ
export interface ReflectionData {
  totalCases: number;
  totalLogs: number;
  commonPatterns: string[];
  improvementPoints: string[];
  recentLogs: ActionLog[];
}