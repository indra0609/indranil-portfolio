import { CommonModule } from '@angular/common';
import { Component, AfterViewInit  } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-hero',
  imports: [MatButtonModule, MatIconModule, CommonModule, RouterOutlet, RouterLink],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
  
  profile = {
    name: 'Indranil Mandal',
    role: '.NET Full Stack Developer',
    experience: '4+ Years Experience',
    summary:
      'I design and build enterprise-grade applications focusing on clean architecture, performance, and long-term scalability. Experienced in full-cycle development across backend, frontend, and DevOps.',
    location: 'Kolkata (Permanent) • Mumbai (Current)',
    image: 'assets/images/profile.jpg'
  };

  expertise = [
    '.NET Core / MVC',
    'REST APIs & SQL Server',
    'Angular & UI Architecture',
    'Azure DevOps & CI/CD'
  ];

  ngAfterViewInit(): void {
    document
      .querySelectorAll('.reveal')
      .forEach((el, i) =>
        setTimeout(() => el.classList.add('show'), i * 120)
      );
  }

  downloadResume() {
    window.open('assets/pdf/Indranil_Resume.pdf', '_blank');
  }
}
