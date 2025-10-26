package com.example.gestioncatalogue.service;

import com.example.gestioncatalogue.entities.Categorie;

import java.util.List;

public interface ICategorieService {

    void ajouterCategorie(Categorie c);

    void modifierCategorie(Categorie c);

    void supprimerCategorie(String id);

    Categorie getCategorie(String id);

    List<Categorie> getCategories();
}
