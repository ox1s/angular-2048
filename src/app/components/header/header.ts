import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { GlobalService, Theme } from '../../services/global.service';

@Component({
  selector: 'app-header',
  imports: [FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected globalService = inject(GlobalService);

  onThemeChange(themeName: string) {
    const theme = this.globalService.themes().find(t => t.name === themeName);
    if (theme) {
      this.globalService.setTheme(theme);
    }
  }
}
