CREATE DATABASE IF NOT EXISTS garat_shkolles
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE garat_shkolles;

CREATE TABLE teams (
  team_id INT AUTO_INCREMENT PRIMARY KEY,
  team_name VARCHAR(80) NOT NULL UNIQUE,
  class_name VARCHAR(20) NOT NULL,
  captain_name VARCHAR(100) NOT NULL
);

CREATE TABLE students (
  student_id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  class_name VARCHAR(20) NOT NULL,
  email_demo VARCHAR(120) UNIQUE
);

-- Tabela lidhëse: teams dhe students kanë marrëdhënie N:M.
CREATE TABLE team_members (
  team_id INT NOT NULL,
  student_id INT NOT NULL,
  joined_on DATE NOT NULL DEFAULT (CURRENT_DATE),
  PRIMARY KEY (team_id, student_id),
  CONSTRAINT fk_tm_team FOREIGN KEY (team_id) REFERENCES teams(team_id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_tm_student FOREIGN KEY (student_id) REFERENCES students(student_id)
    ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE competitions (
  competition_id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  category VARCHAR(30) NOT NULL,
  competition_date DATE NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'Planifikuar',
  CONSTRAINT chk_comp_category CHECK (category IN ('Akademike','Sport','Kulturore')),
  CONSTRAINT chk_comp_status CHECK (status IN ('Planifikuar','Aktive','Përfunduar'))
);

-- Tabela lidhëse: teams dhe competitions kanë marrëdhënie N:M.
CREATE TABLE participations (
  participation_id INT AUTO_INCREMENT PRIMARY KEY,
  team_id INT NOT NULL,
  competition_id INT NOT NULL,
  registered_on DATE NOT NULL DEFAULT (CURRENT_DATE),
  status VARCHAR(20) NOT NULL DEFAULT 'Regjistruar',
  CONSTRAINT uq_team_competition UNIQUE (team_id, competition_id),
  CONSTRAINT fk_part_team FOREIGN KEY (team_id) REFERENCES teams(team_id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_part_comp FOREIGN KEY (competition_id) REFERENCES competitions(competition_id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT chk_part_status CHECK (status IN ('Regjistruar','Pranuar','Tërhequr'))
);

CREATE TABLE results (
  result_id INT AUTO_INCREMENT PRIMARY KEY,
  participation_id INT NOT NULL UNIQUE,
  points INT NOT NULL DEFAULT 0,
  position_no INT,
  comment_text VARCHAR(200),
  CONSTRAINT fk_result_part FOREIGN KEY (participation_id)
    REFERENCES participations(participation_id)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT chk_points CHECK (points >= 0),
  CONSTRAINT chk_position CHECK (position_no IS NULL OR position_no > 0)
);
