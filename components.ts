import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  public students = [
    { id: 1, name: 'გიორგი',  grades: [90, 85, 92],  active: true  }, [7]
    { id: 2, name: 'ნინო',     grades: [70, 65, 60],  active: true  }, [8]
    { id: 3, name: 'დავითი',  grades: [55, 48, 50],  active: false }, [9]
    { id: 4, name: 'მარიამი', grades: [98, 95, 100], active: true  }, [10]
    { id: 5, name: 'ლუკა',    grades: [],           active: true  }  [11]
  ];

  
  getAverage(grades: number[]): number {
    if (grades.length === 0) return 0; [11, 18]
    const sum = grades.reduce((a, b) => a + b, 0);
    return sum / grades.length;
  }
  
  get totalAverage(): number {
    const activeGrades = this.students
      .map(s => this.getAverage())
      .filter(avg => avg > 0);
    return activeGrades.reduce((a, b) => a + b, 0) / activeGrades.length;
  }

  
  getGrade(avg: number): string {
    if (avg >= 90) return 'A';
    if (avg >= 80) return 'B';
    if (avg >= 70) return 'C';
    return 'F';
  }
}