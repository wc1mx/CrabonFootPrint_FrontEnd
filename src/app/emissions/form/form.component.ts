import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent {
  // Form data
  activities = [
    { activity: 'electricity_kWh', label: 'Electricity (kWh)', quantity: 0 },
    { activity: 'car_km', label: 'Car travel (km)', quantity: 0 },
    { activity: 'bus_km', label: 'Bus travel (km)', quantity: 0 },
    { activity: 'flight_km', label: 'Flights (km)', quantity: 0 },
    {activity: 'office_paper_kg',label: 'Office Paper (kg)', quantity: 0 },
    {activity: 'waste_recycling_kg',label: 'Waste recycling (kg)', quantity: 0 },
    {activity: 'plastic_packaging_kg',label: 'Plastic Packaging (kg)', quantity: 0 },
    {activity: 'natural_gas_m3',label: 'Natural Gas (m3)', quantity: 0 },
  ];

  // Results from backend
  totalEmissions: number | null = null;
  activityResults: any[] = [];
  loading = false;
  error = '';

  constructor(private http: HttpClient) {}

  submitForm() {
    this.error = '';

    // Only include activities with quantity > 0
    const requestActivities = this.activities
      .filter(a => Number(a.quantity) > 0)
      .map(a => ({ activity: a.activity, quantity: Number(a.quantity) }));

    if (requestActivities.length === 0) {
      this.error = 'Please enter at least one non-zero value';
      return; // stop submission
    }

    this.loading = true;

    const request = { activities: requestActivities };

    this.http.post<any>('http://localhost:8080/api/calculations/submit', request)
      .subscribe({
        next: (res) => {
          this.totalEmissions = res.totalEmissions;
          this.activityResults = res.activityResults;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Error submitting calculation';
          this.loading = false;
        }
      });
  }
}
