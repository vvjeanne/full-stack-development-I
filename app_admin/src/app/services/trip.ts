import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Trip } from '../models/trip';

@Injectable({
  providedIn: 'root'
})
export class TripService {

  private apiUrl = 'http://localhost:3000/api/trips';

  constructor(private http: HttpClient) {}

  // Create authorization headers using the stored JWT
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  // GET: retrieve all trips
  getTrips(): Observable<Trip[]> {
    return this.http.get<Trip[]>(this.apiUrl);
  }

  // GET: retrieve one trip by code
  getTrip(code: string): Observable<Trip> {
    return this.http.get<Trip>(`${this.apiUrl}/${code}`);
  }

  // POST: add a new trip
  addTrip(trip: Trip): Observable<Trip> {
    return this.http.post<Trip>(
      this.apiUrl,
      trip,
      { headers: this.getAuthHeaders() }
    );
  }

  // PUT: update an existing trip
  updateTrip(code: string, trip: Trip): Observable<Trip> {
    return this.http.put<Trip>(
      `${this.apiUrl}/${code}`,
      trip,
      { headers: this.getAuthHeaders() }
    );
  }

  // DELETE: delete a trip
  deleteTrip(code: string): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/${code}`,
      { headers: this.getAuthHeaders() }
    );
  }
}