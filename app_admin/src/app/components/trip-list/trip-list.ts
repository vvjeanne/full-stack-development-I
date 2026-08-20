import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Trip } from '../../models/trip';
import { TripService } from '../../services/trip';
import { TripCard } from '../trip-card/trip-card';

@Component({
  selector: 'app-trip-list',
  standalone: true,
  imports: [TripCard, RouterLink],
  templateUrl: './trip-list.html',
  styleUrl: './trip-list.css'
})
export class TripList implements OnInit {

  trips: Trip[] = [];

  constructor(
    private tripService: TripService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('TripList initialized');

    this.tripService.getTrips().subscribe({
      next: (data) => {
        console.log('Trips received:', data);
        this.trips = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('ERROR loading trips:', err);
      }
    });
  }
}