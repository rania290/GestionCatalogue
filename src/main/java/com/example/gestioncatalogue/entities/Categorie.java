package com.example.gestioncatalogue.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Categorie {
    @Id

    private String id;
    private String nom;
    @JsonIgnore

    @OneToMany(mappedBy = "categorie" ,cascade = CascadeType.ALL)
    List<Produit> produits;
}