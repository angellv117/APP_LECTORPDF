import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { AnalisisDocumento, ResultadoAnalisis } from '../interfaces/analisPDF.interface';
import { environment } from '../../environments/environment.development';
import { ResultadoAnalisisComponent } from '../components/resultado-analisis.component/resultado-analisis.component';

@Injectable({
  providedIn: 'root'
})
export class GeminiServices {
  private apiUrl = environment.api;

  constructor(private http: HttpClient) { }

  analizarDocumentos(formData: FormData): Observable<ResultadoAnalisis[]> {
    return this.http.post<ResultadoAnalisis[]>(
      `${this.apiUrl}/Gemini/analizarBinarios`,
      formData
    ).pipe(
      tap((resultados: ResultadoAnalisis[]) => {
        resultados.forEach(r => {

          // total de requisitos
          r.estadisticas.total_requisitos = r.requisitos.length;

          // contar los que cumplen
          r.estadisticas.requisitos_cumple = r.requisitos.reduce(
            (acc, req) => acc + (req.cumple ? 1 : 0),
            0
          );

          // no cumplen
          r.estadisticas.requisitos_no_cumple =
            r.estadisticas.total_requisitos - r.estadisticas.requisitos_cumple;

          // porcentaje
          r.estadisticas.porcentaje_cumplimiento =
            (r.estadisticas.requisitos_cumple / r.estadisticas.total_requisitos) * 100;
        });
      })
    );
  }
}

