import { Routes } from '@angular/router';

// Components Produits
import { ProductsComponent } from './components/products/products.component';
import { AddProductComponent } from './components/add-product/add-product.component';
import { UpdateProductComponent } from './components/update-product/update-product.component';

// Components Catégories
import { CategoriesComponent } from './components/categories/categories.component';
import { AddCategorieComponent } from './components/add-categorie/add-categorie.component';
import { UpdateCategorieComponent } from './components/update-categorie/update-categorie.component';

export const routes: Routes = [
  // Route par défaut - Redirection vers les produits
  { path: '', redirectTo: '/products', pathMatch: 'full' },

  // Routes pour les produits
  { path: 'products', component: ProductsComponent },
  { path: 'add-product', component: AddProductComponent },
  { path: 'update-product/:id', component: UpdateProductComponent },

  // Routes pour les catégories
  { path: 'categories', component: CategoriesComponent },
  { path: 'add-categorie', component: AddCategorieComponent },
  { path: 'update-categorie/:id', component: UpdateCategorieComponent },

  // Route wildcard - Redirection vers les produits pour les routes inconnues
  { path: '**', redirectTo: '/products' }
];
