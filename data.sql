INSERT INTO career(code,name) VALUES ('187-3','Ingenieria Informatica');
INSERT INTO study_plan(code,date,"careerCode") VALUES ('187-3',default,'187-3');
INSERT INTO level(number,"studyPlanCode") VALUES 
  (1,'187-3'),
  (2,'187-3'),
  (3,'187-3');

INSERT INTO subject(code,name) VALUES 
  ('LIN100', 'INGLES TECNICO I'),
  ('FIS100', 'FISICA I'),
  ('INF110', 'INTRODUCCION A LA INFORMATICA'),
  ('INF119', 'ESTRUCTURAS DISCRETAS'),
  ('MAT101', 'CALCULO I'),

  ('LIN101', 'INGLES TECNICO II'),
  ('FIS102', 'FISICA II'),
  ('INF120', 'PROGRAMACION I'),
  ('MAT103', 'ALGEBRA LINEAL'),
  ('MAT102', 'CALCULO II'),
  
  ('ADM100', 'ADMINISTRACION'),
  ('FIS200', 'FISICA III'),
  ('INF211', 'ARQUITECTURA DE COMPUTADORAS'),
  ('INF210', 'PROGRAMACION II'),
  ('MAT207', 'ECUACIONES DIFERENCIALES');

INSERT INTO plan_subject(credits,"subjectCode","levelNumber","levelStudyPlanCode") VALUES
  (4,'LIN100',1,'187-3'),
  (6,'FIS100',1,'187-3'),
  (5,'INF110',1,'187-3'),
  (5,'INF119',1,'187-3'),
  (5,'MAT101',1,'187-3'),

  (4,'LIN101',2,'187-3'),
  (6,'FIS102',2,'187-3'),
  (5,'INF120',2,'187-3'),
  (5,'MAT103',2,'187-3'),
  (5,'MAT102',2,'187-3'),
  
  (4,'ADM100',3,'187-3'),
  (6,'FIS200',3,'187-3'),
  (5,'INF211',3,'187-3'),
  (5,'INF210',3,'187-3'),
  (5,'MAT207',3,'187-3');

