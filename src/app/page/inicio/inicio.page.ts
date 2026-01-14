import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCardContent, IonCardTitle, IonIcon, IonCard, IonCol, IonCardHeader, IonRow, IonGrid, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-inicio',
  templateUrl: './inicio.page.html',
  styleUrls: ['./inicio.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonCardContent, IonCardTitle, IonIcon, IonCard, IonCol, IonCardHeader, IonRow, IonGrid, IonButton, RouterModule]
})
export class InicioPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
