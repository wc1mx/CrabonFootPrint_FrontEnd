import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { NavbarComponent } from '../../shared/navbar/navbar.component';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css']
})
export class HistoryComponent implements OnInit {
  history: any[] = [];
  loading = true;
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.fetchHistory();
  }

  fetchHistory(page: number = 0, size: number = 10) {
    this.loading = true;
    this.http.get<any>(`http://localhost:8080/api/calculations/history?page=${page}&size=${size}`)
      .subscribe({
        next: (res) => {
          // Map backend response to frontend-friendly structure
          this.history = res.content.map((calc: any) => ({
            id: calc.id,
            totalEmissions: calc.totalEmissions,
            createdAt: calc.createdAt, // correct field
            activities: calc.activities.map((act: any) => ({
              activityName: act.activityName, // correct field
              quantity: act.quantity,
              unit: act.unit,
              emissions: act.emissions
            }))
          }));
          this.loading = false;
        },
        error: () => {
          this.error = 'Failed to load history';
          this.loading = false;
        }
      });
  }
}
