import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategorieService } from '../../services/categorie.service';
import { Categorie } from '../../models/categorie';

@Component({
  selector: 'app-add-categorie',
  templateUrl: './add-categorie.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  styleUrls: ['./add-categorie.component.css']
})
export class AddCategorieComponent {
  categorie: Categorie = {
    id: 0, // Initialiser avec 0
    nom: ''
  };
  // Description optionnelle utilisée par le template (non envoyée au backend)
  description: string = '';
  isLoading: boolean = false;
  message: string = '';
  isError: boolean = false;

  constructor(
    private categorieService: CategorieService,
    private router: Router
  ) {}

  onSubmit(): void {
    if (!this.categorie.nom.trim()) {
      this.showMessage('Le nom de la catégorie est obligatoire', true);
      return;
    }

    this.isLoading = true;

    this.categorieService.addCategorie(this.categorie).subscribe({
      next: () => {
        this.showMessage('Catégorie ajoutée avec succès!', false);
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
