import * as fs from 'fs';

let content = fs.readFileSync('src/data/quizData.ts', 'utf8');

const replacements = [
  { from: /\$H_2O\$/g, to: 'H₂O' },
  { from: /\$H\^\+\$/g, to: 'H⁺' },
  { from: /\$OH\^-\$/g, to: 'OH⁻' },
  { from: /\$Cl\^-\$/g, to: 'Cl⁻' },
  { from: /\$CO_3\^\{2-\}\$/g, to: 'CO₃²⁻' },
  { from: /\$SO_4\^\{2-\}\$/g, to: 'SO₄²⁻' },
  { from: /\$Al_2O_3\$/g, to: 'Al₂O₃' },
  { from: /\$SiO_2\$/g, to: 'SiO₂' },
  { from: /\$MgO\$/g, to: 'MgO' },
  { from: /\$SiC\$/g, to: 'SiC' },
  { from: /\$TaC\$/g, to: 'TaC' },
  { from: /\$A\$/g, to: 'A' },
  { from: /\$Z\$/g, to: 'Z' },
  { from: /\$Al\$/g, to: 'Al' },
  { from: /\$Fe\$/g, to: 'Fe' },
  { from: /\$800 - 1000\^\\\\circ C\$/g, to: '800 - 1000°C' },
  { from: /\$1250 - 1450\^\\\\circ C\$/g, to: '1250 - 1450°C' },
  { from: /\$1580 - 1800\^\\\\circ C\$/g, to: '1580 - 1800°C' },
  { from: /\$2000 - 2200\^\\\\circ C\$/g, to: '2000 - 2200°C' },
  { from: /\$1580\^\\\\circ C\$/g, to: '1580°C' },
  { from: /\$1800\^\\\\circ C\$/g, to: '1800°C' },
];

for (const rep of replacements) {
  content = content.replace(rep.from, rep.to);
}

const remaining = content.match(/\$[^$]+\$/g);
if (remaining) {
    console.log("Still remaining:", [...new Set(remaining)]);
} else {
    console.log("No LaTeX wrappers left!");
}

fs.writeFileSync('src/data/quizData.ts', content);
