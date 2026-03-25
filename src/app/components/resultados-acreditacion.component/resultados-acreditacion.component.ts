import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmaEntidad } from 'src/app/interfaces/EMA.interface';

@Component({
  selector: 'app-resultados-acreditacion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './resultados-acreditacion.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ResultadosAcreditacionComponent {
  entidades=  input<EmaEntidad[]>([]);

  /**
   * Devuelve las clases Tailwind del badge de estatus
   * según el texto recibido.
   */
  getStatusClass(status: string): string {
    const s = status.toLowerCase();

    if (s.includes('acreditado') || s.includes('acreditado'))
      return 'bg-emerald-100 text-emerald-700';

    if (s.includes('suspendid'))
      return 'bg-amber-100 text-amber-700';

    if (s.includes('cancel') || s.includes('revocad'))
      return 'bg-red-100 text-red-700';

    if (s.includes('vencid') || s.includes('expirad'))
      return 'bg-orange-100 text-orange-700';

    return 'bg-slate-100 text-slate-600';
  }
}