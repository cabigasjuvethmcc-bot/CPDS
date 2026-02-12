/* ============================================================
   Online Personal Data Sheet (PDS) - MSSQL Database Design
   - Creates database
   - Creates tables only (no Laravel)
   - SSMS compatible
   ============================================================ */

IF DB_ID(N'CPDS') IS NULL
BEGIN
    CREATE DATABASE [CPDS];
END
GO

USE [CPDS];
GO

/* =========================
   TABLE: applicants
   ========================= */
IF OBJECT_ID(N'dbo.applicants', N'U') IS NOT NULL DROP TABLE dbo.applicants;
GO

CREATE TABLE dbo.applicants
(
    ApplicantID       BIGINT IDENTITY(1,1) NOT NULL,
    ApplicantGUID     UNIQUEIDENTIFIER NOT NULL CONSTRAINT DF_applicants_ApplicantGUID DEFAULT NEWID(),

    LastName          NVARCHAR(100) NOT NULL,
    FirstName         NVARCHAR(100) NOT NULL,
    MiddleName        NVARCHAR(100) NULL,
    Suffix            NVARCHAR(20)  NULL,

    BirthDate         DATE NULL,
    Sex               NVARCHAR(20) NULL,
    CivilStatus       NVARCHAR(30) NULL,
    Nationality       NVARCHAR(60) NULL,

    Email             NVARCHAR(254) NULL,
    MobileNo          NVARCHAR(30) NULL,
    TelephoneNo       NVARCHAR(30) NULL,

    AddressLine1      NVARCHAR(200) NULL,
    AddressLine2      NVARCHAR(200) NULL,
    City              NVARCHAR(100) NULL,
    Province          NVARCHAR(100) NULL,
    PostalCode        NVARCHAR(20)  NULL,

    CreatedAt         DATETIME2(0) NOT NULL CONSTRAINT DF_applicants_CreatedAt DEFAULT SYSUTCDATETIME(),
    UpdatedAt         DATETIME2(0) NOT NULL CONSTRAINT DF_applicants_UpdatedAt DEFAULT SYSUTCDATETIME(),

    CONSTRAINT PK_applicants PRIMARY KEY CLUSTERED (ApplicantID),
    CONSTRAINT UQ_applicants_ApplicantGUID UNIQUE (ApplicantGUID)
);
GO

CREATE INDEX IX_applicants_Name
ON dbo.applicants (LastName, FirstName, MiddleName);
GO

CREATE INDEX IX_applicants_Email
ON dbo.applicants (Email)
WHERE Email IS NOT NULL;
GO


/* =========================
   TABLE: education
   ========================= */
IF OBJECT_ID(N'dbo.education', N'U') IS NOT NULL DROP TABLE dbo.education;
GO

CREATE TABLE dbo.education
(
    EducationID       BIGINT IDENTITY(1,1) NOT NULL,
    ApplicantID       BIGINT NOT NULL,

    Level             NVARCHAR(50) NOT NULL,
    SchoolName        NVARCHAR(200) NOT NULL,
    SchoolAddress     NVARCHAR(200) NULL,

    Degree            NVARCHAR(150) NULL,
    FieldOfStudy      NVARCHAR(150) NULL,
    StartDate         DATE NULL,
    EndDate           DATE NULL,
    IsCurrent         BIT NOT NULL CONSTRAINT DF_education_IsCurrent DEFAULT (0),

    Honors            NVARCHAR(200) NULL,

    CreatedAt         DATETIME2(0) NOT NULL CONSTRAINT DF_education_CreatedAt DEFAULT SYSUTCDATETIME(),
    UpdatedAt         DATETIME2(0) NOT NULL CONSTRAINT DF_education_UpdatedAt DEFAULT SYSUTCDATETIME(),

    CONSTRAINT PK_education PRIMARY KEY CLUSTERED (EducationID),
    CONSTRAINT FK_education_applicants FOREIGN KEY (ApplicantID)
        REFERENCES dbo.applicants (ApplicantID)
        ON DELETE CASCADE
);
GO

CREATE INDEX IX_education_ApplicantID
ON dbo.education (ApplicantID, Level);
GO


/* =========================
   TABLE: work_experience
   ========================= */
IF OBJECT_ID(N'dbo.work_experience', N'U') IS NOT NULL DROP TABLE dbo.work_experience;
GO

