import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonCard, IonIcon, IonButtons, IonCardContent, IonCardTitle, IonCardHeader, IonCol, IonRow, IonGrid, AlertController } from '@ionic/angular/standalone';

@Component({
  selector: 'app-productos',
  templateUrl: './productos.page.html',
  styleUrls: ['./productos.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton, IonCard, IonIcon, IonButtons, RouterModule, IonCardContent, IonCardTitle, IonCardHeader, IonCol, IonRow, IonGrid]
})
export class ProductosPage implements OnInit {

  constructor(private alertController: AlertController) { }

  ngOnInit() {
  }

  async comprarProducto(producto: string) {
    const alert = await this.alertController.create({
      header: 'Compra',
      message: `¿Quieres comprar ${producto}?`,
      buttons: ['Cancelar', 'Comprar']
    });

    await alert.present();
  }

}
