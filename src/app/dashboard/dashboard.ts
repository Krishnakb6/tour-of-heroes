import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroService } from '../hero1';
import { Hero } from '../hero';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {

  heroes:Hero[] = [];

  constructor(private heroService: HeroService) {}

  ngOnInit(): void { 
    this.getHeroes();
  }
  getHeroes(): void {
    this.heroService.getHeroes().subscribe((heroes: Hero[]) => {
      console.log(heroes);
      this.heroes = heroes.slice(1, 5);
    })
  }
}
