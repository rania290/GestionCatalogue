package com.example.gestioncatalogue.service;

import com.example.gestioncatalogue.entities.Produit;
import com.example.gestioncatalogue.repository.ProduitRepository;
import lombok.AllArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Optional;

@Service
@AllArgsConstructor
public class ProduitService implements IServiceProduit {

    @Autowired
    private ProduitRepository produitRepository;

    @Override
    public void ajouterProduit(Produit p) {
        produitRepository.save(p);
    }

    @Override
    public void modifierProduit(Produit p) {
        produitRepository.save(p);
    }

    @Override
    public void supprimerProduit(long id) {
        produitRepository.deleteById(id);
    }

    @Override
    public Produit getProduit(long id) {
        Optional<Produit> produit = produitRepository.findById(id);
        return produit.orElse(null);
    }

    @Override
    public List<Produit> getProduits() {
        return (List<Produit>) produitRepository.findAll();
    }

    @Override
    public List<Produit> getProduitsParMotCle(String nom) {
        return produitRepository.findByNomContains(nom);
    }

    @Override
    public List<Produit> getProduitsParCategorie(String idCategorie) {
        return produitRepository.rechercherParCategorie(idCategorie);
    }

    @Override
    public String uploadImage(MultipartFile file) throws IOException {
        String name = file.getOriginalFilename();
        String newname = System.currentTimeMillis() + "_" + name;
        Path p = Paths.get(System.getProperty("user.home") + "/Image/");

        if (!Files.exists(p)) {
            Files.createDirectories(p);
        }

        Path pfile = p.resolve(newname);
        Files.write(pfile, file.getBytes());
        return newname;
    }

    @Override
    public byte[] getImage(Long id) throws IOException {
        String nomPhoto=produitRepository.findById(id).get().getPhoto();
        Path p= Paths.get(System.getProperty("user.home")+"/Image/"+nomPhoto );
        return Files.readAllBytes(p);
    }
}