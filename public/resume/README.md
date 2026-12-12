# Résumé PDF

Place your résumé PDF at:

`/public/resume/Devanand_Madhavaram_CV.pdf`

If this file is missing:

- In **development**, the Résumé block flags it clearly and links to `/dev/content-checklist`.
- In **production**, the Résumé block hides automatically so visitors never encounter a dead download link.
- `npm run check:content` reports the missing PDF as a required item.
