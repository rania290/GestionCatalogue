package com.example.gestioncatalogue.controller;

import com.example.gestioncatalogue.entities.Produit;
import com.example.gestioncatalogue.service.IServiceProduit;
import com.example.gestioncatalogue.service.ProduitService;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.AllArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/product")
@AllArgsConstructor
@CrossOrigin("*")
public class ProduitController {

    private IServiceProduit ProduitService;

    @GetMapping("/all")
    public List<Produit> findALLProduits() {
        return ProduitService.getProduits();
    }

    @GetMapping("/{id}")
    public Produit findProduitById(@PathVariable Long id) {
        return ProduitService.getProduit(id);
    }

    @GetMapping("/cat/{id}")
    public List<Produit> rechercherParCategorie(@PathVariable String id) {
        return ProduitService.getProduitsParCategorie(id);
    }

    @GetMapping("/search")
    public List<Produit> getProduitsParMotCle(@RequestParam String mc) {
        return ProduitService.getProduitsParMotCle(mc);

    }

    @DeleteMapping("/delete/{id}")
    public void deleteProduit(@PathVariable Long id) {
        ProduitService.supprimerProduit(id);
    }

    @PostMapping(value = "/add", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public void addProduit(@RequestParam String produit,
                           @RequestParam(value = "file", required = false) MultipartFile file) throws IOException {
        Produit produit1 = new ObjectMapper().readValue(produit, Produit.class);

        if (file != null && !file.isEmpty()) {
            String nomPhoto = ProduitService.uploadImage(file);
            produit1.setPhoto(nomPhoto);
        }

        ProduitService.ajouterProduit(produit1);
    }


    @PutMapping("/update")
    public void updateProduit(@RequestBody Produit produit) {
        ProduitService.modifierProduit(produit);
    }

    @GetMapping(value = "/image/{id}", produces = MediaType.IMAGE_JPEG_VALUE)
    public byte[] getImage(@PathVariable Long id) throws IOException {
        return ProduitService.getImage(id);
    }

}
