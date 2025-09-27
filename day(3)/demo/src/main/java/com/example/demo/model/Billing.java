package com.example.demo.model;

import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "billing")
public class Billing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long billno; // Primary Key

    private String customerName;
    private LocalDateTime timestamp;

    @OneToMany(mappedBy = "billing", cascade = CascadeType.ALL,orphanRemoval = true)
    @JsonManagedReference
    private List<Product> products; // List of products in this bill

    // Getters & Setters
    public Long getBillno() { return billno; }
    public void setBillno(Long billno) { this.billno = billno; }

    public String getCustomerName() { return customerName; }
    public void setCustomerName(String customerName) { this.customerName = customerName; }

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }

    public List<Product> getProducts() { return products; }
    public void setProducts(List<Product> products) { this.products = products; }
}
