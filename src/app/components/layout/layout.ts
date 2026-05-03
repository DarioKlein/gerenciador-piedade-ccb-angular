import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLinkActive } from '@angular/router';
import {
  LucideAngularModule,
  House,
  Users,
  MapPin,
  ChevronRight,
  PanelLeft,
  Plus,
} from 'lucide-angular';
import { Setores } from '../../services/setores';
import { Setor } from '../../types/setor';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, LucideAngularModule, RouterLinkWithHref, RouterLinkActive],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout implements OnInit {
  readonly Home = House;
  readonly Users = Users;
  readonly MapPin = MapPin;
  readonly ChevronRight = ChevronRight;
  readonly PanelLeft = PanelLeft;
  readonly Plus = Plus;

  setores = signal<Setor[]>([]);

  collapsed = signal(false);

  constructor(private setoresService: Setores) {}

  ngOnInit(): void {
    this.setoresService.setores$.subscribe((data) => {
      this.setores.set(data);
    });
  }

  toggleSidebar() {
    this.collapsed.update((v) => !v);
  }
}
