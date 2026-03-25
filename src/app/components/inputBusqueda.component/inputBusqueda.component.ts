import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-input-busqueda',
  imports: [FormsModule, CommonModule],
  templateUrl: './inputBusqueda.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputBusquedaComponent {

  /** Texto placeholder del input */
  placeholder = input<string>('Busqueda por razon social');
  isLoading = input<boolean>(false);


  /** Emite el término de búsqueda al hacer clic o presionar Enter */
  search = output<string>();

  query: string = '';
  lastSearch: string = '';

  onSearch(): void {
    const term = this.query.trim();
    if (!term) return;

    this.lastSearch = term;
    this.search.emit(term);
  }

  clearQuery(): void {
    this.query = '';
    this.lastSearch = '';
  }
}
