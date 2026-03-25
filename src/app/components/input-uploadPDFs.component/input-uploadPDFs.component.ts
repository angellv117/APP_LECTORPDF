import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { AnalisisDocumento, ResultadoAnalisis } from 'src/app/interfaces/analisPDF.interface';
import { GeminiServices } from 'src/app/services/gemini.service';
import { ResultadoAnalisisComponent } from "../resultado-analisis.component/resultado-analisis.component";
import { CargandoComponent } from 'src/app/shared/cargando/cargando.component';
import { EmaEntidad } from 'src/app/interfaces/EMA.interface';
import { EMAService } from 'src/app/services/EMA.service';

@Component({
  selector: 'app-input-upload-pdfs',
  imports: [CommonModule, FormsModule, ResultadoAnalisisComponent, CargandoComponent],
  templateUrl: './input-uploadPDFs.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputUploadPDFsComponent {

  documentos: {
    file: File;
    nombre: string;
    tipoCertificado: string;
  }[] = [];

  resultados = signal<ResultadoAnalisis[]>([]);
  cargando = signal(false);
  dragging = signal(false);

  private geminiService = inject(GeminiServices)
  private emaServices = inject(EMAService)  


  tiposCertificado = [
    'Certificado de calibración',
    'informe a la evaluacion de la conformidad',
  ];



  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (!input.files) return;

    Array.from(input.files).forEach(file => {
      if (file.type === 'application/pdf') {
        this.documentos.push({
          file: file,
          nombre: file.name.replace('.pdf', ''),
          tipoCertificado: this.tiposCertificado[0]
        });
      }
    });

    // reset input para poder volver a seleccionar el mismo archivo
    input.value = '';
  }
  onDragOver(event: DragEvent) {
    event.preventDefault();
    this.dragging.set(true);
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    this.dragging.set(false);
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    this.dragging.set(false);

    if (event.dataTransfer?.files) {
      Array.from(event.dataTransfer.files).forEach(file => {
        if (file.type === 'application/pdf') {
          this.documentos.push({
            file: file,
            nombre: file.name.replace('.pdf', ''),
            tipoCertificado: this.tiposCertificado[0]
          });
        }
      });
    }
  }

  eliminar(index: number) {
    this.documentos.splice(index, 1);
  }

  enviar() {
    this.resultados.set([])

    if (!this.documentos.length) return;

    const formData = new FormData();

    this.documentos.forEach((doc, index) => {
      formData.append(`documentos[${index}].File`, doc.file);
      formData.append(`documentos[${index}].Nombre`, doc.nombre);
      formData.append(`documentos[${index}].TipoCertificado`, doc.tipoCertificado);
    });

    this.cargando.set(true);

    this.geminiService.analizarDocumentos(formData).subscribe({
      next: (res: ResultadoAnalisis[]) => {
        this.resultados.set(res);
        this.cargando.set(false);
      },
      error: () => {
        this.cargando.set(false);
      }
    });
  }

}
