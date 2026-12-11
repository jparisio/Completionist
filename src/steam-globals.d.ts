interface SteamApp {
  appid: number;
  display_name: string;
}

interface AchievementCacheEntry {
  appid: number;
  unlocked: number;
  total: number;
  percentage: number;
  all_unlocked: boolean;
  cache_time: number;
  vetted: boolean;
}

interface SteamRegistrationHandle {
  unregister(): void;
}

interface Window {
  appAchievementProgressCache: {
    BGameHasAchievements(appid: number): boolean;
    GetAchievementProgress(appid: number): number;
    RequestCacheUpdate(): Promise<void>;
    m_mapQueuedCacheMisses: Map<number, boolean>;
    m_CMInterface?: {
      steamid?: {
        ConvertTo64BitString(): string;
      };
    };
    m_achievementProgress?: {
      mapCache: Map<number, AchievementCacheEntry>;
    };
  };
}
