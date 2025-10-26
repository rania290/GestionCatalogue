import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProduitService } from '../../services/product.service';
import { CategorieService } from '../../services/categorie.service';
import { Produit } from '../../models/produit';
import { Categorie } from '../../models/categorie';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent implements OnInit {
  // CORRECTION : Initialiser avec des valeurs correctes
  produit: Produit = {
    nom: '',
    prix: 0,
    quantite: 0,
    categorie: { id: 0, nom: '' } // id: number, nom: string
  };

  categories: Categorie[] = [];
  selectedFile?: File;
  imagePreview: string | ArrayBuffer | null = null;
  isLoading: boolean = false;
  message: string = '';
  isError: boolean = false;

  constructor(
    private produitService: ProduitService,
    private categorieService: CategorieService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categorieService.getCategories().subscribe({
      next: (categories: Categorie[]) => {
        this.categories = categories;
        if (categories.length > 0) {
          this.produit.categorie = categories[0];
        }
      },
      error: (error: any) => {
        this.showMessage('Erreur lors du chargement des catégories', true);
        console.error('Erreur:', error);
      }
    });
  }

  // CORRECTION : Supprimer le paramètre unused et simplifier
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      if (!file.type.startsWith('image/')) {
        this.showMessage('Veuillez sélectionner un fichier image valide', true);
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        this.showMessage('La taille de l\'image ne doit pas dépasser 5MB', true);
        return;
      }

      this.selectedFile = file;

      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result;
      };
      reader.readAsDataURL(file);
    }
  }

  removeImage(): void {
    this.selectedFile = undefined;
    this.imagePreview = null;
  }

  // CORRECTION : Supprimer le paramètre unused du template
  onSubmit(): void {
    // Validation
    if (!this.produit.nom.trim()) {
      this.showMessage('Le nom du produit est obligatoire', true);
      return;
    }

    if (this.produit.prix <= 0) {
      this.showMessage('Le prix doit être supérieur à 0', true);
      return;
    }

    if (!this.selectedFile) {
      this.showMessage('Veuillez sélectionner une image', true);
      return;
    }

    if (!this.produit.categorie.id) {
      this.showMessage('Veuillez sélectionner une catégorie', true);
      return;
    }

    this.isLoading = true;

    this.produitService.addProductWithImage(this.produit, this.selectedFile)
      .subscribe({
        next: () => {
          this.showMessage('Produit ajouté avec succès!', false);
          setTimeout(() => {
            this.router.navigate(['/products']);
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

    if (isError) {
      setTimeout(() => {
        this.message = '';
      }, 5000);
    }
  }
}
