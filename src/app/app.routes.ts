import { Routes } from '@angular/router';
import { Register } from './pages/register/register';
import { Login } from './pages/login/login';
import { VoucherComponent } from './pages/voucher/voucher';
import { MinhasReservasComponent } from './pages/minhas-reservas/minhas-reservas';
import { ReservaFormComponent } from './pages/reserva-form/reserva-form';
import { LandingPage } from './pages/landing-page/landing-page';
import { Viagens } from './pages/viagens/viagens/viagens';
import { Crud } from './pages/crud/crud';

export const routes: Routes = [

    {
        path: 'register',
        component: Register
    },
    {
        path: 'login',
        component: Login
    },
    { 
        path: 'minhas-reservas', 
        component: MinhasReservasComponent },
    { 
        path: 'voucher/:id', 
        component: VoucherComponent },
    { 
        path: 'reservar/:tripId', 
        component: ReservaFormComponent },
    {
        path: '',
        component: LandingPage
    },
    {
        path: 'viagens',
        component: Viagens
    },
    {
        path: 'crud',
        component: Crud
    }

];
