import { Component, AfterViewInit  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { Skill } from '../../core/interface/skill';

@Component({
  selector: 'app-skills',
  imports: [CommonModule, MatButtonToggleModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {

  activeTab = 'backend';

  backendSkills: Skill[] = [
    { name: '.NET Core', years: 4, level: 9 },
    { name: '.NET MVC / ASP.NET', years: 4, level: 9 },
    { name: 'REST APIs', years: 3, level: 8 },
    { name: 'SQL Server', years: 4, level: 9 }
  ];

  frontendSkills: Skill[] = [
    { name: 'Angular', years: 1, level: 7 },
    { name: 'JavaScript', years: 3, level: 8 },
    { name: 'jQuery', years: 3, level: 7 },
    { name: 'Bootstrap', years: 3, level: 8 }
  ];

  toolSkills: Skill[] = [
    { name: 'Visual Studio', years: 4, level: 9 },
    { name: 'VS Code', years: 3, level: 8 },
    { name: 'SSMS', years: 4, level: 9 },
    { name: 'Postman', years: 3, level: 8 },
    { name: 'Azure DevOps', years: 2, level: 7 }
  ];

  otherSkills: string[] = [
    'MS Office',
    'Outlook',
    'Microsoft Teams',
    'ChatGPT',
    'GitHub Copilot'
  ];

  onTabChange(tab: string) {
    this.activeTab = tab;

    const el = document.getElementById(tab);
    if (!el) return;

    const offset = -90; // fixed navbar height
    const y =
      el.getBoundingClientRect().top +
      window.pageYOffset +
      offset;

    window.scrollTo({ top: y, behavior: 'smooth' });
  }

  ngAfterViewInit(): void {
    // Ensure content is visible
    document
      .querySelectorAll('.fade-up')
      .forEach(el => el.classList.add('animate'));

    // Sync active tab on scroll
    const sections = document.querySelectorAll('.skill-section');

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.activeTab = entry.target.id;
        }
      });
    }, { threshold: 0.4 });

    sections.forEach(s => observer.observe(s));
  }
}
