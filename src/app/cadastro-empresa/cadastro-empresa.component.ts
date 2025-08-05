import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cadastro-empresa',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cadastro-empresa.component.html',
  styleUrls: ['./cadastro-empresa.component.css']
})
export class CadastroEmpresaComponent {
  // Variáveis para os textos da interface
  title = 'MARGEM POSITIVA';
  welcomeMessage = 'BEM-VINDO';
  subtitle = 'Cadastre as informações da sua Empresa';
  emailLabel = 'E-mail de contato';
  phoneLabel = 'Telefone de contato';
  cnpjLabel = 'CNPJ';
  passwordLabel = 'Senha';
  confirmPasswordLabel = 'Repita a senha';
  buttonText = 'CADASTRAR E ACESSAR';
}