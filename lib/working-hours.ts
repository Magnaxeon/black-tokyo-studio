export interface WorkingHours {
  start: string
  end: string
}

export const DEFAULT_WORKING_HOURS: WorkingHours = {
  start: "09:00",
  end: "18:00",
}

export function updateWorkingHours(
  current: WorkingHours,
  updates: Partial<WorkingHours>
): WorkingHours {
  return { ...current, ...updates }
}

export function validateWorkingHours(hours: WorkingHours): boolean {
  if (!hours.start || !hours.end) return false
  return hours.start < hours.end
}
