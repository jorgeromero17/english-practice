/**
 * Íconos de Google (Material Symbols Rounded). Solo se descargan los de esta lista:
 * para usar uno nuevo, agrégalo aquí (el tipo IconName lo exige).
 */
export const ICONS = [
  'arrow_back', 'arrow_forward', 'bolt', 'cancel', 'check', 'check_circle', 'close', 'cloud_done', 'cloud_off',
  'dark_mode', 'done_all', 'emoji_events', 'error', 'info', 'keyboard_return', 'layers', 'light_mode', 'login',
  'logout', 'local_fire_department', 'progress_activity', 'quiz', 'refresh', 'replay', 'restart_alt', 'school',
  'target', 'tune', 'volume_up', 'warning', 'workspace_premium',
] as const;
export type IconName = (typeof ICONS)[number];

/** URL de Google Fonts con solo estos íconos (los nombres deben ir en orden alfabético). */
export const iconFontUrl = () =>
  'https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,400,0..1,0' +
  `&icon_names=${[...ICONS].sort().join(',')}&display=block`;
