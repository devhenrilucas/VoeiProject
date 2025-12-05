import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Travels } from '../../interfaces/travels';

@Component({
  selector: 'app-viagens-edit-componente',
  imports: [FormsModule, CommonModule],
  templateUrl: './viagens-edit-componente.html',
  styleUrl: './viagens-edit-componente.css',
})
export class ViagensEditComponente {
onFileSelect($event: Event) {
throw new Error('Method not implemented.');
}  
  @Input() viagemEscolhida!: Travels;
  @Output() viagemAlterada = new EventEmitter<Travels>();
  exibirFormAlterar: boolean = true;

  clicarBtn() {
    if(this.exibirFormAlterar) {
      this.exibirFormAlterar = false;
    } else {
      this.exibirFormAlterar = true;
    }
  }

  salvarViagem() {
    if(this.viagemEscolhida.titulo == " " || this.viagemEscolhida.pais == " " || this.viagemEscolhida.cidade == " " || this.viagemEscolhida.categoria == " " || this.viagemEscolhida.descricao == " " || this.viagemEscolhida.imagemUrl == " " || this.viagemEscolhida.precoPorPessoa == 0 || this.viagemEscolhida.duracaoDias == 0 || this.viagemEscolhida.avaliacao < 0 || this.viagemEscolhida.avaliacao > 5) {
      alert("Favor digitar todos os dados da viagem.");
      return
    }
    this.viagemAlterada.emit(this.viagemEscolhida);
    if(this.exibirFormAlterar) {
      this.exibirFormAlterar = false;
    } else {
      this.exibirFormAlterar = true;
    }
  }
}
