import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProduitService } from '../../services/product.service';
import { Produit } from '../../models/produit';

@Component({
  selector: 'app-produit-list',
  templateUrl: './produit-list.component.html',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  styleUrls: ['./produit-list.component.css']
})
export class ProduitListComponent implements OnInit {
  produits: Produit[] = [];
  filteredProduits: Produit[] = [];
  searchTerm: string = '';
  isLoading: boolean = false;
  errorMessage: string = '';
  private searchTimer: any;

  constructor(
    private produitService: ProduitService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadProduits();
  }

  loadProduits(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.produitService.getProducts().subscribe({
      next: (produits: Produit[]) => { // Type explicit
        this.produits = produits;
        this.filteredProduits = produits;
        this.isLoading = false;
      },
      error: (error: any) => { // Type explicit
        this.errorMessage = 'Erreur lors du chargement des produits';
        this.isLoading = false;
        console.error('Erreur:', error);
      }
    });
  }

  onSearchTermChange(term: string): void {
    this.searchTerm = term;
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => this.searchProduits(), 300);
  }

  searchProduits(): void {
    if (this.searchTerm.trim()) {
      this.produitService.searchProducts(this.searchTerm).subscribe({
        next: (produits: Produit[]) => { // Type explicit
          this.filteredProduits = produits;
        },
        error: (error: any) => { // Type explicit
          console.error('Erreur recherche:', error);
        }
      });
    } else {
      this.filteredProduits = this.produits;
    }
  }

  deleteProduit(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      this.produitService.deleteProduct(id).subscribe({
        next: () => {
          this.loadProduits(); // Recharger la liste
        },
        error: (error: any) => { // Type explicit
          this.errorMessage = 'Erreur lors de la suppression';
          console.error('Erreur suppression:', error);
        }
      });
    }
  }

  editProduit(id: number): void {
    this.router.navigate(['/update-product', id]);
  }

  getImageUrl(produit: Produit): string {
    return produit.id ? this.produitService.getImageUrl(produit.id) : '';
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.filteredProduits = this.produits;
  }

  handleImageError(event: any): void {
    event.target.src = 'assets/placeholder.jpg';
  }
  trackByProduit(index: number, item: Produit): number {
    return item.id ?? index;
  }

}
