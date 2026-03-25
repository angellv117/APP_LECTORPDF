import { Injectable } from '@angular/core';
import { Ema, EmaEntidad } from '../interfaces/EMA.interface';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { forkJoin, map, Observable, tap } from 'rxjs';
import { environment } from '@environments/environment.development';

@Injectable({
  providedIn: 'root'
})
export class EMAService {
  private apiUrl = environment.apiEMA;
  private token = environment.token


  constructor(private http: HttpClient) { }

  searchAllByRazonSocial(query: string): Observable<EmaEntidad[]> {

    const headers = new HttpHeaders({
      Authorization: `Token ${this.token}`,
    });

    const params = new HttpParams()
      .set('offset', '0')
      .set('limit', '50')
      .set('q', `razonSocial__icontains:${query}`);

    const urls = [
      'search-calibracion',
      'search-ensayos',
      'search-unidades-inspeccion',
      'search-analisis-clinicos',
      'search-pea',
      'search-pmr',
      'search-bancos-sangre',
      'search-radiologia'
    ];

    const requests = urls.map(url =>
      this.http.get<Ema<EmaEntidad>>(
        `${this.apiUrl}/${url}/`,
        { headers, params }
      )
    );

    return forkJoin(requests).pipe(
      map(responses => responses.flatMap(r => r.results))
    );
  }

}
