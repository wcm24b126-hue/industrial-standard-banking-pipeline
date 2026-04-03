package com.example.demo.controller;

import com.example.demo.repository.AccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bank")
@CrossOrigin(origins = "*") // Allows your React UI to connect safely
public class BankController {

    @Autowired
    private AccountRepository accountRepository;

    // 1. DEPOSIT ENDPOINT
    @PostMapping("/deposit")
    public String deposit(@RequestParam String accNum, @RequestParam Double amount) {
        try {
            accountRepository.executeDeposit(accNum, amount, "Web Portal Deposit");
            return "✅ Deposit Successful for " + accNum;
        } catch (Exception e) {
            return "❌ Error: " + e.getMessage();
        }
    }

    // 2. WITHDRAW ENDPOINT
    @PostMapping("/withdraw")
    public String withdraw(@RequestParam String accNum, @RequestParam Double amount) {
        try {
            // This is now fully active and talking to sp_Withdraw
            accountRepository.executeWithdraw(accNum, amount, "Web Portal Withdrawal");
            return "✅ Withdrawal Successful for " + accNum;
        } catch (Exception e) {
            return "❌ Error: " + e.getMessage();
        }
    }

    // 3. TRANSFER ENDPOINT
    @PostMapping("/transfer")
    public String transfer(@RequestParam String fromAcc, @RequestParam String toAcc, @RequestParam Double amount) {
        try {
            // This is fully active and talking to sp_Transfer
            accountRepository.executeTransfer(fromAcc, toAcc, amount, "Web Portal Transfer");
            return "✅ Transfer Successful to " + toAcc;
        } catch (Exception e) {
            return "❌ Error: " + e.getMessage();
        }
    }
}