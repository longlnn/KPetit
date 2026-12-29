/**
 * 主题管理器
 * 负责加载、切换和应用主题
 */

import type {
  ModeTheme,
  AccentTheme,
  ThemeMode,
  AccentColor,
  AccentInfo,
  CustomAccent,
  SemanticColors,
} from './types';
import { createLogger } from '@/utils/logger';
import { resolveLanguagePreference, type LanguagePreference } from '@/i18n';

const logger = createLogger('Theme');

// 静态导入所有主题预设（Vite 需要静态导入才能正确打包）
import lightTheme from './presets/light.json';
import darkTheme from './presets/dark.json';
import queceAccent from './presets/accents/quece.json';
import petitAccent from './presets/accents/petit.json';
import starlightAccent from './presets/accents/starlight.json';
import sakuraAccent from './presets/accents/sakura.json';
import terracottaAccent from './presets/accents/terracotta.json';
import violetAccent from './presets/accents/violet.json';
import twilightAccent from './presets/accents/twilight.json';
import crimsonAccent from './presets/accents/crimson.json';

/** 模式主题映射 */
const modeThemes: Record<ThemeMode, ModeTheme> = {
  light: lightTheme as ModeTheme,
  dark: darkTheme as ModeTheme,
};

/** 强调色主题映射（内置预设，默认星布谷地游戏菜单配色，其次鹊可羽蓝与多色系） */
const accentThemes: Record<AccentColor, AccentTheme> = {
  petit: petitAccent as AccentTheme,
  quece: queceAccent as AccentTheme,
  starlight: starlightAccent as AccentTheme,
  sakura: sakuraAccent as AccentTheme,
  terracotta: terracottaAccent as AccentTheme,
  violet: violetAccent as AccentTheme,
  twilight: twilightAccent as AccentTheme,
  crimson: crimsonAccent as AccentTheme,
};

/** 默认强调色；配置中保存的旧预设已移除时也回到这里。 */
const DEFAULT_ACCENT: AccentColor = 'petit';

const HEX_COLOR_RE = /^#[0-9a-f]{6}$/i;

export function isValidHexColor(hex: string): boolean {
  return HEX_COLOR_RE.test(hex.trim());
}

export function sanitizeHexColor(hex: string | undefined, fallback: string): string {
  const trimmed = hex?.trim() ?? '';
  return HEX_COLOR_RE.test(trimmed) ? trimmed : fallback;
}

