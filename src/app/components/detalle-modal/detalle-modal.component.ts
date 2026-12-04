import { Component, Input  } from '@angular/core';
import { ModalController, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent } from '@ionic/angular';

@Component({
  selector: 'app-detalle-modal',
  templateUrl: './detalle-modal.component.html',
  styleUrls: ['./detalle-modal.component.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent],
})

export class DetalleModalComponent {
  @Input() mensaje: string = ''; // Dato que recibimos

  constructor(private modalController: ModalController) {}

  cerrar() {
    // Cerramos devolviendo un dato
    this.modalController.dismiss({ leido: true }, 'confirm');
  }
}
