import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule, RouterModule],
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
                Volver al Dashboard
              </button>
            </div>
          </div>
        </div>
      </nav>

      <!-- Main content -->
      <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div class="px-4 py-6 sm:px-0">
          <div class="mb-8 flex justify-between items-center">
            <div>
              <h2 class="text-2xl font-bold text-gray-900">Mis Eventos</h2>
              <p class="mt-2 text-gray-600">
                Gestiona todos tus eventos e invitaciones
              </p>
            </div>
            <a
              routerLink="/admin/events/new"
              class="btn-primary"
            >
              Crear Nuevo Evento
            </a>
          </div>

          <!-- Events grid -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div *ngFor="let event of events" class="card hover:shadow-lg transition-shadow duration-200">
              <div class="flex justify-between items-start mb-4">
                <div class="flex-1">
                  <h3 class="text-lg font-semibold text-gray-900">{{ event.name }}</h3>
                  <p class="text-sm text-gray-500 mt-1">{{ event.location }}</p>
                </div>
                <span [class]="getStatusClass(event.status)" class="px-2 py-1 text-xs font-medium rounded-full">
                  {{ getStatusText(event.status) }}
                </span>
              </div>

              <div class="space-y-2 text-sm text-gray-600">
                <div class="flex items-center">
                  <svg class="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                  </svg>
                  {{ event.startAt | date:'short' }}
                </div>
                <div class="flex items-center">
                  <svg class="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                  {{ event.endAt | date:'short' }}
                </div>
              </div>

              <div class="mt-4 pt-4 border-t border-gray-200">
                <div class="flex justify-between items-center text-sm">
                  <span class="text-gray-500">Asistencia</span>
                  <span class="font-medium">{{ event.confirmedAttendance }}/{{ event.capacity || '∞' }}</span>
                </div>
                <div *ngIf="event.capacity" class="mt-2">
                  <div class="bg-gray-200 rounded-full h-2">
                    <div 
                      class="bg-primary-600 h-2 rounded-full transition-all duration-300"
                      [style.width.%]="getAttendancePercentage(event)"
                    ></div>
                  </div>
                </div>
              </div>

              <div class="mt-4 flex space-x-2">
                <button
                  (click)="viewEvent(event.id)"
                  class="flex-1 btn-primary text-sm"
                >
                  Ver Detalles
                </button>
                <button
                  (click)="manageInvitations(event.id)"
                  class="flex-1 btn-secondary text-sm"
                >
                  Invitaciones
                </button>
              </div>
            </div>
          </div>

          <!-- Empty state -->
          <div *ngIf="events.length === 0" class="text-center py-12">
            <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
            <h3 class="mt-2 text-sm font-medium text-gray-900">No hay eventos</h3>
            <p class="mt-1 text-sm text-gray-500">Comienza creando tu primer evento.</p>
            <div class="mt-6">
              <a
                routerLink="/admin/events/new"
                class="btn-primary"
              >
                Crear Primer Evento
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class EventsComponent implements OnInit {
  events: any[] = [];

  constructor() {}

  ngOnInit() {
    this.loadEvents();
  }

  loadEvents() {
    // TODO: Cargar eventos desde el backend
    // Simular datos por ahora
    this.events = [
      {
        id: 1,
        name: 'Conferencia Tech 2025',
        location: 'Centro de Convenciones',
        startAt: new Date('2024-01-15T10:00:00'),
        endAt: new Date('2024-01-15T18:00:00'),
        capacity: 100,
        confirmedAttendance: 75,
        status: 'active'
      },
      {
        id: 2,
        name: 'Workshop Angular',
        location: 'Sala de Capacitación',
        startAt: new Date('2024-01-20T14:00:00'),
        endAt: new Date('2024-01-20T17:00:00'),
        capacity: 30,
        confirmedAttendance: 25,
        status: 'upcoming'
      },
      {
        id: 3,
        name: 'Meetup JavaScript',
        location: 'Coworking Space',
        startAt: new Date('2024-01-10T19:00:00'),
        endAt: new Date('2024-01-10T21:00:00'),
        capacity: 50,
        confirmedAttendance: 45,
        status: 'completed'
      }
    ];
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'upcoming':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'active':
        return 'Activo';
      case 'upcoming':
        return 'Próximo';
      case 'completed':
        return 'Finalizado';
      default:
        return 'Desconocido';
    }
  }

  getAttendancePercentage(event: any): number {
    if (!event.capacity) return 0;
    return Math.round((event.confirmedAttendance / event.capacity) * 100);
  }

  viewEvent(eventId: number) {
    // TODO: Navegar a vista de detalles del evento
    console.log('Viewing event:', eventId);
  }

  manageInvitations(eventId: number) {
    // TODO: Navegar a gestión de invitaciones
    console.log('Managing invitations for event:', eventId);
  }

  goBack() {
    window.history.back();
  }
}
