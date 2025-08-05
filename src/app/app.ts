import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CadastroEmpresaComponent } from './cadastro-empresa/cadastro-empresa.component'; // 👈 1. IMPORTE AQUI

@Component({
  selector: 'app-root',
  standalone: true, // Garanta que 'standalone' seja 'true'
  imports: [
    RouterOutlet,
    CadastroEmpresaComponent // 👈 2. ADICIONE AQUI
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AngularProjeto');
}