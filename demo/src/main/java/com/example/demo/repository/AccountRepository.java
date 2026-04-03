package com.example.demo.repository;

import com.example.demo.model.Account;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.query.Procedure;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface AccountRepository extends JpaRepository<Account, Integer> {

    @Procedure(procedureName = "sp_Deposit")
    void executeDeposit(
        @Param("AccountNumber") String accountNumber, 
        @Param("Amount") Double amount, 
        @Param("Description") String description
    );

    @Procedure(procedureName = "sp_Withdraw")
    void executeWithdraw(
        @Param("AccountNumber") String accountNumber, 
        @Param("Amount") Double amount, 
        @Param("Description") String description
    );

    @Procedure(procedureName = "sp_Transfer")
    void executeTransfer(
        @Param("FromAccount") String fromAccount, 
        @Param("ToAccount") String toAccount, 
        @Param("Amount") Double amount, 
        @Param("Description") String description
    );
}