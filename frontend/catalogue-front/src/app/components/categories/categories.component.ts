import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CategorieService } from '../../services/categorie.service';
import { Categorie } from '../../models/categorie';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css']
})
export class CategoriesComponent implements OnInit {
  categories: Categorie[] = [];
  searchNom: string = '';
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(
    private categorieService: CategorieService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAllCategories();
  }

  loadAllCategories(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.categorieService.getAllCategories().subscribe({
      next: (data) => {
        this.categories = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur chargement catégories:', error);
        this.errorMessage = 'Erreur lors du chargement des catégories';
        this.isLoading = false;
      }
    });
  }

  onSearchChange(): void {
    if (this.searchNom) {
      const term = this.searchNom.toLowerCase();
      this.categories = this.categories.filter(cat => cat.nom.toLowerCase().includes(term));
    } else {
      this.loadAllCategories();
    }
  }

  deleteCategorie(id: number): void {
    if (!id) return;
    const conf = confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?');
    if (!conf) return;

    this.isLoading = true;
    this.categorieService.deleteCategorie(id).subscribe({
      next: () => {
        this.loadAllCategories();
      },
      error: (error) => {
        console.error('Erreur suppression:', error);
        this.errorMessage = 'Erreur lors de la suppression de la catégorie';
        this.isLoading = false;
      }
    });
  }

  trackById(index: number, item: Categorie): number | undefined {
    return item.id;
  }
}
