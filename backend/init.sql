CREATE TABLE IF NOT EXISTS users ( 
  id SERIAL PRIMARY KEY, 
  firebase_uid TEXT UNIQUE NOT NULL, 
  email TEXT, 
  name TEXT, 
  created_at TIMESTAMPTZ DEFAULT now() 
); 
CREATE TABLE IF NOT EXISTS attempts ( 
  id SERIAL PRIMARY KEY, 
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE, 
  test_name TEXT NOT NULL, 
  score INT NOT NULL, 
  total INT NOT NULL, 
  answers JSONB, 
  finished_at TIMESTAMPTZ DEFAULT now() 
); 
