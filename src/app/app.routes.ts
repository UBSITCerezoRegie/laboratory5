import { Routes } from '@angular/router';
import { KantoGymLeader } from './kanto-gym-leader/kanto-gym-leader';
import { JohtoGymLeader } from './johto-gym-leader/johto-gym-leader';
import { Home } from './home/home';
export const routes: Routes = [
   {path: 'home', component: Home}, //landing page
  { path: 'kanto', component: KantoGymLeader }, // go to kanto
  { path: 'johto', component: JohtoGymLeader }, // johto
  { path: '', redirectTo: 'home', pathMatch:'full'} //deffault
];