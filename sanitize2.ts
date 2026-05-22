import * as fs from 'fs';

let content = fs.readFileSync('src/data/quizData.ts', 'utf8');

const replacements = [
  { from: '$H_2O$', to: 'H₂O' },
  { from: '$H^+$', to: 'H⁺' },
  { from: '$OH^-$', to: 'OH⁻' },
  { from: '$Cl^-$', to: 'Cl⁻' },
  { from: '$CO_3^{2-}$', to: 'CO₃²⁻' },
  { from: '$SO_4^{2-}$', to: 'SO₄²⁻' },
  { from: '$Al_2O_3$', to: 'Al₂O₃' },
  { from: '$SiO_2$', to: 'SiO₂' },
  { from: '$MgO$', to: 'MgO' },
  { from: '$SiC$', to: 'SiC' },
  { from: '$TaC$', to: 'TaC' },
  { from: '$A$', to: 'A' },
  { from: '$Z$', to: 'Z' },
  { from: '$Al$', to: 'Al' },
  { from: '$Fe$', to: 'Fe' },
  { from: '$NH_3$', to: 'NH₃' },
  { from: '$+$', to: '+' },
  { from: '$-$', to: '-' },
  { from: '$800 - 1000^\\\\circ C$', to: '800 - 1000°C' },
  { from: '$1250 - 1450^\\\\circ C$', to: '1250 - 1450°C' },
  { from: '$1580 - 1800^\\\\circ C$', to: '1580 - 1800°C' },
  { from: '$2000 - 2200^\\\\circ C$', to: '2000 - 2200°C' },
  { from: '$1580^\\\\circ C$', to: '1580°C' },
  { from: '$1800^\\\\circ C$', to: '1800°C' }
];

for (const rep of replacements) {
  content = content.split(rep.from).join(rep.to);
}

const remaining = content.match(/\$[^$]+\$/g);
if (remaining) {
    console.log("Still remaining:", [...new Set(remaining)]);
} else {
    console.log("No LaTeX wrappers left!");
}

fs.writeFileSync('src/data/quizData.ts', content);
