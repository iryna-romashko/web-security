import sqlite3
import bcrypt

conn = sqlite3.connect('database.db')
cursor = conn.cursor()

cursor.execute('''
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    password TEXT NOT NULL
)
''')

# Хешування пароля
password = 'password123'
hashed = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())

cursor.execute('INSERT INTO users (username, password) VALUES (?, ?)', ('admin', hashed))

conn.commit()
conn.close()

print("Database initialized with hashed password.")
