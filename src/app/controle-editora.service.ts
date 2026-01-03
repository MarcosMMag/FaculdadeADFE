import { Injectable } from '@angular/core';
import { Editora } from './editora';

@Injectable({
  providedIn: 'root'
})
export class ControleEditoraService {
  editoras: Editora[] = [
    { codEditora: 1, nome: 'Pearson' },
    { codEditora: 2, nome: 'OReilly' },
    { codEditora: 3, nome: 'Alta Books' },
    { codEditora: 4, nome: 'Bert Bates' },
    { codEditora: 5, nome: 'Kathy Sierra' },
    { codEditora: 6, nome: 'Paul Deitel' },
    { codEditora: 7, nome: 'Harvey Deitel' }
  ];

  getEditoras(): Editora[] {
    return this.editoras;
  }

  getNomeEditora(codEditora: number): string {
    return this.editoras.filter(e => e.codEditora === codEditora)[0]?.nome;
  }
}


