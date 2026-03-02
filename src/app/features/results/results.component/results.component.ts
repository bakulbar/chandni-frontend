import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FlightViewModel } from '../../../models/flight-view-model';

@Component({
  selector: 'app-results',
  standalone: true,                         // ✅ REQUIRED
  imports: [CommonModule],
  templateUrl: './results.component.html',
  styleUrls: ['./results.component.scss'],  // ✅ FIXED
})
export class ResultsComponent {

  flights: FlightViewModel[] = [];

  constructor() {
    const state = history.state;
    if (state && state.flights) {
      this.flights = state.flights;
    }
  }
}