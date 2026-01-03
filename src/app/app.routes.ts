import { Routes } from '@angular/router';

import { LivroListaComponent } from './livro-lista/livro-lista.component';
import { LivroDadosComponent } from './livro-dados/livro-dados.component';
import { HomeComponent } from './home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'livros', component: LivroListaComponent },
  { path: 'dados', component: LivroDadosComponent }
];
