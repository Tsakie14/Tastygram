// db.js
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

// Function to open SQLite database
export async function openDb() {
  return open({
    filename: './tastygram.db', // this file already exists
    driver: sqlite3.Database,
  });
}
