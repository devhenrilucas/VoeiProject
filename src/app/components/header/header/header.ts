import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  constructor(private Router: Router) {}


  goToLogin() {
    return this.Router.navigate(['/login']);
  }

  goToReservas() {
    return this.Router.navigate(['/minhas-reservas']);
  }

  goToTravels() {
    return this.Router.navigate(['/viagens']);
  }

  goToCrud() {
    return this.Router.navigate(['/crud']);
  }
}
