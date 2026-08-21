const { Client } = require('pg');

async function setup() {
  const client = new Client({ connectionString: 'postgresql://postgres:23082004@localhost:5432/postgres' });
  try {
    await client.connect();
    await client.query('CREATE DATABASE ai365_chatbot');
    console.log('Database created');
  } catch (e) {
    if (e.code === '42P04') {
        console.log('Database already exists');
    } else {
        console.error(e);
    }
  } finally {
    await client.end();
  }
}

setup();
