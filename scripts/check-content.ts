import { getContentChecklist } from '../lib/checklist.server';

const items = getContentChecklist();
const missingRequired = items.filter((item) => item.required && !item.filled);
const missingOptional = items.filter((item) => !item.required && !item.filled);
const filledCount = items.filter((item) => item.filled).length;

console.log('\n=== DEV PORTFOLIO CONTENT CHECKLIST ===\n');
console.log(`Total tracked fields: ${items.length}`);
console.log(`Filled: ${filledCount}`);
console.log(`Unfilled required: ${missingRequired.length}`);
console.log(`Unfilled optional: ${missingOptional.length}\n`);

if (missingRequired.length > 0) {
  console.log('REQUIRED (must be filled before production launch):');
  for (const item of missingRequired) {
    console.log(`  [REQUIRED] ${item.section} -> ${item.label}`);
    console.log(`             File: ${item.file}`);
    console.log(`             Current: ${item.currentValue}\n`);
  }
}

if (missingOptional.length > 0) {
  console.log('OPTIONAL (hidden in production until filled):');
  for (const item of missingOptional) {
    console.log(`  [OPTIONAL] ${item.section} -> ${item.label}`);
    console.log(`             File: ${item.file}`);
    console.log(`             Current: ${item.currentValue}\n`);
  }
}

if (missingRequired.length > 0) {
  console.error(
    `Exiting with code 1 because ${missingRequired.length} required field(s) remain unfilled.\n`
  );
  process.exit(1);
}

console.log('All required content fields are filled.\n');