function relativeLuminance(hex: string): number {
  if (!HEX_COLOR_RE.test(hex)) return 0.5;
  const channel = (start: number) => {
    const value = parseInt(hex.slice(start, start + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}

function contrastRatio(a: string, b: string): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/** Prefer white when legible. Warm espresso ink covers bright cozy fills like Petit Planet honey-gold. */
export function onAccentColor(hex: string): string {
  if (contrastRatio('#ffffff', hex) >= 4.5) return '#ffffff';
  return contrastRatio('#3b2d1f', hex) >= 4.5 ? '#3b2d1f' : '#181818';
}

/** Keep the original hue when legible, otherwise blend toward the mode's primary text. */
export function readableText(color: string, mode: ModeTheme): string {
  const surfaces = [
    mode.bg.primary, mode.bg.secondary, mode.bg.tertiary,
    mode.bg.panel ?? mode.bg.tertiary,
    mode.bg.chrome ?? mode.bg.primary,
    mode.bg.elevated ?? mode.bg.secondary,
    mode.bg.log ?? mode.bg.primary,
  ];
  const primary = mode.text.primary;
  const source = sanitizeHexColor(color, primary);
  for (let step = 0; step < 20; step++) {
    const candidate = '#' + [1, 3, 5].map(offset => {
      const from = parseInt(source.slice(offset, offset + 2), 16);
      const to = parseInt(primary.slice(offset, offset + 2), 16);
      return Math.round(from + (to - from) * step / 20).toString(16).padStart(2, '0');
    }).join('');
    if (surfaces.every(bg => contrastRatio(candidate, bg) >= 4.5)) return candidate;
  }
  return primary;
}

/** 运行时注册的自定义强调色主题
 *
 * 使用索引簽名避免要求預先包含所有內建鍵
 */
const customAccentThemes: { [key: string]: AccentTheme } = {};

/** 记录当前已注册的自定义强调色名称，便于清理 */
const registeredCustomAccentNames = new Set<AccentColor>();

/**
 * 语义色配置
 * 成功、警告、错误按昼夜模式配置，信息色跟随当前模式的强调色。
 */
const semanticColors: Record<ThemeMode, SemanticColors> = {
  light: {
    success: '#257c5a',
    successBg: '#e4f4ec',
    successBorder: '#addcc6',
    warning: '#b06412',
    warningBg: '#fdf2d6',
    warningBorder: '#eecf84',
    error: '#c9413b',
    errorBg: '#fcebe9',
    errorBorder: '#f0b8b3',
    dangerCta: '#cf4842',
    blueBg: '#e7f2f8',
    blueBorder: '#b9d8ea',
    blueText: '#225e85',
    gold: '#e8b336',
    goldBg: '#fdf4d8',
    goldBorder: '#ebd082',
    goldText: '#7c510a',
    purple: '#7c52b8',
    purpleBg: '#f3edfa',
    purpleBorder: '#d6c2f0',
    purpleText: '#5e3499',
    radiant: '#c93b7b',
    radiantBg: '#fbeaf3',
    radiantBorder: '#ecb9d4',
    radiantText: '#912156',
    backdrop: 'rgba(54, 42, 28, 0.36)',
  },
  dark: {
    success: '#73d6a7',
    successBg: 'rgba(115, 214, 167, 0.14)',
    successBorder: 'rgba(115, 214, 167, 0.32)',
    warning: '#f2cb6e',
    warningBg: 'rgba(242, 203, 110, 0.14)',
    warningBorder: 'rgba(242, 203, 110, 0.32)',
    error: '#f2958d',
    errorBg: 'rgba(242, 149, 141, 0.14)',
    errorBorder: 'rgba(242, 149, 141, 0.32)',
    dangerCta: '#cf4842',
    blueBg: 'rgba(108, 179, 232, 0.16)',
    blueBorder: 'rgba(108, 179, 232, 0.36)',
    blueText: '#9dd0f7',
    gold: '#f2c657',
    goldBg: 'rgba(242, 198, 87, 0.15)',
    goldBorder: 'rgba(242, 198, 87, 0.34)',
    goldText: '#f8d682',
    purple: '#b99cf5',
    purpleBg: 'rgba(185, 156, 245, 0.15)',
    purpleBorder: 'rgba(185, 156, 245, 0.34)',
    purpleText: '#d0bcfa',
    radiant: '#f490b8',
    radiantBg: 'rgba(244, 144, 184, 0.16)',
    radiantBorder: 'rgba(244, 144, 184, 0.34)',
    radiantText: '#f9adc9',
    backdrop: 'rgba(14, 12, 20, 0.62)',
  },
};

/** 主按钮优先使用独立的 CTA 色，未配置时沿用强调色。 */
export function resolveCtaColors(accent: AccentTheme, isDark: boolean): {
  bg: string;
  hover: string;
  text: string;
  hoverText: string;
} {
  const dark = isDark ? accent.dark : undefined;
  const bg = sanitizeHexColor(dark?.cta ?? accent.cta ?? accent.default, petitAccent.cta);
  const hover = sanitizeHexColor(dark?.ctaHover ?? accent.ctaHover ?? accent.hover, petitAccent.ctaHover);
  return { bg, hover, text: onAccentColor(bg), hoverText: onAccentColor(hover) };
}

/** 当前主题状态 */
let currentMode: ThemeMode = 'light';
let currentAccent: AccentColor = 'petit';

/**
 * 将主题配置应用到 CSS 变量（单一运行时令牌来源）
 */
function applyCSSVariables(mode: ModeTheme, accent: AccentTheme, isDark: boolean): void {
  const root = document.documentElement;

  // 背景色（保留旧 --color-bg-* 契约，并补充方向 B 三级浮岛语义表面令牌）
  const bgCanvas = mode.bg.primary;
  const bgPanel = mode.bg.panel ?? (isDark ? mode.bg.secondary : mode.bg.tertiary);
  const bgChrome = mode.bg.chrome ?? bgPanel;
  const bgElevated = mode.bg.elevated ?? (isDark ? mode.bg.tertiary : mode.bg.secondary);
  const bgLog = mode.bg.log ?? bgPanel;

  root.style.setProperty('--color-bg-primary', mode.bg.primary);
  root.style.setProperty('--color-bg-secondary', mode.bg.secondary);
  root.style.setProperty('--color-bg-tertiary', mode.bg.tertiary);
  root.style.setProperty('--color-bg-hover', mode.bg.hover);
  root.style.setProperty('--color-bg-active', mode.bg.active);
  root.style.setProperty('--color-switch-off', mode.bg.switchOff);
  root.style.setProperty('--color-bg-canvas', bgCanvas);
  root.style.setProperty('--color-bg-panel', bgPanel);
  root.style.setProperty('--color-bg-chrome', bgChrome);
  root.style.setProperty('--color-bg-elevated', bgElevated);
  root.style.setProperty('--color-log-bg', bgLog);

  // 文字色
  root.style.setProperty('--color-text-primary', mode.text.primary);
  root.style.setProperty('--color-text-secondary', mode.text.secondary);
  root.style.setProperty('--color-text-tertiary', mode.text.tertiary);
  root.style.setProperty('--color-text-muted', mode.text.muted);

  // 边框色
  root.style.setProperty('--color-border', mode.border.default);
  root.style.setProperty('--color-border-strong', mode.border.strong);
  root.style.setProperty('--color-border-chrome', mode.border.chrome ?? mode.border.default);

  // 阴影
  root.style.setProperty('--shadow-sm', mode.shadow.sm);
  root.style.setProperty('--shadow-md', mode.shadow.md);
  root.style.setProperty('--shadow-lg', mode.shadow.lg);

  // 强调色（根据模式选择浅色或深色前景，并自动派生选中/CTA 表面）
  const accentColor = isDark ? accent.dark?.default ?? accent.default : accent.default;
  const accentHover = isDark ? accent.dark?.hover ?? accent.hover : accent.hover;
  const cta = resolveCtaColors(accent, isDark);

  const accentText = readableText(accentColor, mode);
  root.style.setProperty('--color-accent-text', accentText);
  root.style.setProperty('--color-accent-hover-text', readableText(accentHover, mode));
  root.style.setProperty('--color-accent', accentColor);
  root.style.setProperty('--color-accent-hover', accentHover);
  root.style.setProperty('--color-accent-light', isDark ? accent.lightDark : accent.light);
  root.style.setProperty('--color-on-accent', onAccentColor(accentColor));
  root.style.setProperty('--color-on-accent-hover', onAccentColor(accentHover));
  root.style.setProperty(
    '--color-accent-secondary',
    (isDark ? accent.dark?.secondary : accent.secondary) ?? accentColor,
  );
  root.style.setProperty('--color-cta-bg', cta.bg);
  root.style.setProperty('--color-cta-hover', cta.hover);
  root.style.setProperty('--color-cta-text', cta.text);
  root.style.setProperty('--color-cta-hover-text', cta.hoverText);

  // 语义色与稀有度徽章令牌（背景/边框/可读文本均由主题单一源头提供）
  const semantic = semanticColors[isDark ? 'dark' : 'light'];
  root.style.setProperty('--color-success', semantic.success);
  root.style.setProperty('--color-success-bg', semantic.successBg);
  root.style.setProperty('--color-success-border', semantic.successBorder);
  root.style.setProperty('--color-on-success', onAccentColor(semantic.success));
  root.style.setProperty('--color-success-text', readableText(semantic.success, mode));
  root.style.setProperty('--color-info', accentColor);
  root.style.setProperty('--color-warning', semantic.warning);
  root.style.setProperty('--color-warning-bg', semantic.warningBg);
  root.style.setProperty('--color-warning-border', semantic.warningBorder);
  root.style.setProperty('--color-on-warning', onAccentColor(semantic.warning));
  root.style.setProperty('--color-warning-text', readableText(semantic.warning, mode));
  root.style.setProperty('--color-error', semantic.error);
  root.style.setProperty('--color-error-bg', semantic.errorBg);
  root.style.setProperty('--color-error-border', semantic.errorBorder);
  root.style.setProperty('--color-on-error', onAccentColor(semantic.error));
  root.style.setProperty('--color-error-text', readableText(semantic.error, mode));
  root.style.setProperty('--color-danger-cta', semantic.dangerCta);
  root.style.setProperty('--color-danger-cta-text', '#ffffff');
  root.style.setProperty('--color-blue-bg', semantic.blueBg);
  root.style.setProperty('--color-blue-border', semantic.blueBorder);
  root.style.setProperty('--color-blue-text', semantic.blueText);
  root.style.setProperty('--color-gold', semantic.gold);
  root.style.setProperty('--color-gold-bg', semantic.goldBg);
  root.style.setProperty('--color-gold-border', semantic.goldBorder);
  root.style.setProperty('--color-gold-text', semantic.goldText);
  root.style.setProperty('--color-purple', semantic.purple);
  root.style.setProperty('--color-purple-bg', semantic.purpleBg);
  root.style.setProperty('--color-purple-border', semantic.purpleBorder);
  root.style.setProperty('--color-purple-text', semantic.purpleText);
  root.style.setProperty('--color-radiant', semantic.radiant);
  root.style.setProperty('--color-radiant-bg', semantic.radiantBg);
  root.style.setProperty('--color-radiant-border', semantic.radiantBorder);
  root.style.setProperty('--color-radiant-text', semantic.radiantText);
  root.style.setProperty('--color-kbd-bg', bgElevated);
  root.style.setProperty('--color-kbd-border', mode.border.strong);
  root.style.setProperty('--color-kbd-text', mode.text.secondary);
  root.style.setProperty('--color-backdrop', semantic.backdrop);

  // Use the same contrast target for logs and inline accents.
  root.style.setProperty('--color-log-info', accentText);
}

/**
 * 应用主题
 * @param mode 主题模式 (light/dark)
 * @param accent 强调色名称
 */
export function applyTheme(mode: ThemeMode, accent: AccentColor): void {
  const modeTheme = modeThemes[mode];
  const accentTheme = customAccentThemes[accent] || accentThemes[accent] || accentThemes[DEFAULT_ACCENT];

  if (!modeTheme || !accentTheme) {
    logger.warn(`Theme not found: mode=${mode}, accent=${accent}`);
    return;
  }

  currentMode = mode;
  currentAccent = accent;

  // 切换 dark class 并同步 color-scheme（修复 Windows WebView2 深色原生 <select> / 滚动条）
  document.documentElement.classList.toggle('dark', mode === 'dark');
  document.documentElement.style.colorScheme = mode;

  // 应用 CSS 变量
  applyCSSVariables(modeTheme, accentTheme, mode === 'dark');
}

/**
 * 获取强调色信息列表（用于 UI 展示）
 * @param lang 语言代码
 */
export function getAccentInfoList(lang: string, customAccents?: CustomAccent[]): AccentInfo[] {
  const resolvedLang = resolveLanguagePreference(lang as LanguagePreference);
  const langKey = resolvedLang as keyof AccentTheme['label'];
  const base = Object.keys(accentThemes) as AccentColor[];
  const customOrdered = (customAccents ?? []).map((a) => a.name as AccentColor);
  const seen = new Set<string>();
  const all = [...base, ...customOrdered].filter((name) => {
    if (seen.has(String(name))) return false;
    seen.add(String(name));
    // only include if exists (custom accents can be empty during boot)
    return !!(
      customAccentThemes[name as string] || accentThemes[name as keyof typeof accentThemes]
    );
  });

  return all.map((name) => {
    const accent =
      customAccentThemes[name as string] || accentThemes[name as keyof typeof accentThemes];
    if (!accent) {
      // 理论上不会发生，仅做兜底保护
      return {
        name,
        label: String(name),
        color: '#ffffff',
        isCustom: false,
      };
    }

    const isCustom = !!customAccentThemes[name as string];

    return {
      name,
      label: accent.label[langKey] || accent.label['en-US'],
      color: accent.default,
      secondary: accent.secondary,
      isCustom,
    };
  });
}

/**
 * 解析主题模式，将 'system' 解析为 'light' 或 'dark'
 */
export function resolveThemeMode(theme: ThemeMode | 'system'): ThemeMode {
  return theme === 'system'
    ? window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
    : theme;
}

// 重新导出类型
export type {
  ModeTheme,
  AccentTheme,
  ThemeMode,
  AccentColor,
  AccentInfo,
  CustomAccent,
  SemanticColors,
} from './types';

/**
 * 注册自定义强调色
 * - 会在运行时将其加入主题映射中
 */
export function registerCustomAccent(accent: CustomAccent): void {
  const name = accent.name;
  const fallback = accentThemes[DEFAULT_ACCENT];
  const safeDefault = sanitizeHexColor(accent.colors?.default, fallback.default);

  customAccentThemes[name] = {
    name,
    label: accent.label,
    default: safeDefault,
    hover: sanitizeHexColor(accent.colors?.hover, safeDefault),
    light: sanitizeHexColor(accent.colors?.light, fallback.light),
    lightDark: sanitizeHexColor(accent.colors?.lightDark, fallback.lightDark),
  };

  registeredCustomAccentNames.add(name);

  // 如果当前正在使用这个强调色，则重新应用主题
  if (currentAccent === name) {
    applyTheme(currentMode, name);
  }
}

/**
 * 取消注册自定义强调色
 */
export function unregisterCustomAccent(name: AccentColor): void {
  delete customAccentThemes[name];
  registeredCustomAccentNames.delete(name);
}

/**
 * 清空所有自定义强调色
 */
export function clearCustomAccents(): void {
  for (const name of registeredCustomAccentNames) {
    delete customAccentThemes[name];
  }
  registeredCustomAccentNames.clear();
}
