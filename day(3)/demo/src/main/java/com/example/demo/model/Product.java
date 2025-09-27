package com.example.demo.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

@Entity
@Table(name = "product")
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id; // Primary key for Product table

    private String productName;
    private Double price;

    @ManyToOne
    @JoinColumn(name = "bill_no")
    @JsonBackReference
    private Billing billing; // Foreign key linking to BillModule

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }

    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }

    public Billing getBillModule() { return billing; }
    public void setBillModule(Billing billModule) { this.billing = billModule; }
}
