import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-event',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Navigation -->
      <nav class="bg-white shadow-sm border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-semibold text-gray-900">OnePass</h1>
            </div>
            <div class="flex items-center space-x-4">
              <button
                (click)="goBack()"
                class="btn-secondary text-sm"
              >
                Volver
              </button>
            </div>
          </div>
        </div>
      </nav>

      <!-- Main content -->
      <div class="max-w-3xl mx-auto py-6 sm:px-6 lg:px-8">
        <div class="px-4 py-6 sm:px-0">
          <div class="mb-8">
            <h2 class="text-2xl font-bold text-gray-900">Crear Nuevo Evento</h2>
            <p class="mt-2 text-gray-600">
              Configura los detalles de tu evento
            </p>
          </div>

          <form [formGroup]="eventForm" (ngSubmit)="onSubmit()" class="space-y-6">
            <div class="card">
              <div class="card-header">
                <h3 class="text-lg font-medium text-gray-900">Información del Evento</h3>
              </div>
              
              <div class="space-y-4">
                <div>
                  <label for="name" class="block text-sm font-medium text-gray-700">
                    Nombre del Evento *
                  </label>
                  <input
                    id="name"
                    type="text"
                    formControlName="name"
                    class="mt-1 input-field"
                    placeholder="Ej: Conferencia Tech 2025"
                    [class.border-red-500]="eventForm.get('name')?.invalid && eventForm.get('name')?.touched"
                  />
                  <div *ngIf="eventForm.get('name')?.invalid && eventForm.get('name')?.touched" 
                       class="mt-1 text-sm text-red-600">
                    El nombre del evento es requerido
                  </div>
                </div>

                <div>
                  <label for="location" class="block text-sm font-medium text-gray-700">
                    Ubicación *
                  </label>
                  <input
                    id="location"
                    type="text"
                    formControlName="location"
                    class="mt-1 input-field"
                    placeholder="Ej: Centro de Convenciones"
                    [class.border-red-500]="eventForm.get('location')?.invalid && eventForm.get('location')?.touched"
                  />
                  <div *ngIf="eventForm.get('location')?.invalid && eventForm.get('location')?.touched" 
                       class="mt-1 text-sm text-red-600">
                    La ubicación es requerida
                  </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label for="startAt" class="block text-sm font-medium text-gray-700">
                      Fecha y Hora de Inicio *
                    </label>
                    <input
                      id="startAt"
                      type="datetime-local"
                      formControlName="startAt"
                      class="mt-1 input-field"
                      [class.border-red-500]="eventForm.get('startAt')?.invalid && eventForm.get('startAt')?.touched"
                    />
                    <div *ngIf="eventForm.get('startAt')?.invalid && eventForm.get('startAt')?.touched" 
                         class="mt-1 text-sm text-red-600">
                      La fecha de inicio es requerida
                    </div>
                  </div>

                  <div>
                    <label for="endAt" class="block text-sm font-medium text-gray-700">
                      Fecha y Hora de Fin *
                    </label>
                    <input
                      id="endAt"
                      type="datetime-local"
                      formControlName="endAt"
                      class="mt-1 input-field"
                      [class.border-red-500]="eventForm.get('endAt')?.invalid && eventForm.get('endAt')?.touched"
                    />
                    <div *ngIf="eventForm.get('endAt')?.invalid && eventForm.get('endAt')?.touched" 
                         class="mt-1 text-sm text-red-600">
                      La fecha de fin es requerida
                    </div>
                  </div>
                </div>

                <div>
                  <label for="capacity" class="block text-sm font-medium text-gray-700">
                    Capacidad (opcional)
                  </label>
                  <input
                    id="capacity"
                    type="number"
                    formControlName="capacity"
                    class="mt-1 input-field"
                    placeholder="Ej: 100"
                    min="1"
                  />
                  <p class="mt-1 text-sm text-gray-500">
                    Deja vacío para capacidad ilimitada
                  </p>
                </div>
              </div>
            </div>

            <div *ngIf="errorMessage" class="bg-red-50 border border-red-200 rounded-md p-4">
              <div class="flex">
                <div class="ml-3">
                  <h3 class="text-sm font-medium text-red-800">
                    Error
                  </h3>
                  <div class="mt-2 text-sm text-red-700">
                    {{ errorMessage }}
                  </div>
                </div>
              </div>
            </div>

            <div class="flex justify-end space-x-3">
              <button
                type="button"
                (click)="goBack()"
                class="btn-secondary"
              >
                Cancelar
              </button>
              <button
                type="submit"
                class="btn-primary"
                [disabled]="eventForm.invalid || loading"
              >
                <span *ngIf="loading" class="mr-2">
                  <svg class="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </span>
                {{ loading ? 'Creando...' : 'Crear Evento' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class CreateEventComponent {
  eventForm: FormGroup;
  loading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.eventForm = this.fb.group({
      name: ['', [Validators.required]],
      location: ['', [Validators.required]],
      startAt: ['', [Validators.required]],
      endAt: ['', [Validators.required]],
      capacity: ['']
    });
  }

  onSubmit() {
    if (this.eventForm.valid) {
      this.loading = true;
      this.errorMessage = '';

      const eventData = this.eventForm.value;
      
      // TODO: Implementar llamada al backend
      console.log('Creating event:', eventData);
      
      // Simular creación exitosa
      setTimeout(() => {
        this.loading = false;
        this.router.navigate(['/admin/events']);
      }, 2000);
    }
  }

  goBack() {
    this.router.navigate(['/admin/dashboard']);
  }
}
