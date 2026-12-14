-- ============================================================
-- Techbird Labs — MySQL Database Schema
-- Run this against your MySQL 8+ database before deploying
-- with DB_DRIVER=mysql.
-- ============================================================

CREATE DATABASE IF NOT EXISTS techbird_labs
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE techbird_labs;

CREATE TABLE IF NOT EXISTS leads (
  id VARCHAR(36) PRIMARY KEY,
  type ENUM('quote', 'demo', 'brochure') NOT NULL DEFAULT 'quote',
  status ENUM('New', 'Contacted', 'Quoted', 'Won', 'Lost') NOT NULL DEFAULT 'New',
  name VARCHAR(120) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  email VARCHAR(160) NULL,
  business_type VARCHAR(120) NULL,
  services JSON NULL,
  budget_range VARCHAR(80) NULL,
  message TEXT NULL,
  attachment_name VARCHAR(255) NULL,
  attachment_size INT NULL,
  preferred_date VARCHAR(40) NULL,
  preferred_slot VARCHAR(60) NULL,
  wizard_summary TEXT NULL,
  source_page VARCHAR(180) NULL,
  notes TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_leads_status (status),
  INDEX idx_leads_type (type),
  INDEX idx_leads_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
