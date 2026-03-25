import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SideMenuOption } from './side-menu-interface';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { UiToggleTsService } from '../../services/ui.toggle.ts.service';

@Component({
  selector: 'side-menu-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-menu-options.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SideMenuOptionsComponent {

  ui = inject(UiToggleTsService);

  
  menuOption: SideMenuOption[] = [
    {
      label: 'Analizador PDF',
      route: '/dashboard/lectorPDF',
      icon: 'fa-solid fa-chart-line',
      subLabel: 'Analisa certificados con IA',
    },
    {
      label: 'Labs Acreditados',
      route: '/dashboard/laboratoriosEMA',
      icon: 'fa-solid fa-chart-line',
      subLabel: 'Busca en la EMA labs acreditados',
    }
  ];
}
