import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produit } from '../models/produit';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {
  private apiUrl = 'http://localhost:8080/api/product';

  constructor(private http: HttpClient) { }

  getProducts(): Observable<Produit[]> {
    return this.http.get<Produit[]>(`${this.apiUrl}/all`);
  }

  getProductById(id: number): Observable<Produit> {
    return this.http.get<Produit>(`${this.apiUrl}/${id}`);
  }

  addProductWithImage(produit: Produit, file: File): Observable<void> {
    const formData = new FormData();
    formData.append('produit', JSON.stringify(produit));
    if (file) {
      formData.append('file', file, file.name);
    }
    return this.http.post<void>(`${this.apiUrl}/add`, formData);
  }

  updateProduct(produit: Produit): Observable<Produit> {
    return this.http.put<Produit>(`${this.apiUrl}/update`, produit);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/delete/${id}`);
  }

  searchProducts(motCle: string): Observable<Produit[]> {
    return this.http.get<Produit[]>(`${this.apiUrl}/search`, {
      params: new HttpParams().set('mc', motCle)
    });
  }

  getProductsByCategory(categorieId: number): Observable<Produit[]> {
    return this.http.get<Produit[]>(`${this.apiUrl}/cat/${categorieId}`);
  }

  getImageUrl(id: number): string {
    return `${this.apiUrl}/image/${id}`;
  }
}
