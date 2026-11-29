const KEY = "ccna-progress";
const VERSION = 1;

const emptyProgress = () => ({ version: VERSION, lessons: {} });
const emptyLesson = () => ({ seenSteps: [], checked: [] });

export function loadProgress(storage) {
  try {
    const parsed = JSON.parse(storage.getItem(KEY));
    if (parsed && parsed.version === VERSION && parsed.lessons && typeof parsed.lessons === "object") {
      return parsed;
    }
  } catch {
    return emptyProgress();
  }
  return emptyProgress();
}

export function saveProgress(storage, progress) {
  storage.setItem(KEY, JSON.stringify(progress));
}

function updateLesson(progress, lessonId, update) {
  const current = { ...emptyLesson(), ...progress.lessons[lessonId] };
  return {
    ...progress,
    lessons: { ...progress.lessons, [lessonId]: update(current) },
  };
}

const addOnce = (list, value) => (list.includes(value) ? list : [...list, value]);

export function markStepSeen(progress, lessonId, stepIndex) {
  return updateLesson(progress, lessonId, (l) => ({ ...l, seenSteps: addOnce(l.seenSteps, stepIndex) }));
}

export function toggleChecked(progress, lessonId, itemId) {
  return updateLesson(progress, lessonId, (l) => ({
    ...l,
    checked: l.checked.includes(itemId) ? l.checked.filter((id) => id !== itemId) : [...l.checked, itemId],
  }));
}

export function progressUnit(lesson) {
  return lesson.kind === "walkthrough" ? "steps" : "checklist";
}

export function isLessonComplete(lesson, progress) {
  const state = progress.lessons[lesson.id];
  if (!state) return false;
  const seen = state.seenSteps ?? [];
  if (!lesson.steps.every((_, i) => seen.includes(i))) return false;
  if (progressUnit(lesson) === "steps") return true;
  const checked = state.checked ?? [];
  return lesson.checklist.every((item) => checked.includes(item.id));
}
