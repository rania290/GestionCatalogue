package com.example.gestioncatalogue.service;

import com.example.gestioncatalogue.entities.Produit;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface IServiceProduit {
    void ajouterProduit(Produit p);
    void modifierProduit(Produit p);
    void supprimerProduit(long id);
    Produit getProduit(long id);
    List<Produit> getProduits();
    List<Produit> getProduitsParMotCle(String nom);
    List<Produit> getProduitsParCategorie(String idCategorie);
    String uploadImage(MultipartFile file) throws IOException;
    byte[] getImage(Long id) throws IOException;
}