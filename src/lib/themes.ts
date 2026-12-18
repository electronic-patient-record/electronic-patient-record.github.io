import { DEFAULT_THEMES } from '@lilydesignsystem/svelte-picker-bar';
import { offered } from './theme-policy.js';

export const themes = DEFAULT_THEMES.filter(offered);
