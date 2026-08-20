import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Trip } from '../../models/trip';
import { TripService } from '../../services/trip';

@Component({
  selector: 'app-trip-edit',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './trip-edit.html',
  styleUrl: './trip-edit.css'
})
export class TripEdit implements OnInit {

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
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const code = this.route.snapshot.paramMap.get('code');

    if (code) {
      this.tripService.getTrip(code).subscribe({
        next: (data) => {
          console.log('Trip loaded:', data);

          this.trip = data;

          if (this.trip.start) {
            this.trip.start = this.trip.start.substring(0, 10);
          }

          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Error loading trip:', err);
        }
      });
    }
  }

  saveTrip(): void {
    this.tripService.updateTrip(this.trip.code, this.trip).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Error updating trip:', err);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}