import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-invitation',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100">
      <div class="max-w-md mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-8">
          <h1 class="text-3xl font-bold text-gray-900 mb-2">OnePass</h1>
          <p class="text-gray-600">Tu invitación digital</p>
        </div>

        <div class="card">
          <div *ngIf="loading" class="text-center py-8">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p class="mt-4 text-gray-600">Cargando invitación...</p>
          </div>

          <div *ngIf="!loading && invitation" class="text-center">
            <div class="mb-6">
              <div class="w-32 h-32 mx-auto bg-primary-100 rounded-full flex items-center justify-center mb-4">
                <svg class="w-16 h-16 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                </svg>
              </div>
              <h2 class="text-xl font-semibold text-gray-900">{{ invitation.eventName }}</h2>
              <p class="text-gray-600 mt-2">{{ invitation.eventLocation }}</p>
            </div>

            <div class="bg-gray-50 rounded-lg p-4 mb-6">
              <h3 class="font-medium text-gray-900 mb-2">Detalles del Evento</h3>
              <div class="space-y-2 text-sm text-gray-600">
                <div class="flex items-center justify-center">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  {{ invitation.startDate | date:'full' }}
                </div>
                <div class="flex items-center justify-center">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                  {{ invitation.eventLocation }}
                </div>
              </div>
            </div>

            <div class="mb-6">
              <div class="bg-white border-2 border-dashed border-gray-300 rounded-lg p-6">
                <div class="text-center">
                  <div class="w-48 h-48 mx-auto bg-gray-100 rounded-lg flex items-center justify-center mb-4">
                    <!-- QR Code placeholder -->
                    <div class="grid grid-cols-8 gap-1">
                      <div *ngFor="let cell of qrCells" 
                           [class]="cell ? 'bg-black' : 'bg-white'"
                           class="w-2 h-2"></div>
                    </div>
                  </div>
                  <p class="text-sm text-gray-500">Muestra este código QR en la entrada</p>
                </div>
              </div>
            </div>

            <div class="space-y-3">
              <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div class="flex">
                  <div class="flex-shrink-0">
                    <svg class="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
                    </svg>
                  </div>
                  <div class="ml-3">
                    <h3 class="text-sm font-medium text-blue-800">
                      Información Importante
                    </h3>
                    <div class="mt-2 text-sm text-blue-700">
                      <ul class="list-disc list-inside space-y-1">
                        <li>Este código QR es de un solo uso</li>
                        <li>Llega 15 minutos antes del evento</li>
                        <li>Presenta este código en la entrada</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <button
                (click)="downloadQR()"
                class="w-full btn-primary"
              >
                Descargar QR
              </button>
            </div>
          </div>

          <div *ngIf="!loading && !invitation" class="text-center py-8">
            <div class="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center mb-4">
              <svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
              </svg>
            </div>
            <h2 class="text-xl font-semibold text-gray-900 mb-2">Invitación No Encontrada</h2>
            <p class="text-gray-600 mb-4">El código de invitación no es válido o ha expirado.</p>
            <p class="text-sm text-gray-500">Código: {{ invitationCode }}</p>
          </div>
        </div>

        <div class="text-center mt-8">
          <p class="text-sm text-gray-500">
            Powered by <span class="font-medium text-primary-600">OnePass</span>
          </p>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class InvitationComponent implements OnInit {
  invitationCode: string = '';
  invitation: any = null;
  loading = true;
  qrCells: boolean[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.invitationCode = params['code'];
      this.loadInvitation();
    });
    
    this.generateQRPattern();
  }

  loadInvitation() {
    // TODO: Cargar invitación desde el backend
    console.log('Loading invitation for code:', this.invitationCode);
    
    // Simular carga
    setTimeout(() => {
      this.loading = false;
      
      // Simular datos de invitación
      if (this.invitationCode && this.invitationCode.length > 10) {
        this.invitation = {
          eventName: 'Conferencia Tech 2025',
          eventLocation: 'Centro de Convenciones, Sala Principal',
          startDate: new Date('2024-01-15T10:00:00'),
          guestName: 'Invitado Especial',
          status: 'sent'
        };
      }
    }, 1500);
  }

  generateQRPattern() {
    // Generar un patrón aleatorio para simular QR code
    this.qrCells = Array(64).fill(false).map(() => Math.random() > 0.5);
  }

  downloadQR() {
    // TODO: Implementar descarga de QR code
    console.log('Downloading QR code for:', this.invitationCode);
    
    // Simular descarga
    const link = document.createElement('a');
    link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent('QR Code data');
    link.download = `invitation-${this.invitationCode}.png`;
    link.click();
  }
}
