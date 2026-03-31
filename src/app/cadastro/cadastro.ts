import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; // <-- OBRIGATÓRIO PARA USAR ngModel

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [FormsModule], // <-- NÃO ESQUEÇA DE COLOCAR AQUI
  templateUrl: './cadastro.html',
  styleUrls: ['./cadastro.css']
})
export class Cadastro {
  // Criando o objeto exatamente como você sugeriu
  obj: any = {
    codigo: null,
    nome: '',
    casa: 'Grifinória'
  };

  cadastrar() {
    console.log("Dados capturados via ngModel:", this.obj);

    // Simulando o envio para aparecer no Network (F12)
    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      body: JSON.stringify(this.obj),
      headers: { 'Content-type': 'application/json' }
    })
    .then(response => response.json())
    .then(json => {
      alert(`Bruxo ${this.obj.nome} cadastrado com o código ${this.obj.codigo}!`);
      console.log('Resposta do Servidor (Network):', json);
    });
  }
}
