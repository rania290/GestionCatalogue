import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// CORRECTION : Utiliser ProduitService au lieu de ProductService
import { ProduitService } from '../../services/product.service';
import { CategorieService } from '../../services/categorie.service';
import { Produit } from '../../models/produit';
import { Categorie } from '../../models/categorie';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  produits: Produit[] = [];
  categories: Categorie[] = [];
  filteredProduits: Produit[] = [];
  searchTerm: string = '';
  selectedCategory: number = 0;
  isLoading: boolean = false;
  errorMessage: string = '';
  private searchTimer: any;
  imageUrls: { [id: number]: string } = {};

  constructor(
    private produitService: ProduitService,
    private categorieService: CategorieService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProduits();
    this.loadCategories();
  }

  loadProduits(): void {
    this.isLoading = true;
    this.produitService.getProducts().subscribe({
      next: (data: Produit[]) => {
        this.produits = data;
        this.filteredProduits = data;
        this.updateImageUrls(this.filteredProduits);
        this.isLoading = false;
      },
      error: (error: any) => {
        this.errorMessage = 'Erreur lors du chargement des produits';
        this.isLoading = false;
        console.error('Erreur:', error);
      }
    });
  }

  loadCategories(): void {
    this.categorieService.getCategories().subscribe({
      next: (categories: Categorie[]) => {
        this.categories = categories;
      },
      error: (error: any) => {
        console.error('Erreur categories:', error);
      }
    });
  }

  onSearchTermChange(term: string): void {
    this.searchTerm = term;
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => this.searchProduits(), 300);
  }

  searchProduits(): void {
    this.isLoading = true;
    if (this.searchTerm.trim()) {
      this.produitService.searchProducts(this.searchTerm).subscribe({
        next: (data: Produit[]) => {
          this.filteredProduits = data;
          this.updateImageUrls(this.filteredProduits);
          this.isLoading = false;
        },
        error: (error: any) => {
          console.error('Erreur recherche:', error);
          this.isLoading = false;
        }
      });
    } else {
      this.filteredProduits = this.produits;
      this.updateImageUrls(this.filteredProduits);
      this.isLoading = false;
    }
  }

  filterByCategory(): void {
    this.isLoading = true;
    if (this.selectedCategory > 0) {
      this.produitService.getProductsByCategory(this.selectedCategory).subscribe({
        next: (data: Produit[]) => {
          this.filteredProduits = data;
          this.updateImageUrls(this.filteredProduits);
          this.isLoading = false;
        },
        error: (error: any) => {
          console.error('Erreur filtre catégorie:', error);
          this.isLoading = false;
        }
      });
    } else {
      this.filteredProduits = this.produits;
      this.updateImageUrls(this.filteredProduits);
      this.isLoading = false;
    }
  }

  deleteProduct(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      this.produitService.deleteProduct(id).subscribe({
        next: () => {
          this.loadProduits();
        },
        error: (error: any) => {
          this.errorMessage = 'Erreur lors de la suppression';
          console.error('Erreur suppression:', error);
        }
      });
    }
  }

  getImageUrl(id: number): string {
    return this.produitService.getImageUrl(id);
  }

  private updateImageUrls(list: Produit[]): void {
    this.imageUrls = {};
    for (const p of list) {
      if (p.id != null) {
        this.imageUrls[p.id] = this.getImageUrl(p.id);
      }
    }
  }

  handleImageError(event: any): void {
    event.target.src = 'assets/placeholder.jpg';
  }

  trackById(index: number, item: Produit): number | undefined {
    return item.id;
  }
}
