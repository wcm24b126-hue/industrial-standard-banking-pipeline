🏦 UNIVOTEC Bank - Core Banking Transaction System

Author: Ashan Dhanushka

Institution: University of Vocational Technology (UNIVOTEC)

Degree Program: B.Tech in Web and Creative Media
📑 Project Overview

This project is a full-stack, enterprise-grade banking transaction simulator. It demonstrates the complete data lifecycle of financial operations (Deposits, Withdrawals, and Transfers) across a robust three-tier architecture. The system is designed to meet industrial standards for security, data integrity, and resource-efficient performance.
🏗️ Technology Stack & Architecture

The system utilizes a decoupled, microservices-ready architecture:

    Frontend (Client Tier): React.js, Vite, Tailwind CSS (Managed via pnpm)

    Backend (Application Tier): Java 21, Spring Boot 4.0.5, Spring Data JPA, Hibernate

    Database (Data Tier): Microsoft SQL Server 2017 Express Edition

Why this Architecture?

The technology choices were deliberately aligned with modern enterprise standards while remaining highly optimized for resource-constrained development environments. Vite and pnpm were utilized for the frontend build process to minimize RAM overhead and dramatically reduce module installation times compared to traditional Webpack/NPM setups. Spring Boot handles the business logic, providing a battle-tested, multithreaded environment typical of global financial institutions.
⚙️ Step-by-Step Implementation Guide
Phase 1: Database Engineering (SQL Server)

    Schema Design: Created a relational database (BankDB) featuring normalized tables for Accounts and Transactions.

    Stored Procedures: Business logic for financial math was pushed down to the database layer via Stored Procedures (sp_Deposit, sp_Withdraw, sp_Transfer). This centralizes logic and reduces network payload.

    Network Configuration: Manually enabled TCP/IP protocols via SQL Server Configuration Manager and bound the engine to Port 1433 to allow external JDBC communication.

    Security Hardening: Configured "Mixed Mode Authentication" and provisioned a dedicated BankManager SQL login with least-privilege access, avoiding the use of the default sa (System Administrator) account.

Phase 2: Application API (Spring Boot)

    Dependency Management: Configured Maven (pom.xml) with Spring Web, Spring Data JPA, and the Microsoft JDBC Driver.

    Data Source Configuration: Mapped the application.properties to securely route to the local SQL Server using encrypted credentials and explicit dialect mapping (SQLServerDialect).

    Repository Pattern: Abstracted database operations using JpaRepository. Mapped the Java methods directly to the SQL Stored Procedures using the @Procedure annotation.

    RESTful Controllers: Developed stateless API endpoints (@PostMapping) to handle incoming HTTP requests from the client. Configured Cross-Origin Resource Sharing (@CrossOrigin) to securely permit frontend communication.

Phase 3: Client Interface (React & Tailwind)

    Rapid Scaffolding: Initialized a modern React environment utilizing the Vite build tool.

    Component State Management: Implemented React Hooks (useState) to manage transaction parameters, UI loading states, and asynchronous server responses.

    Utility-First Styling: Designed a responsive, accessible, and clean Teller Dashboard using Tailwind CSS, mimicking a professional internal banking portal.

    Fetch API Integration: Engineered asynchronous JavaScript functions to transmit JSON payloads to the Spring Boot endpoints and handle network exceptions gracefully.

🔒 Security Implementation

    SQL Injection Prevention: By strictly utilizing Spring Data JPA's @Param bindings and mapping directly to compiled SQL Stored Procedures, the system is fundamentally immune to standard SQL injection attacks. The raw parameters are never concatenated into executable query strings.

    Network Isolation: The Spring Boot API acts as a secure proxy. The React frontend never connects directly to the database. All database credentials remain hidden on the server.

    CORS Policies: The backend explicitly defines which origins are permitted to make requests, preventing unauthorized domains from hijacking the API.

⚖️ ACID Properties Compliance

Financial systems require absolute data integrity. This project strictly adheres to the ACID paradigm:

    Atomicity ("All or Nothing"): The sp_Transfer stored procedure ensures that both the deduction from the sender and the addition to the receiver happen as a single, indivisible unit of work. If the server crashes mid-transfer, the entire operation rolls back.

    Consistency: Database constraints (e.g., ensuring an account balance never drops below zero during a withdrawal) guarantee that the database only transitions from one valid state to another.

    Isolation: SQL Server’s default Read Committed isolation level ensures that concurrent transactions (e.g., two tellers withdrawing from the same account simultaneously) do not read uncommitted "dirty" data from each other, preventing race conditions.

    Durability: Once the Spring Boot API returns a "Success" message to the React UI, the transaction has been permanently written to the SQL Server transaction log on the physical disk. It will survive a sudden power loss.

📈 Scalability: Express vs. Enterprise Edition

This prototype was successfully deployed using SQL Server Express. Express is highly appropriate for university research, prototyping, and small-scale applications because it is free, lightweight, and teaches the exact same T-SQL syntax as the premium versions.

However, in a real-world, high-frequency banking deployment, upgrading to SQL Server Enterprise Edition would unlock critical capabilities:

    Resource Utilization: Express limits the database engine to 1 GB of RAM and 4 CPU cores. Enterprise utilizes unlimited hardware resources, essential for processing thousands of transactions per second (TPS).

    High Availability (AlwaysOn): Enterprise allows for asynchronous database clustering across multiple geographic regions. If the main server farm goes offline, the backup farm takes over instantly with zero data loss.

    Transparent Data Encryption (TDE): While this project uses secure connections, Enterprise enables "Encryption at Rest"—meaning the physical .mdf and .ldf database files on the hard drive are heavily encrypted, protecting the bank against physical server theft.

    In-Memory OLTP: Enterprise allows specific tables to be stored entirely in RAM, executing stored procedures via compiled C code rather than standard SQL, drastically reducing transaction latency.