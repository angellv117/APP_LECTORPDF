import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideMenuComponent } from "../../components/side-menu/side-menu.component";
import { NavbarComponent } from "../../components/navbar/navbar.component";

@Component({
  selector: 'dashboard-page',
  imports: [RouterOutlet, SideMenuComponent, NavbarComponent],
  templateUrl: './dashboard-page.component.html',
})
export default class DashboardPageComponent { }
