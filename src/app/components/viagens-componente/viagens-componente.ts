import { Component, OnInit } from '@angular/core';
import { Travels } from '../../interfaces/travels';
import { TravelsService } from '../../services/travels/travels-service';
import { ViagensItemComponente } from '../viagens-item-componente/viagens-item-componente';
import { ViagensAddComponente } from '../viagens-add-componente/viagens-add-componente';
import { ViagensEditComponente } from "../viagens-edit-componente/viagens-edit-componente";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-viagens-componente',
  imports: [ViagensItemComponente, ViagensAddComponente, ViagensEditComponente, CommonModule],
  templateUrl: './viagens-componente.html',
  styleUrl: './viagens-componente.css',
})
export class ViagensComponente implements OnInit {
  viagens: Travels[] = [];
  viagemSelecionada!: Travels;
  tipoOperacao!: string;

  constructor(private travelsServico: TravelsService) {}

  ngOnInit(): void {
    this.travelsServico.getViagens().subscribe((dado) => {
      this.viagens = dado;
      console.log(this.viagens);
    });
  }

  deletarViagem(travels: Travels) {
    this.travelsServico.deletarViagens(travels).subscribe(() => (this.viagens = this.viagens.filter((viage) => viage.id != travels.id)));
  }

  incluirViagem(viagem: Travels) {
    this.travelsServico.incluirViagens(viagem).subscribe((viagem) => {
      this.viagens.push(viagem);
    })
  }

  receberViagemAlterada(travels: Travels) {
    this.travelsServico.alterarViagens(travels).subscribe()
  }

  receberTipoOperacao(tipo_Op: string) {
    this.tipoOperacao = tipo_Op;
    if(tipo_Op == 'EXCLUIR') {
      this.deletarViagem(this.viagemSelecionada);
    }
  }

  receberViagemSelecionada(travels: Travels) {
    this.viagemSelecionada = travels;
  }
}
