-- STEP 1 Database Creation
CREATE DATABASE BankDB;
GO
USE BankDB;
GO

-- STEP 2 Tables
CREATE TABLE Accounts (
    AccountID INT PRIMARY KEY IDENTITY(1,1),
    AccountNumber NVARCHAR(20) UNIQUE NOT NULL,
    AccountHolder NVARCHAR(100) NOT NULL,
    Balance DECIMAL(18, 2) DEFAULT 0.00
);

CREATE TABLE Transactions (
    TransactionID INT PRIMARY KEY IDENTITY(1,1),
    AccountID INT FOREIGN KEY REFERENCES Accounts(AccountID),
    TransactionType NVARCHAR(20),
    Amount DECIMAL(18, 2),
    BalanceBefore DECIMAL(18, 2),
    BalanceAfter DECIMAL(18, 2),
    TransactionDate DATETIME DEFAULT GETDATE(),
    Description NVARCHAR(255)
);
GO

-- STEP 3 Stored Procedures (The Logic)
CREATE PROCEDURE sp_Deposit
    @AccountNumber NVARCHAR(20),
    @Amount DECIMAL(18,2),
    @Description NVARCHAR(255)
AS
BEGIN
    DECLARE @OldBalance DECIMAL(18,2);
    SELECT @OldBalance = Balance FROM Accounts WHERE AccountNumber = @AccountNumber;
    UPDATE Accounts SET Balance = Balance + @Amount WHERE AccountNumber = @AccountNumber;
    INSERT INTO Transactions (AccountID, TransactionType, Amount, BalanceBefore, BalanceAfter, Description)
    SELECT AccountID, 'Deposit', @Amount, @OldBalance, @OldBalance + @Amount, @Description
    FROM Accounts WHERE AccountNumber = @AccountNumber;
END;
GO