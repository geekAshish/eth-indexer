
// use prisma it will be easy 
CREATE TABLE users (
    id INTEGER SERIAL PRIMARY KEY,
    username VARCHAR(255),
    password VARCHAR(255) NOT NULL,
    depositeAddress VARCHAR(255) NOT NULL,
    privateKey VARCHAR(255) NOT NULL,
    balance VARCHAR(255) NOT NULL,
)