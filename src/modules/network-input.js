export const interactiveSelector =
  'a,button,input,textarea,select,label,[role="button"],[role="tab"],[contenteditable]';

export function isBackgroundTap(start, end) {
  return Boolean(
    start &&
    !end.interactive &&
    start.id === end.id &&
    Math.hypot(end.x - start.x, end.y - start.y) <= 8 &&
    Math.abs(end.scroll - start.scroll) <= 4 &&
    end.stamp - start.stamp >= 0 &&
    end.stamp - start.stamp <= 600,
  );
}
