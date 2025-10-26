import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
// CORRECTION : Utiliser ProduitService
import { ProduitService } from '../../services/product.service';
import { CategorieService } from '../../services/categorie.service';
import { Produit } from '../../models/produit';
import { Categorie } from '../../models/categorie';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-product',
  templateUrl: './update-product.component.html',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  styleUrls: ['./update-product.component.css']
})
export class UpdateProductComponent implements OnInit {
  produit: Produit = {
    nom: '',
    prix: 0,
    quantite: 0,
    categorie: { id: 0, nom: '' }
  };

  categories: Categorie[] = [];
  selectedFile?: File;
  imagePreview: string | ArrayBuffer | null = null;
  isLoading: boolean = false;
  message: string = '';
  isError: boolean = false;
  isEditingImage: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    // CORRECTION : Utiliser produitService
    private produitService: ProduitService,
    private categorieService: CategorieService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProduct(parseInt(id, 10));
    }
  }

  loadProduct(id: number): void {
    this.isLoading = true;
    this.produitService.getProductById(id).subscribe({
      next: (data: Produit) => { // Type explicit
        this.produit = data;
        if (data.photo) {
          this.imagePreview = this.produitService.getImageUrl(data.id!);
        }
        this.isLoading = false;
      },
      error: (error: any) => { // Type explicit
        this.showMessage('Erreur lors du chargement du produit', true);
        this.isLoading = false;
      }
    });
  }

  loadCategories(): void {
    this.categorieService.getCategories().subscribe({
      next: (categories: Categorie[]) => {
        this.categories = categories;
      },
      error: (error: any) => {
        this.showMessage('Erreur lors du chargement des catégories', true);
      }
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      if (!file.type.startsWith('image/')) {
        this.showMessage('Veuillez sélectionner un fichier image valide', true);
        return;
      }

      this.selectedFile = file;
      this.isEditingImage = true;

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
    this.isEditingImage = true;
    this.produit.photo = '';
  }

  onSubmit(): void {
    if (!this.produit.nom.trim()) {
      this.showMessage('Le nom du produit est obligatoire', true);
      return;
    }

    if (this.produit.prix <= 0) {
      this.showMessage('Le prix doit être supérieur à 0', true);
      return;
    }

    this.isLoading = true;

    if (this.isEditingImage && this.selectedFile) {
      this.produitService.addProductWithImage(this.produit, this.selectedFile).subscribe({
        next: () => this.handleSuccess(),
        error: (error: any) => this.handleError(error) // Type explicit
      });
    } else {
      this.produitService.updateProduct(this.produit).subscribe({
        next: () => this.handleSuccess(),
        error: (error: any) => this.handleError(error) // Type explicit
      });
    }
  }

  private handleSuccess(): void {
    this.showMessage('Produit modifié avec succès!', false);
    setTimeout(() => {
      this.router.navigate(['/products']);
    }, 2000);
  }

  private handleError(error: any): void {
    this.showMessage(`Erreur: ${error.error?.message || error.message}`, true);
    this.isLoading = false;
  }

  private showMessage(message: string, isError: boolean = false): void {
    this.message = message;
    this.isError = isError;
  }
}
