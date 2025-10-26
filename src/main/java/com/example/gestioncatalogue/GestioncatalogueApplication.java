package com.example.gestioncatalogue;

import com.example.gestioncatalogue.entities.Categorie;
import com.example.gestioncatalogue.entities.Produit;
import com.example.gestioncatalogue.repository.CategorieRepository;
import com.example.gestioncatalogue.repository.ProduitRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.util.UUID;

@SpringBootApplication
public class GestioncatalogueApplication {

CommandLineRunner runner(ProduitRepository produitRepository, CategorieRepository categorieRepository)
    {
        return args -> {
            categorieRepository.save(new Categorie(UUID.randomUUID().toString(), "informatique",null)
            );
            categorieRepository.save(
                    Categorie.builder()
                            .nom("electronique")
                            .id(UUID.randomUUID().toString())
                            .build()
            );
            produitRepository.save(
                    Produit.builder()
                            .nom("pc portable")
                            .prix(3000)
                            .quantite(5)
                            .categorie(categorieRepository.findByNom("informatique"))
                            .build()
            );
            produitRepository.save(
                    Produit.builder()
                            .nom("Imprimante")
                            .prix(300)
                            .quantite(5)
                            .categorie(categorieRepository.findByNom("informatique"))
                            .build()
            );
            produitRepository.save(
                    Produit.builder()
                            .nom("machine à laver")
                            .prix(4000)
                            .quantite(5)
                            .categorie(categorieRepository.findByNom("electronique"))
                            .build()
            );
        };
    }
    public static void main(String[] args) {
        SpringApplication.run(GestioncatalogueApplication.class, args);
    }
}

