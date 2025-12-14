import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'experienceDuration'
})
export class ExperienceDurationPipe implements PipeTransform {

  transform(startDate: Date | string): string {
    const start = new Date(startDate);
    const now = new Date();

    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();

    if (months < 0) {
      years--;
      months += 12;
    }

    return `${years} Years ${months} Months`;
  }

}
