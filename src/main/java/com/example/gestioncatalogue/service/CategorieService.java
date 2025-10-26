package com.example.gestioncatalogue.service;

import com.example.gestioncatalogue.entities.Categorie;
import com.example.gestioncatalogue.repository.CategorieRepository;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@AllArgsConstructor
public class CategorieService implements ICategorieService {

    @Autowired
    private CategorieRepository categorieRepository;

    @Override
    public void ajouterCategorie(Categorie c) {
        categorieRepository.save(c);
    }

    @Override
    public void modifierCategorie(Categorie c) {
        categorieRepository.save(c);
    }

    @Override
    public void supprimerCategorie(String id) {
        categorieRepository.deleteById(id);
    }

    @Override
    public Categorie getCategorie(String id) {
        Optional<Categorie> categorie = categorieRepository.findById(id);
        return categorie.orElse(null);
    }

    @Override
    public List<Categorie> getCategories() {
        return (List<Categorie>) categorieRepository.findAll();
    }
}
