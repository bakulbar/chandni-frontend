import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { FlightViewModel } from '../../models/flight-view-model';


@Injectable({ providedIn: 'root' })
export class FlightService {

  constructor(private http: HttpClient) { }

  // searchFlights(request: any): Observable<FlightViewModel[]> {
  //   return this.http.post<any>(
  //     '/api/flights/search',
  //     request
  //   ).pipe(
  //     map(res => this.mapToViewModel(res))
  //   );
  // }

  searchFlights(request: any): Observable<FlightViewModel[]> {
    return this.http.post<any>(
      'https://prodapi.chandnionline.travel/api/v1/air-shopping/search',
      request,
      {
        headers: {
          apikey: 'RjMyRDI3Qjc1RDQxQzFDODJEOTgyNjA0QjQ1QTBGREIzRkU5NzVEMjEzODk1QTNCNUYxMzc4MEQ4MDZCRDhFRTNDODkzRjc2NEU0NUIzRUE3MENE'
        }
      }
    ).pipe(
      map(res => this.mapToViewModel(res))
    );
  }

  

  private mapToViewModel(response: any): FlightViewModel[] {

    const offers = response?.data?.offers || [];

    return offers.map((offer: any) => {

      const segment = offer?.segments?.[0] || {};
      const pricing = offer?.pricing || {};

      return {
        airline: segment?.airlineName || 'N/A',
        flightNumber: segment?.flightNumber || 'N/A',
        origin: segment?.origin || '',
        destination: segment?.destination || '',
        departureTime: segment?.departureTime || '',
        arrivalTime: segment?.arrivalTime || '',
        duration: segment?.duration || '',
        totalPrice: pricing?.totalAmount || 0,
        baggage: offer?.baggage?.allowance || 'N/A',
        cabinClass: segment?.cabinClass || 'Economy'
      };
    });
  }
}