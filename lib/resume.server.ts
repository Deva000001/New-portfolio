import fs from 'node:fs';
import path from 'node:path';

export function resumePdfExists(): boolean {
  const resumePath = path.join(
    /*turbopackIgnore: true*/ process.cwd(),
    'public',
    'resume',
    'Devanand_Madhavaram_CV.pdf'
  );
  return fs.existsSync(resumePath);
}
