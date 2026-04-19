import { setTimeout } from 'timers/promises';

async function test() {
  await setTimeout(2000); // give server time to start
  try {
    const res = await fetch('http://localhost:3000/api/names');
    console.log('Status:', res.status);
    console.log('Body:', await res.text());
  } catch (e: any) {
    console.log('Fetch error:', e.message);
  }
}

test();
