import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Travels } from '../../interfaces/travels';



@Component({
  selector: 'app-viagens-add-componente',
  imports: [FormsModule],
  templateUrl: './viagens-add-componente.html',
  styleUrl: './viagens-add-componente.css',
})
export class ViagensAddComponente {

@Output() viagemIncluida = new EventEmitter<Travels>

  nomeTitulo: string = '';
  pais: string = '';
  cidade: string = '';
  categoria: string = '';
  descricao: string = '';
  imagemUrl: string = '';
  precoPorPessoa: number = 0;
  duracaoDias: number = 0;
  avaliacao: number = 0;
  tag: string = '';
  selectedFile: File | null = null;
  previewUrl: string | ArrayBuffer | null = null;
  exibirFormEdicao: boolean = false;

  salvarViagem() {
    console.log(this.nomeTitulo, this.pais, this.cidade, this.categoria, this.descricao, this.imagemUrl, this.precoPorPessoa, this.duracaoDias, this.avaliacao, this.tag);

    if(this.nomeTitulo == " " || this.pais == " " || this.cidade == " " || this.categoria == " " || this.descricao == " " || this.imagemUrl == " " || this.precoPorPessoa == 0 || this.duracaoDias == 0 || this.avaliacao < 0 || this.avaliacao > 5) {
      console.log("Por favor, preencher todos os campos.")
      return
    }

    const novaViagem = {
      titulo: this.nomeTitulo,
      pais: this.pais,
      cidade: this.cidade,
      categoria: this.categoria,
      descricao: this.descricao,
      imagemUrl: this.imagemUrl,
      precoPorPessoa: this.precoPorPessoa,
      duracaoDias: this.duracaoDias,
      avaliacao: this.avaliacao,
      tag: this.tag,
    }

    this.viagemIncluida.emit(novaViagem);
    this.nomeTitulo = "";
    this.pais = "";
    this.cidade = "";
    this.categoria = "";
    this.descricao = "";
    this.imagemUrl = "";
    this.precoPorPessoa = 0;
    this.duracaoDias = 0;
    this.avaliacao = 0;
    this.tag = "";

  }
  
  onFileSelect(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  resizeImage(file: File, maxWidth: number, maxHeight: number) {
  const reader = new FileReader();
  
  reader.onload = (e: any) => {
    const img = new Image();
    img.src = e.target.result;
    
    img.onload = () => {
      const canvas = document.createElement('canvas');
      let width = img.width;
      let height = img.height;
      
      if (width > height) {
        if (width > maxWidth) {
          height = height * (maxWidth / width);
          width = maxWidth;
        }
      } else {
        if (height > maxHeight) {
          width = width * (maxHeight / height);
          height = maxHeight;
        }
      }
      
      canvas.width = width;
      canvas.height = height;
      
      const ctx = canvas.getContext('2d');
      ctx?.drawImage(img, 0, 0, width, height);
      
      canvas.toBlob((blob) => {
        if (blob) {
          this.selectedFile = new File([blob], file.name, { type: 'image/jpeg' });
          this.previewUrl = canvas.toDataURL('image/jpeg');
        }
      }, 'image/jpeg', 0.8); // 0.8 = 80% de qualidade
    };
  };
  
  reader.readAsDataURL(file);
}

clicarBtn() {
  if(this.exibirFormEdicao) {
    this.exibirFormEdicao = false;
  } else {
    this.exibirFormEdicao = true;
  }
}
}
