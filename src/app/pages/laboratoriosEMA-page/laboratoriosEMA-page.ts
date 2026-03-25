import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { EmaEntidad } from 'src/app/interfaces/EMA.interface';
import { EMAService } from 'src/app/services/EMA.service';
import { InputBusquedaComponent } from "src/app/components/inputBusqueda.component/inputBusqueda.component";
import { AcreditacionEncabezadoComponent } from "src/app/components/acreditacionEncabezado.component/acreditacionEncabezado.component";
import { ResultadoAnalisisComponent } from "src/app/components/resultado-analisis.component/resultado-analisis.component";
import { ResultadosAcreditacionComponent } from "src/app/components/resultados-acreditacion.component/resultados-acreditacion.component";

@Component({
  selector: 'app-laboratorios-ema-page',
  imports: [InputBusquedaComponent, AcreditacionEncabezadoComponent, ResultadosAcreditacionComponent],
  templateUrl: './laboratoriosEMA-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class LaboratoriosEMAPage {
  private emaServices = inject(EMAService)

  resultados = signal<EmaEntidad[]>([])
  cargando = signal<boolean>(false)



  buscarAcreditacionEMA(term: string){
    this.emaServices.searchAllByRazonSocial(term).subscribe({
          next: (res: EmaEntidad[]) => {
            console.log(res);
            this.resultados.set(res);
            this.cargando.set(false);
          },
          error: () => {
            this.cargando.set(false);
          }
        });
  }
 }
