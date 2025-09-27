package com.example.demo.controller;

import com.example.demo.model.Billing;
import com.example.demo.model.Product;
import com.example.demo.repository.BillingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/billing")
public class BillingController {
    @Autowired
    private BillingRepository billingRepository;

    @PostMapping("/add")
    public Billing createBill(@RequestBody Billing billing) {
        if(billing.getProducts() != null){
            for (Product product : billing.getProducts()) {
                product.setBillModule(billing);
            }
        }
        return billingRepository.save(billing);
    }

}
