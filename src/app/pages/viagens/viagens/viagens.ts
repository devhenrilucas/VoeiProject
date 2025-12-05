import { Component } from '@angular/core';
import { Travels } from '../../../interfaces/travels';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TravelsService } from '../../../services/travels/travels-service';


@Component({
  selector: 'app-viagens',
  imports: [DecimalPipe, FormsModule, CommonModule],
  templateUrl: './viagens.html',
  styleUrl: './viagens.css',
})
export class Viagens {

  constructor(private travelsSerivce: TravelsService) { }

  viagensExibidas: Travels[] = [
    {
      "titulo": "Ilhas Maldivas Paradise",
      "pais": "Maldivas",
      "cidade": "Malé",
      "categoria": "Praia",
      "descricao": "Resort sobre o mar cristalino, ideal para lua de mel e descanso.",
      "imagemUrl": "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg",
      "precoPorPessoa": 8500,
      "duracaoDias": 7,
      "avaliacao": 4.9,
      "tag": "Praia"
    },
  ];
  travels: Travels[] = [];
  termoBusca: string = '';

  ngOnInit(): void {
    this.travelsSerivce.getViagens().subscribe({
      next: (data) => {
        this.travels = data;
        this.viagensExibidas = data;
      },
      error: (err) => {
        console.error('Erro ao carregar viagens:', err);
      }
    });
  }

  buscarViagens(): void {
    const termo = this.termoBusca.toLowerCase().trim();

    if (!termo) {
      this.viagensExibidas = this.travels;
      return;
    }

    this.viagensExibidas = this.travels.filter(viagem =>
      viagem.cidade.toLowerCase().includes(termo)
    );

    this.viagensExibidas = this.travels.filter(viagem =>
      viagem.cidade.toLowerCase().includes(termo)
    );
  }

  trackById(index: number, item: Travels): number | undefined {
    return item.id;
  }
}





