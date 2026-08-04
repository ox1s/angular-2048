import { Injectable, signal, effect } from '@angular/core';
import themesData from '../static/themes.json';

export interface Theme {
  name: string;
  colors: {
    bg: string;
    main: string;
    text: string;
    tiles?: {
      [key: string]: string;
    };
  };
}

@Injectable({
  providedIn: 'root',
})
export class GlobalService {
  score = signal(0);

  addScore(n: number) {
    this.score.set(this.score() + n);
  }

  resetScore() {
    this.score.set(0);
  }

  themes = signal<Theme[]>(themesData as Theme[]);
  activeTheme = signal<Theme>(themesData[0] as Theme);

  constructor() {
    effect(() => {
      const theme = this.activeTheme();
      const root = document.documentElement;
      root.style.setProperty('--color-bg', theme.colors.bg);
      root.style.setProperty('--color-main', theme.colors.main);
      root.style.setProperty('--color-text', theme.colors.text);

      if (theme.colors.tiles) {
        Object.entries(theme.colors.tiles).forEach(([value, color]) => {
          root.style.setProperty(`--tile-${value}`, color);
        });
      }
    });
  }

  setTheme(theme: Theme) {
    this.activeTheme.set(theme);
  }
}