CREATE TABLE dbo.work_experience
(
    WorkExperienceID  BIGINT IDENTITY(1,1) NOT NULL,
    ApplicantID       BIGINT NOT NULL,

    CompanyName       NVARCHAR(200) NOT NULL,
    CompanyAddress    NVARCHAR(200) NULL,
    JobTitle          NVARCHAR(150) NOT NULL,
    EmploymentType    NVARCHAR(50) NULL,
    StartDate         DATE NULL,
    EndDate           DATE NULL,
    IsCurrent         BIT NOT NULL CONSTRAINT DF_work_experience_IsCurrent DEFAULT (0),

    MonthlySalary     DECIMAL(18,2) NULL,
    SalaryGrade       NVARCHAR(30) NULL,

    Duties            NVARCHAR(MAX) NULL,

    CreatedAt         DATETIME2(0) NOT NULL CONSTRAINT DF_work_experience_CreatedAt DEFAULT SYSUTCDATETIME(),
    UpdatedAt         DATETIME2(0) NOT NULL CONSTRAINT DF_work_experience_UpdatedAt DEFAULT SYSUTCDATETIME(),

    CONSTRAINT PK_work_experience PRIMARY KEY CLUSTERED (WorkExperienceID),
    CONSTRAINT FK_work_experience_applicants FOREIGN KEY (ApplicantID)
        REFERENCES dbo.applicants (ApplicantID)
        ON DELETE CASCADE
);
GO

CREATE INDEX IX_work_experience_ApplicantID
ON dbo.work_experience (ApplicantID, StartDate DESC);
GO


/* =========================
   TABLE: skills
   ========================= */
IF OBJECT_ID(N'dbo.skills', N'U') IS NOT NULL DROP TABLE dbo.skills;
GO

CREATE TABLE dbo.skills
(
    SkillID           BIGINT IDENTITY(1,1) NOT NULL,
    ApplicantID       BIGINT NOT NULL,

    SkillName         NVARCHAR(150) NOT NULL,
    SkillType         NVARCHAR(50) NULL,
    ProficiencyLevel  TINYINT NULL,
    YearsExperience   DECIMAL(4,1) NULL,

    CreatedAt         DATETIME2(0) NOT NULL CONSTRAINT DF_skills_CreatedAt DEFAULT SYSUTCDATETIME(),
    UpdatedAt         DATETIME2(0) NOT NULL CONSTRAINT DF_skills_UpdatedAt DEFAULT SYSUTCDATETIME(),

    CONSTRAINT PK_skills PRIMARY KEY CLUSTERED (SkillID),
    CONSTRAINT FK_skills_applicants FOREIGN KEY (ApplicantID)
        REFERENCES dbo.applicants (ApplicantID)
        ON DELETE CASCADE
);
GO

CREATE INDEX IX_skills_ApplicantID
ON dbo.skills (ApplicantID, SkillName);
GO


/* =========================
   TABLE: references
   Note: "REFERENCES" is a reserved keyword, so we use applicant_references.
   ========================= */
IF OBJECT_ID(N'dbo.applicant_references', N'U') IS NOT NULL DROP TABLE dbo.applicant_references;
GO

CREATE TABLE dbo.applicant_references
(
    ReferenceID       BIGINT IDENTITY(1,1) NOT NULL,
    ApplicantID       BIGINT NOT NULL,

    FullName          NVARCHAR(200) NOT NULL,
    Relationship      NVARCHAR(100) NULL,
    Company           NVARCHAR(200) NULL,
    JobTitle          NVARCHAR(150) NULL,

    Email             NVARCHAR(254) NULL,
    MobileNo          NVARCHAR(30) NULL,
    TelephoneNo       NVARCHAR(30) NULL,
    Address           NVARCHAR(300) NULL,

    CreatedAt         DATETIME2(0) NOT NULL CONSTRAINT DF_applicant_references_CreatedAt DEFAULT SYSUTCDATETIME(),
    UpdatedAt         DATETIME2(0) NOT NULL CONSTRAINT DF_applicant_references_UpdatedAt DEFAULT SYSUTCDATETIME(),

    CONSTRAINT PK_applicant_references PRIMARY KEY CLUSTERED (ReferenceID),
    CONSTRAINT FK_applicant_references_applicants FOREIGN KEY (ApplicantID)
        REFERENCES dbo.applicants (ApplicantID)
        ON DELETE CASCADE
);
GO

CREATE INDEX IX_applicant_references_ApplicantID
ON dbo.applicant_references (ApplicantID, FullName);
GO
