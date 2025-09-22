import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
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
              <span class="text-sm text-gray-700">
                Hola, {{ authService.getCurrentUser()?.name }}
              </span>
              <button
                (click)="logout()"
                class="btn-secondary text-sm"
              >
                Cerrar sesión
              </button>
            </div>
          </div>
        </div>
      </nav>

      <!-- Main content -->
      <div class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div class="px-4 py-6 sm:px-0">
          <div class="mb-8">
            <h2 class="text-2xl font-bold text-gray-900">Dashboard</h2>
            <p class="mt-2 text-gray-600">
              Gestiona tus eventos e invitaciones QR
            </p>
          </div>

          <!-- Stats cards -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div class="card">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                    <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-4">
                  <p class="text-sm font-medium text-gray-500">Eventos Activos</p>
                  <p class="text-2xl font-semibold text-gray-900">{{ stats.activeEvents }}</p>
                </div>
              </div>
            </div>

            <div class="card">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-success-100 rounded-lg flex items-center justify-center">
                    <svg class="w-5 h-5 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-4">
                  <p class="text-sm font-medium text-gray-500">Invitaciones Enviadas</p>
                  <p class="text-2xl font-semibold text-gray-900">{{ stats.sentInvitations }}</p>
                </div>
              </div>
            </div>

            <div class="card">
              <div class="flex items-center">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                    <svg class="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"></path>
                    </svg>
                  </div>
                </div>
                <div class="ml-4">
                  <p class="text-sm font-medium text-gray-500">Asistencia Confirmada</p>
                  <p class="text-2xl font-semibold text-gray-900">{{ stats.confirmedAttendance }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Quick actions -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div class="card">
              <div class="card-header">
                <h3 class="text-lg font-medium text-gray-900">Acciones Rápidas</h3>
              </div>
              <div class="space-y-3">
                <a
                  routerLink="/admin/events/new"
                  class="block w-full btn-primary text-center"
                >
                  Crear Nuevo Evento
                </a>
                <a
                  routerLink="/admin/events"
                  class="block w-full btn-secondary text-center"
                >
                  Ver Todos los Eventos
                </a>
              </div>
            </div>

            <div class="card">
              <div class="card-header">
                <h3 class="text-lg font-medium text-gray-900">Eventos Recientes</h3>
              </div>
              <div class="space-y-3">
                <div *ngFor="let event of recentEvents" class="border border-gray-200 rounded-lg p-3">
                  <h4 class="font-medium text-gray-900">{{ event.name }}</h4>
                  <p class="text-sm text-gray-500">{{ event.location }}</p>
                  <p class="text-sm text-gray-500">{{ event.startAt | date:'short' }}</p>
                </div>
                <div *ngIf="recentEvents.length === 0" class="text-center text-gray-500 py-4">
                  No hay eventos recientes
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
export class DashboardComponent implements OnInit {
  stats = {
    activeEvents: 0,
    sentInvitations: 0,
    confirmedAttendance: 0
  };

  recentEvents: any[] = [];

  constructor(public authService: AuthService) {}

  ngOnInit() {
    // TODO: Cargar estadísticas y eventos recientes desde el backend
    this.loadDashboardData();
  }

  logout() {
    this.authService.logout();
    window.location.href = '/auth/login';
  }

  private loadDashboardData() {
    // Simular datos por ahora
    this.stats = {
      activeEvents: 3,
      sentInvitations: 45,
      confirmedAttendance: 32
    };

    this.recentEvents = [
      {
        name: 'Conferencia Tech 2025',
        location: 'Centro de Convenciones',
        startAt: new Date('2024-01-15T10:00:00')
      },
      {
        name: 'Workshop Angular',
        location: 'Sala de Capacitación',
        startAt: new Date('2024-01-20T14:00:00')
      }
    ];
  }
}
