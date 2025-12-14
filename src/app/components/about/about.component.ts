import { Component, AfterViewInit  } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-about',
  imports: [MatIconModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  summary!: string;

  constructor() {}

  ngOnInit(): void {
    this.summary = 'NET Full Stack Developer with 3.7 years of experience in developing and maintaining large-scale enterprise applications, APIs, and web portals. Strong expertise in .NET Core, MVC, C#, SQL, Angular, and Azure DevOps, with a focus on clean architecture, repository pattern, performance optimization, and scalable solution delivery.';
  }

  ngAfterViewInit(): void {
    const elements = document.querySelectorAll('.fade-up');

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold: 0.3 }
    );

    elements.forEach(el => observer.observe(el));
  }
}
