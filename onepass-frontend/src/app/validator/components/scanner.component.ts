import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
// import { ZXingScannerComponent } from '@zxing/ngx-scanner';
// import { BarcodeFormat } from '@zxing/library';

@Component({
  selector: 'app-scanner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header -->
      <div class="bg-white shadow-sm border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <div>
              <h1 class="text-xl font-semibold text-gray-900">Validador QR</h1>
              <p class="text-sm text-gray-500">Escanea invitaciones en la entrada</p>
            </div>
            <div class="flex items-center space-x-4">
              <span class="text-sm text-gray-700">
                Modo: {{ isScanning ? 'Escaneando' : 'Pausado' }}
              </span>
              <button
                (click)="toggleScanner()"
                [class]="isScanning ? 'btn-danger' : 'btn-success'"
                class="text-sm"
              >
                {{ isScanning ? 'Pausar' : 'Iniciar' }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Main content -->
      <div class="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <div class="px-4 py-6 sm:px-0">
          <!-- Scanner section -->
          <div class="card mb-6">
            <div class="card-header">
              <h2 class="text-lg font-medium text-gray-900">Escáner de Códigos QR</h2>
            </div>
            
            <div class="relative">
              <div *ngIf="isScanning" class="relative">
                <!-- Scanner temporal - será reemplazado por ZXing cuando esté configurado -->
                <div class="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                  <div class="text-center">
                    <svg class="mx-auto h-16 w-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path>
                    </svg>
                    <p class="mt-2 text-sm text-gray-500">Scanner QR (Próximamente)</p>
                    <button 
                      (click)="simulateScan()"
                      class="mt-4 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                    >
                      Simular Escaneo
                    </button>
                  </div>
                </div>
              </div>
              
              <div *ngIf="!isScanning" class="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <div class="text-center">
                  <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"></path>
                  </svg>
                  <p class="mt-2 text-sm text-gray-500">Haz clic en "Iniciar" para comenzar a escanear</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Results section -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Last scan result -->
            <div class="card">
              <div class="card-header">
                <h3 class="text-lg font-medium text-gray-900">Último Resultado</h3>
              </div>
              
              <div *ngIf="lastScanResult" class="space-y-4">
                <div [class]="getResultClass(lastScanResult.status)">
                  <div class="flex items-center">
                    <div class="flex-shrink-0">
                      <svg *ngIf="lastScanResult.status === 'success'" class="h-5 w-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                      </svg>
                      <svg *ngIf="lastScanResult.status === 'error'" class="h-5 w-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path>
                      </svg>
                    </div>
                    <div class="ml-3">
                      <h4 class="text-sm font-medium">
                        {{ lastScanResult.status === 'success' ? 'Invitación Válida' : 'Error de Validación' }}
                      </h4>
                      <p class="text-sm">{{ lastScanResult.message }}</p>
                    </div>
                  </div>
                </div>
                
                <div class="text-sm text-gray-600">
                  <p><strong>Código:</strong> {{ lastScanResult.code }}</p>
                  <p><strong>Hora:</strong> {{ lastScanResult.timestamp | date:'short' }}</p>
                </div>
              </div>
              
              <div *ngIf="!lastScanResult" class="text-center py-4">
                <p class="text-gray-500">Aún no se ha escaneado ningún código</p>
              </div>
            </div>

            <!-- Statistics -->
            <div class="card">
              <div class="card-header">
                <h3 class="text-lg font-medium text-gray-900">Estadísticas de Hoy</h3>
              </div>
              
              <div class="space-y-4">
                <div class="flex justify-between items-center">
                  <span class="text-sm text-gray-600">Escaneos Exitosos</span>
                  <span class="text-lg font-semibold text-green-600">{{ stats.successfulScans }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm text-gray-600">Errores</span>
                  <span class="text-lg font-semibold text-red-600">{{ stats.errors }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm text-gray-600">Total Escaneos</span>
                  <span class="text-lg font-semibold text-gray-900">{{ stats.totalScans }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class ScannerComponent implements OnInit, OnDestroy {
  isScanning = false;
  allowedFormats = ['QR_CODE']; // Temporalmente sin ZXing
  lastScanResult: any = null;

  stats = {
    successfulScans: 0,
    errors: 0,
    totalScans: 0
  };

  ngOnInit() {
    this.loadStats();
  }

  ngOnDestroy() {
    this.isScanning = false;
  }

  toggleScanner() {
    this.isScanning = !this.isScanning;
  }

  simulateScan() {
    const mockCodes = ['INV001', 'INV002', 'INV003'];
    const randomCode = mockCodes[Math.floor(Math.random() * mockCodes.length)];
    this.validateInvitation(randomCode);
  }

  onScanSuccess(result: string) {
    console.log('QR Code scanned:', result);
    this.validateInvitation(result);
  }

  onScanError(error: any) {
    console.error('Scan error:', error);
    this.showResult('error', 'Error al escanear el código QR', '');
  }

  validateInvitation(code: string) {
    // TODO: Implementar validación con el backend
    console.log('Validating invitation:', code);

    // Simular validación
    const isValid = Math.random() > 0.3; // 70% de éxito
    const status = isValid ? 'success' : 'error';
    const message = isValid ?
      'Invitación válida. ¡Bienvenido!' :
      'Invitación inválida o ya utilizada';

    this.showResult(status, message, code);

    if (isValid) {
      this.stats.successfulScans++;
    } else {
      this.stats.errors++;
    }
    this.stats.totalScans++;
  }

  showResult(status: string, message: string, code: string) {
    this.lastScanResult = {
      status,
      message,
      code,
      timestamp: new Date()
    };

    // Limpiar resultado después de 5 segundos
    setTimeout(() => {
      this.lastScanResult = null;
    }, 5000);
  }

  getResultClass(status: string): string {
    return status === 'success' ?
      'bg-green-50 border border-green-200 rounded-md p-4' :
      'bg-red-50 border border-red-200 rounded-md p-4';
  }

  loadStats() {
    // TODO: Cargar estadísticas desde el backend
    // Simular datos por ahora
    this.stats = {
      successfulScans: 24,
      errors: 3,
      totalScans: 27
    };
  }
}
