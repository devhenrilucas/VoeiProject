import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  imports: [],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage {

constructor (private router: Router) {}











  goToLogin() {
    return this.router.navigate(['/login']);
  }

  goToTravels() {
    return this.router.navigate(['/viagens']);
  }
}
