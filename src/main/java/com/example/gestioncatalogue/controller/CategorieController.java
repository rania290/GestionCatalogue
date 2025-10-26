package com.example.gestioncatalogue.controller;

import com.example.gestioncatalogue.entities.Categorie;
import com.example.gestioncatalogue.service.ICategorieService;
import lombok.AllArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categorie")
@AllArgsConstructor
@CrossOrigin("*")
public class CategorieController {

    private final ICategorieService categorieService;


    @GetMapping("/all")
    public List<Categorie> findAllCategories() {
        return categorieService.getCategories();
    }


    @GetMapping("/{id}")
    public Categorie findCategorieById(@PathVariable String id) {
        return categorieService.getCategorie(id);
    }


    @PostMapping("/add")
    public void addCategorie(@RequestBody Categorie categorie) {
        categorieService.ajouterCategorie(categorie);
    }


    @PutMapping("/update")
    public void updateCategorie(@RequestBody Categorie categorie) {
        categorieService.modifierCategorie(categorie);
    }


    @DeleteMapping("/delete/{id}")
    public void deleteCategorie(@PathVariable String id) {
        categorieService.supprimerCategorie(id);
    }
}
