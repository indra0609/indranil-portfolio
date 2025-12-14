import { Component, AfterViewInit  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatChipsModule } from '@angular/material/chips';
import { Experience } from '../../core/interface/experience';

@Component({
  selector: 'app-experience',
  imports: [CommonModule, MatChipsModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css'
})

export class ExperienceComponent implements AfterViewInit {

  // 🔹 Career start date
  careerStartDate = '2022-04-18';

  experiences: Experience[] = [
    {
      company: 'NetXcell Limited',
      companyUrl: 'https://www.netxcell.com',
      client: 'Bharat Petroleum Corporation Ltd',
      role: '.NET Full Stack Developer',
      period: 'Aug 2025 – Present',
      theme: 'green',
      points: [
        'Developed and enhanced LPG Next, a large-scale LPG distribution and consumer management system.',
        'Designed and maintained new modules, features, and performance optimizations.',
        'Worked closely with stakeholders to improve system efficiency and scalability.'
      ],
      projects: ['LPG Next'],
      tech: [
        '.NET MVC', 'ADO.NET', 'C#', 'SQL', 'Angular',
        'HTML', 'CSS', 'JavaScript', 'jQuery', 'AJAX',
        'Bootstrap', 'Azure DevOps'
      ]
    },
    {
      company: 'Astral Limited',
      companyUrl: 'https://www.astralltd.com',
      role: 'Senior .NET Developer',
      period: 'Apr 2023 – Jul 2025',
      theme: 'yellow',
      points: [
        'Built multiple enterprise-grade applications including CRM, ticketing, and workflow systems.',
        'Worked in Agile environment using Azure DevOps Boards.'
      ],
      projects: [
        'Empower Portal',
        'WeCare',
        'TaskPro',
        'NPD Portal',
        'SFA APIs'
      ],
      tech: [
        '.NET Core', '.NET MVC', 'Web API',
        'ADO.NET', 'C#', 'SQL', 'Angular',
        'JavaScript', 'Bootstrap'
      ]
    },
    {
      company: 'Shriram Insight Share Brokers Ltd',
      companyUrl: 'https://www.shriraminsight.com',
      role: '.NET Developer',
      period: 'Apr 2022 – Mar 2023',
      theme: 'muted',
      points: [
        'Developed Admin Panel for internal data management.',
        'Maintained and enhanced main web portal with dynamic updates.'
      ],
      projects: ['Admin Panel', 'Main Web Portal'],
      tech: [
        '.NET Core', 'ASP.NET MVC', 'C#', 'SQL',
        'HTML', 'CSS', 'JavaScript', 'jQuery', 'AJAX'
      ]
    }
  ];

  // 🔹 Dynamic experience calculation
  get totalExperience(): string {
    const start = new Date(this.careerStartDate);
    const now = new Date();

    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();

    if (months < 0) {
      years--;
      months += 12;
    }

    return `${years} Years ${months} Months`;
  }

  ngAfterViewInit(): void {
    const cards = document.querySelectorAll('.timeline-card');

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    }, { threshold: 0.25 });

    cards.forEach(card => observer.observe(card));
  }
}

