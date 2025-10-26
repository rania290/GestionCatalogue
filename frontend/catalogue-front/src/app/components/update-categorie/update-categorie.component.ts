import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CategorieService } from '../../services/categorie.service';
import { Categorie } from '../../models/categorie';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-categorie',
  templateUrl: './update-categorie.component.html',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  styleUrls: ['./update-categorie.component.css']
})
export class UpdateCategorieComponent implements OnInit {
  categorie: Categorie = {
    id: 0,
    nom: ''
  };
  isLoading: boolean = false;
  message: string = '';
  isError: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private categorieService: CategorieService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadCategorie(parseInt(id, 10)); // Convertir en number
    }
  }

  loadCategorie(id: number): void { // Type number
    this.isLoading = true;
    this.categorieService.getCategorieById(id).subscribe({
      next: (categorie: Categorie) => {
        this.categorie = categorie;
        this.isLoading = false;
      },
      error: (error: any) => {
        this.showMessage('Erreur lors du chargement de la catégorie', true);
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (!this.categorie.nom.trim()) {
      this.showMessage('Le nom de la catégorie est obligatoire', true);
      return;
    }

    this.isLoading = true;

    // CORRECTION : Passer les deux arguments
    this.categorieService.updateCategorie(this.categorie.id, this.categorie).subscribe({
      next: () => {
        this.showMessage('Catégorie modifiée avec succès!', false);
        setTimeout(() => {
          this.router.navigate(['/categories']);
        }, 2000);
      },
      error: (error: any) => {
        this.showMessage(`Erreur: ${error.error?.message || error.message}`, true);
        this.isLoading = false;
      }
    });
  }

  private showMessage(message: string, isError: boolean = false): void {
    this.message = message;
    this.isError = isError;
  }
}
