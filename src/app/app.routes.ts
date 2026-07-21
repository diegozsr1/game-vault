import { Routes } from '@angular/router';
import { Home } from './components/pages/home/home';
import { Explore } from './components/pages/explore/explore';
import { GameView } from './components/pages/game-view/game-view';

export const routes: Routes = [

    {path: '', pathMatch: 'full', redirectTo: 'home'},
    {path: 'home', component: Home},
    {path: 'dashboard', component: Explore},
    {path: 'game/:id', component: GameView},
    {path: '**', redirectTo: 'home'}

];
