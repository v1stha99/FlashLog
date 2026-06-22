export interface RunLog {
  id: string;
  timestamp: number;
  distance: number;
  time: number;
  pace: string;
}

export interface UserSettings {
  defaultDistance: number;
  defaultTime: number;
}

const LOGS_KEY = 'flashlog_runs';
const SETTINGS_KEY = 'flashlog_settings';

export const saveLog = (log: Omit<RunLog, 'id'>) => {
  const logs = getLogs();
  const newLog: RunLog = {
    ...log,
    id: Math.random().toString(36).substring(2, 9),
  };
  logs.unshift(newLog); // prepend
  localStorage.setItem(LOGS_KEY, JSON.stringify(logs));
  return newLog;
};

export const getLogs = (): RunLog[] => {
  const logsStr = localStorage.getItem(LOGS_KEY);
  if (!logsStr) return [];
  try {
    return JSON.parse(logsStr);
  } catch (e) {
    console.error("Failed to parse logs", e);
    return [];
  }
};

export const getSettings = (): UserSettings => {
  const settingsStr = localStorage.getItem(SETTINGS_KEY);
  if (!settingsStr) {
    return { defaultDistance: 5, defaultTime: 30 };
  }
  try {
    return JSON.parse(settingsStr);
  } catch (e) {
    console.error("Failed to parse settings", e);
    return { defaultDistance: 5, defaultTime: 30 };
  }
};

export const saveSettings = (settings: UserSettings) => {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};
