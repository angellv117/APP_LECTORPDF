import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UiToggleTsService } from '../../services/ui.toggle.ts.service';

@Component({
  selector: 'navbar-component',
  imports: [],
  templateUrl: './navbar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarComponent {
  constructor(public ui: UiToggleTsService) {}
 }
