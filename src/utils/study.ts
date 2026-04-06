export const STUDY_MINUTES_MIN = 2;
export const STUDY_MINUTES_MAX = 60;
export const DEFAULT_STUDY_MINUTES = 25;
export const STUDY_PRESET_VERSION = 2;

const LEGACY_STUDY_PRESET_MINUTES = [30, 60, 90, 120] as const;

export const studyPresetOptions = [
  { minutes: 2, label: '2m', description: 'Tiny restart' },
  { minutes: 5, label: '5m', description: 'Quick reset' },
  { minutes: 10, label: '10m', description: 'Short sprint' },
  { minutes: 25, label: '25m', description: 'Classic Pomodoro' },
] as const;

export type StudyPresetMinutes = number;

export type StudyTimerStatus = 'idle' | 'running' | 'paused' | 'completed';

export interface StudyTimerState {
  selectedMinutes: StudyPresetMinutes;
  totalSeconds: number;
  remainingSeconds: number;
  status: StudyTimerStatus;
  endsAt: string | null;
  completedAt: string | null;
  completedSessions: number;
}

export function sanitizeStudyMinutes(minutes: number, fallback = DEFAULT_STUDY_MINUTES) {
  if (!Number.isFinite(minutes)) {
    return fallback;
  }

  return Math.min(STUDY_MINUTES_MAX, Math.max(STUDY_MINUTES_MIN, Math.round(minutes)));
}

export function isStudyPresetMinutes(minutes: number) {
  return studyPresetOptions.some((option) => option.minutes === sanitizeStudyMinutes(minutes));
}

export function isLegacyStudyPresetMinutes(minutes: number) {
  return LEGACY_STUDY_PRESET_MINUTES.includes(
    Math.round(minutes) as (typeof LEGACY_STUDY_PRESET_MINUTES)[number],
  );
}

function formatStudyMinutesLabel(minutes: number) {
  const safeMinutes = sanitizeStudyMinutes(minutes);
  const hours = Math.floor(safeMinutes / 60);
  const remainingMinutes = safeMinutes % 60;

  if (hours > 0 && remainingMinutes > 0) {
    return `${hours}h ${remainingMinutes}m`;
  }

  if (hours > 0) {
    return `${hours}h`;
  }

  return `${safeMinutes}m`;
}

function getStudyTotalSeconds(minutes: StudyPresetMinutes) {
  return sanitizeStudyMinutes(minutes) * 60;
}

export function createStudyTimerState(selectedMinutes: StudyPresetMinutes = DEFAULT_STUDY_MINUTES): StudyTimerState {
  const safeMinutes = sanitizeStudyMinutes(selectedMinutes);
  const totalSeconds = getStudyTotalSeconds(selectedMinutes);

  return {
    selectedMinutes: safeMinutes,
    totalSeconds,
    remainingSeconds: totalSeconds,
    status: 'idle',
    endsAt: null,
    completedAt: null,
    completedSessions: 0,
  };
}

export function migrateLegacyStudyTimerState(timer: StudyTimerState): StudyTimerState {
  if (isLegacyStudyPresetMinutes(timer.selectedMinutes)) {
    return {
      ...createStudyTimerState(DEFAULT_STUDY_MINUTES),
      completedSessions: timer.completedSessions,
    };
  }

  const safeMinutes = sanitizeStudyMinutes(timer.selectedMinutes);
  const totalSeconds = getStudyTotalSeconds(safeMinutes);

  return {
    ...timer,
    selectedMinutes: safeMinutes,
    totalSeconds,
    remainingSeconds:
      timer.status === 'completed'
        ? 0
        : Math.max(0, Math.min(timer.remainingSeconds || totalSeconds, totalSeconds)),
  };
}

export function getStudyPresetOption(minutes: StudyPresetMinutes) {
  return studyPresetOptions.find((option) => option.minutes === sanitizeStudyMinutes(minutes)) ?? null;
}

export function getStudyPresetLabel(minutes: StudyPresetMinutes) {
  return getStudyPresetOption(minutes)?.label ?? formatStudyMinutesLabel(minutes);
}

export function getStudyPresetDescription(minutes: StudyPresetMinutes) {
  return getStudyPresetOption(minutes)?.description ?? 'Custom focus time';
}

export function getStudyRemainingSeconds(endsAt: string, now = new Date()) {
  return Math.max(0, Math.ceil((Date.parse(endsAt) - now.getTime()) / 1000));
}

export function getStudyProgress(timer: StudyTimerState) {
  if (timer.totalSeconds <= 0) {
    return 0;
  }

  return Math.min(Math.max((timer.totalSeconds - timer.remainingSeconds) / timer.totalSeconds, 0), 1);
}

export function formatStudyCountdown(totalSeconds: number) {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function selectStudyPreset(timer: StudyTimerState, selectedMinutes: StudyPresetMinutes): StudyTimerState {
  return {
    ...createStudyTimerState(selectedMinutes),
    completedSessions: timer.completedSessions,
  };
}

export function startStudyTimer(timer: StudyTimerState, now = new Date()): StudyTimerState {
  const remainingSeconds =
    timer.status === 'completed' || timer.remainingSeconds <= 0 ? timer.totalSeconds : timer.remainingSeconds;

  return {
    ...timer,
    remainingSeconds,
    status: 'running',
    endsAt: new Date(now.getTime() + remainingSeconds * 1000).toISOString(),
    completedAt: null,
  };
}

export function pauseStudyTimer(timer: StudyTimerState, now = new Date()): StudyTimerState {
  if (timer.status !== 'running' || !timer.endsAt) {
    return timer;
  }

  const remainingSeconds = getStudyRemainingSeconds(timer.endsAt, now);

  if (remainingSeconds <= 0) {
    return completeStudyTimer(timer, now);
  }

  return {
    ...timer,
    remainingSeconds,
    status: 'paused',
    endsAt: null,
  };
}

export function resetStudyTimer(timer: StudyTimerState): StudyTimerState {
  return {
    ...createStudyTimerState(timer.selectedMinutes),
    completedSessions: timer.completedSessions,
  };
}

export function completeStudyTimer(timer: StudyTimerState, now = new Date()): StudyTimerState {
  return {
    ...timer,
    remainingSeconds: 0,
    status: 'completed',
    endsAt: null,
    completedAt: now.toISOString(),
    completedSessions: timer.completedSessions + 1,
  };
}
