package com.example.gestioncatalogue.repository;

import com.example.gestioncatalogue.entities.Categorie;
import com.example.gestioncatalogue.entities.Produit;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
@Repository
public interface ProduitRepository extends CrudRepository<Produit, Long>{

    List<Produit> findByNomContains(String nom);
    @Query ("select p from Produit  p where p.categorie.id=:x")
    List<Produit> rechercherParCategorie (@Param("x") String idCategorie);

}