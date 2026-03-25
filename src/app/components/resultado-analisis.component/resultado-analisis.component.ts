import { CommonModule, DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input , Pipe, signal, OnInit, inject } from '@angular/core';
import {  ResultadoAnalisis } from 'src/app/interfaces/analisPDF.interface';
import { EmaEntidad } from 'src/app/interfaces/EMA.interface';
import { EMAService } from 'src/app/services/EMA.service';
import { ResultadosAcreditacionComponent } from "../resultados-acreditacion.component/resultados-acreditacion.component";


@Component({
  selector: 'app-resultado-analisis',
  imports: [CommonModule, DecimalPipe, ResultadosAcreditacionComponent],
  templateUrl: './resultado-analisis.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResultadoAnalisisComponent implements OnInit {
  resultado = input.required<ResultadoAnalisis>();
  registrosEMA = signal<EmaEntidad[]>([]);
  verRegistrosEMA = signal<boolean>(false);

  private emaServices = inject(EMAService);
 
  seccionActiva = signal<string | null>(null);
  filtroCumple = signal<'todos' | 'cumple' | 'no_cumple'>('todos');
 
  filtrosCumple: { valor: 'todos' | 'cumple' | 'no_cumple'; label: string; activeClass: string }[] = [
    { valor: 'todos', label: 'Todos', activeClass: 'bg-slate-700 border-slate-600 text-white' },
    { valor: 'cumple', label: '✓ Cumple', activeClass: 'bg-emerald-50 border-emerald-400 text-emerald-700' },
    { valor: 'no_cumple', label: '✗ No cumple', activeClass: 'bg-rose-50 border-rose-400 text-rose-600' },
  ];
 
  seccionesUnicas = computed(() =>
    [...new Set(this.resultado().requisitos.map((r) => r.seccion))]
  );
 
  requisitosFiltrados = computed(() => {
    let lista = this.resultado().requisitos;
    if (this.seccionActiva()) {
      lista = lista.filter((r) => r.seccion === this.seccionActiva());
    }
    if (this.filtroCumple() === 'cumple') lista = lista.filter((r) => r.cumple);
    if (this.filtroCumple() === 'no_cumple') lista = lista.filter((r) => !r.cumple);
    return lista;
  });
 
  cumplimientoBadgeClass = computed(() => {
    const p = this.resultado().estadisticas.porcentaje_cumplimiento;
    if (p >= 75) return 'border-emerald-500 text-emerald-600';
    if (p >= 40) return 'border-amber-400 text-amber-600';
    return 'border-rose-400 text-rose-600';
  });
 
  barraColorClass = computed(() => {
    const p = this.resultado().estadisticas.porcentaje_cumplimiento;
    if (p >= 75) return 'bg-emerald-500';
    if (p >= 40) return 'bg-amber-400';
    return 'bg-rose-400';
  });
 
  confianzaColorClass(valor: number): string {
    if (valor >= 0.75) return 'text-emerald-600';
    if (valor >= 0.4) return 'text-amber-500';
    return 'text-rose-500';
  }

  ngOnInit(): void {
    this.buscarAcreditacionEMA(this.resultado().analisis_documento.nombre_depurado);
  }


    buscarAcreditacionEMA(term: string){
    this.emaServices.searchAllByRazonSocial(term).subscribe({
          next: (res: EmaEntidad[]) => {
            console.log(res);
            this.registrosEMA.set(res);
          },
          error: () => {
            console.error('Error al buscar acreditación EMA');
          }
        });
  }
}
