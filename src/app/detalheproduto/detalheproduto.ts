import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detalheproduto.html'
})
export class Detalheproduto implements OnInit {
  funko: any;

  constructor(private router: Router) {
    // Pegando os dados enviados pela Vitrine
    const navegacao = this.router.getCurrentNavigation();
    this.funko = navegacao?.extras.state?.['info'];
  }

  ngOnInit() {
    // Se a pessoa entrar direto no link sem clicar na vitrine,
    // a gente redireciona de volta para não dar erro
    if (!this.funko) {
      this.router.navigate(['/vitrine']);
    }
  }
}
