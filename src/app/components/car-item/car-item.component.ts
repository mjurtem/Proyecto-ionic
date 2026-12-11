import { Component, Input, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { GestureController, Gesture } from '@ionic/angular';
import { Coches } from '../../interfaces/coches';
// 1. Importamos los componentes de Ionic que usaremos en el HTML
import { IonCard, IonItem, IonCheckbox, IonLabel, IonButton, IonList, IonIcon } from '@ionic/angular';
// 2. Importamos CommonModule para poder usar directivas como [class.tachado]
import { CommonModule } from '@angular/common';

@Component
({
  selector: 'app-car-item',
  templateUrl: './car-item.component.html',
  styleUrls: ['./car-item.component.scss'],
  standalone: true,
  // 3. Registramos los módulos y componentes en el array 'imports'
  imports: [CommonModule, IonCard, IonItem, IonLabel, IonButton, IonList, IonIcon]
})
export class CarItemComponent 
{

  @Input() coche!: Coches;
  @ViewChild('tarjetaCoche', { read: ElementRef }) tarjetaCoche!: ElementRef;

  // 3. Inyectamos el GestureController
  constructor(private gestureCtrl: GestureController) { }

  // 4. Este método se ejecuta cuando la vista ya está lista
  ngAfterViewInit() {
    // 5. Creamos el gesto
    const gesture: Gesture = this.gestureCtrl.create({
      el: this.tarjetaCoche.nativeElement, // El elemento al que se aplica el gesto
      gestureName: 'swipe-delete',
      threshold: 15, // Mínimo de píxeles para que el gesto empiece
      onMove: ev => {
        // Mueve la tarjeta horizontalmente siguiendo el dedo del usuario
        // Solo permitimos mover hacia la izquierda (valor negativo)
        if (ev.deltaX < 0) {
          this.tarjetaCoche.nativeElement.style.transform = `translateX(${ev.deltaX}px)`;
        }
      },
      onEnd: ev => {
        // Al levantar el dedo, decidimos qué hacer
        const swipeThreshold = this.tarjetaCoche.nativeElement.offsetWidth * 0.4; // 40% del ancho

        if (Math.abs(ev.deltaX) > swipeThreshold) {
          // Si se ha deslizado lo suficiente, lo movemos fuera de la pantalla
          this.tarjetaCoche.nativeElement.style.transform = `translateX(-100%)`;
          console.log(`¡Eliminar coche ${this.coche.id}!`);
          // Aquí iría la lógica para eliminar el coche de verdad
        } else {
          // Si no, devolvemos la tarjeta a su posición original con una animación
          this.tarjetaCoche.nativeElement.style.transition = '.2s ease-out';
          this.tarjetaCoche.nativeElement.style.transform = `translateX(0px)`;
        }
      },
    });

    // 6. Activamos el gesto
    gesture.enable(true);
  }

  mostrarDetalles() 
  {
    console.log('Datos del coche:', this.coche);
  }
}