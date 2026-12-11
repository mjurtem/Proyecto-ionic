import { Component, OnInit } from '@angular/core';
import { ModalController, IonItem, IonList, IonInput, IonToggle} from '@ionic/angular';
import { Coches } from '../../interfaces/coches';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-agregar-coche-modal',
  templateUrl: './agregar-coche-modal.component.html',
  styleUrls: ['./agregar-coche-modal.component.scss'],
  standalone: true,
  imports: [IonItem, IonList, IonInput, IonToggle],
})
export class AgregarCocheModalComponent  
{
  constructor(private modalController: ModalController) { }

  cerrar() {
    // Cerramos devolviendo un dato
    this.modalController.dismiss({ leido: true }, 'confirm');
  }
}
