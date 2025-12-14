import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { ThemeService } from '../../core/theme.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  constructor(private theme: ThemeService) {}

isDark = false;

ngOnInit() {
  this.theme.loadTheme();
  this.isDark = this.theme.isDark();
}

toggleTheme() {
  this.theme.toggleTheme();
  this.isDark = this.theme.isDark();
}
}
