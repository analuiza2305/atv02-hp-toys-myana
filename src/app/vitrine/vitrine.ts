import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vitrine.html',
  styleUrls: ['./vitrine.css']
})
export class Vitrine {
  listaFunkos = [
    { id: 1, nome: 'Harry Potter', preco: 149.90, foto: 'harry.jpg.jpeg', desc: 'O menino que sobreviveu, com sua coruja Edwiges.' },
    { id: 2, nome: 'Hermione Granger', preco: 159.90, foto: 'hermione.jpg.jpeg', desc: 'A bruxa mais brilhante de sua geração.' },
    { id: 3, nome: 'Rony Weasley', preco: 139.90, foto: 'wesley.jpg.jpeg', desc: 'O melhor amigo leal com sua varinha remendada.' },
    { id: 4, nome: 'Draco Malfoy', preco: 169.90, foto: 'draco.jpg.jpeg', desc: 'O herdeiro da Sonserina em seu traje de gala.' },
    { id: 5, nome: 'Alvo Dumbledore', preco: 189.90, foto: 'dumbledore.jpg.jpeg', desc: 'O maior diretor que Hogwarts já teve.' },
    { id: 6, nome: 'Rúbeo Hagrid', preco: 229.90, foto: 'hagrid.jpg.jpeg', desc: 'O guardião das chaves, em versão gigante!' }
  ];

  constructor(private router: Router) {}

  verDetalhes(produto: any) {
    // Passamos o objeto inteiro para a rota (usando o state)
    this.router.navigate(['/detalheproduto'], { state: { info: produto } });
  }
}
