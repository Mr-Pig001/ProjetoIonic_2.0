import { Component, signal } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

@Component({
  selector: 'app-camera',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './camera.page.html',
  styleUrls: ['./camera.page.scss'],
})
export class CameraPage {
  capturedPhoto = signal<string | null>(null);

  constructor(private toastCtrl: ToastController) {}

  async takePhoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
      });
      this.capturedPhoto.set(image.dataUrl ?? null);
      this.toast('Foto capturada.');
    } catch {
      this.toast('Erro ao abrir a câmera.');
    }
  }

  savePhoto() {
    this.toast('Salvar: implemente aqui sua lógica.');
  }

  clearPhoto() {
    this.capturedPhoto.set(null);
  }

  private async toast(message: string) {
    const t = await this.toastCtrl.create({ message, duration: 1600, position: 'top' });
    await t.present();
  }
}
