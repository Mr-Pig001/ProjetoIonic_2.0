import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, ToastController } from '@ionic/angular';
import { CapacitorFlash } from '@capgo/capacitor-flash';

@Component({
  selector: 'app-lanterna',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './lanterna.page.html',
  styleUrls: ['./lanterna.page.scss'],
})
export class LanternaPage {
  isOn = signal(false);
  hasTorch = signal<boolean | null>(null);

  constructor(private toastCtrl: ToastController) {}

  async ngOnInit() {
    try {
      const res: any = await CapacitorFlash.isAvailable();
      this.hasTorch.set(!!(res?.available ?? res));
    } catch {
      this.hasTorch.set(false);
      this.toast('Lanterna não disponível neste dispositivo.');
    }
  }

  async toggle() {
    if (!this.hasTorch()) return;
    if (this.isOn()) {
      await this.off();
    } else {
      await this.on();
    }
  }

  private async on() {
    try {
      await CapacitorFlash.switchOn({ intensity: 1 });
      this.isOn.set(true);
    } catch {
      this.toast('Falha ao ligar a lanterna.');
    }
  }

  private async off() {
    try {
      await CapacitorFlash.switchOff();
      this.isOn.set(false);
    } catch {
      this.toast('Falha ao desligar a lanterna.');
    }
  }

  private async toast(message: string) {
    const t = await this.toastCtrl.create({ message, duration: 1600, position: 'top' });
    await t.present();
  }
}
