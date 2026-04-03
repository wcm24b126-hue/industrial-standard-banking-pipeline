package com.example.demo.model;

import jakarta.persistence.*;
import lombok.*;

@Entity // Tells Spring: "This is a database table"
@Table(name = "Accounts") // Tells Spring: "The table name is Accounts"
@Getter @Setter // Automatically creates your Getters and Setters
public class Account {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer accountId;
    
    private String accountNumber;
    private Double balance;
    private String accountType;
    private String status;
}