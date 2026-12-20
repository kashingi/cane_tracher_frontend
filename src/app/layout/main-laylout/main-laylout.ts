import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth-service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-main-laylout',
  imports: [
    CommonModule,
    RouterModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule
  ],
  templateUrl: './main-laylout.html',
  styleUrl: './main-laylout.scss',
})
export class MainLaylout {

  constructor(public authService: AuthService) { }

  menuItems = [
    { label: 'Dashboard', icon: 'dashboard', route: '/dashboard' },
    { label: 'User Management', icon: 'people', route: '/users' },
    { label: 'Plantations', icon: 'agriculture', route: '/plantations' },
    { label: 'Field Operations', icon: 'grass', route: '/field-operations' },
    { label: 'Expenses', icon: 'payments', route: '/expenses' },
    { label: 'Revenues', icon: 'point_of_sale', route: '/revenues' },
    { label: 'Stock Management', icon: 'inventory_2', route: '/stock' },
    { label: 'Production', icon: 'analytics', route: '/production' },
    { label: 'Reports', icon: 'assessment', route: '/reports' },
    { label: 'Settings', icon: 'settings', route: '/settings' },
  ];
}
