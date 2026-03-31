import { Routes } from "@angular/router";
import { Cadastro } from "./cadastro/cadastro";
import { Detalheproduto } from "./detalheproduto/detalheproduto";
import { Vitrine } from "./vitrine/vitrine";

export const routes: Routes = [
  // Define qual página abre primeiro (ex: Vitrine)
  { path: "", redirectTo: "vitrine", pathMatch: "full" }, // o patchmath full é obrigatorio para todas as rotas vazias no angular, ele vai ser responsavel por direcionar para o caminho correto

  // Rotas únicas e limpas (sempre em minúsculo)
  { path: "cadastro", component: Cadastro },
  { path: "detalheproduto", component: Detalheproduto },
  { path: "vitrine", component: Vitrine }
];
