
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Platform } from '@ionic/angular';
import { App } from '@capacitor/app';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { IonApp, IonSplitPane, IonMenu, IonContent, IonList, IonListHeader, IonNote, IonMenuToggle,  
  IonItem, IonIcon, IonLabel, IonRouterOutlet, IonRouterLink, IonAccordionGroup, IonAccordion } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { homeOutline, cameraOutline, flashOutline, constructOutline, speedometerOutline } from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [CommonModule,
    RouterLink, 
    RouterLinkActive, 
    IonApp, 
    IonSplitPane, 
    IonMenu, 
    IonContent, 
    IonList, 
    IonListHeader, 
    IonNote, 
    IonMenuToggle, 
    IonItem, 
    IonIcon, 
    IonLabel, 
    IonRouterLink, 
    IonRouterOutlet, 
    IonAccordionGroup,
    IonAccordion],
})
export class AppComponent {
  public appPages = [
    { title: 'Home', url:'/home', icon: homeOutline },
  ];

  public recursosNativos = [
    {
      title: 'Recursos Nativos',
      icon: 'construct',
      expanded: false,
      subPages: [
        { title: 'Camera', url: '/camera', icon: cameraOutline },
        { title: 'Lanterna', url: '/lanterna', icon: flashOutline },
        { title: 'Acelerometro', url: '/acelerometro', icon: speedometerOutline },
      ],
    },
  ];

  constructor(private platform: Platform, private router: Router) {
    addIcons({
      homeOutline, cameraOutline, flashOutline, constructOutline, speedometerOutline 
    });

  this.platform.backButton.subscribeWithPriority(10, () => {
  if (this.router.url === '/home') {
    App.exitApp();
  } else {
    this.router.navigate(['/home']); 
  }
});
  }
}
