import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from "@angular/common";
import { Travels } from '../../interfaces/travels';

@Component({
  selector: 'app-viagens-item-componente',
  imports: [CommonModule],
  templateUrl: './viagens-item-componente.html',
  styleUrl: './viagens-item-componente.css',
})
export class ViagensItemComponente {
  selecionou: boolean = false;
  @Input() viagem!: Travels;
  @Output() viagemSelecionada = new EventEmitter<Travels>();
  @Output() tipoOperacao = new EventEmitter();

  excluirViagem(travelsX: Travels) {
    this.viagemSelecionada.emit(travelsX);
    this.tipoOperacao.emit('EXCLUIR');
  }

  alterarViagem(TravelsS: Travels) {
    if(this.selecionou) {
      this.viagemSelecionada.emit();
      this.tipoOperacao.emit('');
      this.selecionou = false;
    } else {
      this.viagemSelecionada.emit(TravelsS);
      this.tipoOperacao.emit('ALTERAR');
      this.selecionou = true;
    }
  }
}
