import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Trip } from '../../models/trip';
import { TripService } from '../../services/trip';

@Component({
  selector: 'app-trip-add',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './trip-add.html',
  styleUrl: './trip-add.css'
})
export class TripAdd {

  trip: Trip = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: ''
  };

  constructor(
    private tripService: TripService,
    private router: Router
  ) {}

  saveTrip(): void {
    this.tripService.addTrip(this.trip).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Error adding trip:', err);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}