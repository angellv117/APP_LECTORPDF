import { Injectable } from '@angular/core';
import { signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UiToggleTsService {
 // signal global para el sidebar
 sideMenuOpen = signal(false);

 toggleSideMenu() {
   this.sideMenuOpen.set(!this.sideMenuOpen());
 }

 closeSideMenu() {
   this.sideMenuOpen.set(false);
 }
}
