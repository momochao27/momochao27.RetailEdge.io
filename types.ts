
export interface ScriptConfig {
  url: string;
  os: 'Windows' | 'macOS';
  intervalMin: number;
  intervalMax: number;
  userAgent: string;
}

export interface BotInsight {
  title: string;
  description: string;
  severity: 'Low' | 'Medium' | 'High';
}
