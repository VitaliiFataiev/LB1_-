CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(64) UNIQUE,
  password VARCHAR(64)
);

CREATE TABLE IF NOT EXISTS flags (
  id INT PRIMARY KEY AUTO_INCREMENT,
  value VARCHAR(255) NOT NULL
);

INSERT INTO users (username, password) VALUES
('alice', 'alice123'),
('bob', 'qwerty'),
('charlie', 'charlie'),
('david', '32250170a0dca92d53ec9624f336ca24'),
('eva', 'e10adc3949ba59abbe56e057f20f883e'),
('frank', '0d107d09f5bbe40cade3de5c71e9e9b7'),
('grace', '40be4e59b9a2a2b5dffb918c0e86b3d7'),
('henry', '7c6a180b36896a0a8c02787eeafb0e4c'),
('irene', 'e99a18c428cb38d5f260853678922e03'),
('jack', 'd0763edaa9d9bd2a9516280e9044d885'),
('kate', '8621ffdbc5698829397d97767ac13db3'),
('leo', '0571749e2ac330a7455809c6b0e7af90'),
('mia', '3bf1114a986ba87ed28fc1b5884fc2f8'),
('nick', '37b4e2d82900d5e94b8da524fbeb33c0'),
('olivia', '8afa847f50a716e64932d995c8e7435a');

INSERT INTO flags (value) VALUES
('FLAG{SQLI_SUCCESS_2025}');