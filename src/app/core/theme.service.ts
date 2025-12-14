import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
private dark = false;

  toggleTheme() {
    this.dark = !this.dark;
    document.body.classList.toggle('dark-theme', this.dark);
    localStorage.setItem('theme', this.dark ? 'dark' : 'light');
  }

  loadTheme() {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      this.dark = true;
      document.body.classList.add('dark-theme');
    }
  }

  isDark() {
    return this.dark;
  }
}
