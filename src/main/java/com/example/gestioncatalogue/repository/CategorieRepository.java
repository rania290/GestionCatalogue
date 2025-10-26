package com.example.gestioncatalogue.repository;

import com.example.gestioncatalogue.entities.Categorie;
import org.springframework.data.repository.CrudRepository;

public interface CategorieRepository extends CrudRepository<Categorie, String> {
    Categorie findByNom(String nom);

}
