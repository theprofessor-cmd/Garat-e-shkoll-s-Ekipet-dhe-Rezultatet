USE garat_shkolles;

INSERT INTO teams (team_name,class_name,captain_name) VALUES
('Alfa','X-1','Arti Demo'),('Beta','X-2','Bora Demo'),
('Gamma','X-3','Dren Demo'),('Delta','X-4','Era Demo'),
('Epsilon','X-5','Lira Demo');

INSERT INTO students (full_name,class_name,email_demo) VALUES
('Arti Demo','X-1','arti.demo@example.test'),
('Bora Demo','X-2','bora.demo@example.test'),
('Dren Demo','X-3','dren.demo@example.test'),
('Era Demo','X-4','era.demo@example.test'),
('Lira Demo','X-5','lira.demo@example.test');

INSERT INTO team_members (team_id,student_id) VALUES
(1,1),(2,2),(3,3),(4,4),(5,5);

INSERT INTO competitions (title,category,competition_date,status) VALUES
('Kuizi i diturisë','Akademike','2026-12-12','Planifikuar'),
('Gara e matematikës','Akademike','2026-12-15','Planifikuar'),
('Turneu sportiv','Sport','2026-12-18','Planifikuar'),
('Gara e debatit','Kulturore','2026-12-19','Planifikuar'),
('Gara e programimit','Akademike','2026-12-20','Planifikuar');

INSERT INTO participations (team_id,competition_id,status) VALUES
(1,1,'Regjistruar'),(2,1,'Regjistruar'),(3,2,'Pranuar'),
(4,3,'Regjistruar'),(5,5,'Regjistruar');

INSERT INTO results (participation_id,points,position_no,comment_text) VALUES
(1,90,1,'Rezultat demonstrues'),(2,78,2,'Rezultat demonstrues'),
(3,85,1,'Rezultat demonstrues'),(4,70,2,'Rezultat demonstrues'),
(5,88,1,'Rezultat demonstrues');
