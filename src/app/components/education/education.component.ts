import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Education } from '../../core/interface/education';

@Component({
  selector: 'app-education',
  imports: [CommonModule, MatIconModule],
  templateUrl: './education.component.html',
  styleUrl: './education.component.css'
})
export class EducationComponent {
 educationList: Education[] = [
    {
      degree: 'Bachelor of Engineering (Information Technology)',
      institute: 'Jadavpur University',
      year: '2021',
      score: 'CGPA: 7.56'
    },
    {
      degree: 'Higher Secondary (WBBSE)',
      institute: 'Panchberya Ramchandra Smriti Siksha Mandir',
      year: '2015',
      score: '74%'
    },
    {
      degree: 'Secondary (WBCHSE)',
      institute: 'Parbatipur M. D. High School',
      year: '2017',
      score: '71%'
    }
  ];

  ngAfterViewInit(): void {
    const cards = document.querySelectorAll('.edu-card');

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        }
      });
    }, { threshold: 0.3 });

    cards.forEach(card => observer.observe(card));
  }
}

