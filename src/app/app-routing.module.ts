import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MovieComponent } from './component/movie/movie.component';
import { MovieFormComponent } from './component/movie-form/movie-form.component';
import { MovieSingleCardComponent } from './component/movie-single-card/movie-single-card.component';

const routes: Routes = [

  {
    path: '',
    component: MovieComponent
  },
  {
    path: 'movie',
    redirectTo: '',
    pathMatch: 'full'
  },
  {
    path: 'movie/add',
    component: MovieFormComponent
  },
  {
    path: 'movie/:movieId',
    component: MovieSingleCardComponent
  },
  {
    path: 'movie/:movieId/edit',
    component: MovieFormComponent
  },
  {
    path: '**',
    redirectTo: ''
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
