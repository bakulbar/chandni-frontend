import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FlightService } from '../../../core/services/flight.service';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss'],
})
export class SearchComponent {

  form!: FormGroup;
  loading = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private flightService: FlightService
  ) {
    this.form = this.fb.group({
      from: ['', Validators.required],
      to: ['', Validators.required],
      departureDate: ['', Validators.required],
      adults: [1, [Validators.required, Validators.min(1)]],
      children: [0],
      infants: [0]
    });
  }

  onSubmit() {
    this.error = null;

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (this.form.value.from === this.form.value.to) {
      this.error = 'Origin and destination cannot be the same.';
      return;
    }

    const totalPassengers =
      (this.form.value.adults || 0) +
      (this.form.value.children || 0) +
      (this.form.value.infants || 0);

    if (totalPassengers < 1) {
      this.error = 'At least one passenger is required.';
      return;
    }

    this.loading = true;

    const requestBody = {
      adultCount: this.form.value.adults,
      childCount: this.form.value.children,
      infantCount: this.form.value.infants,
      segments: [
        {
          origin: this.form.value.from,
          destination: this.form.value.to,
          cabinClass: "Economy",
          departureTime: this.form.value.departureDate + "T00:00:00"
        }
      ]
    };

    // 🔥 Real API Call Here
    this.flightService.searchFlights(requestBody).subscribe({
      next: (flights) => {
        this.loading = false;

        this.router.navigate(['/results'], {
          state: { flights }
        });
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
        this.error = 'Failed to fetch flights. Please try again.';
      }
    });
  }
}