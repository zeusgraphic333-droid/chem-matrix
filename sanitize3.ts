import * as fs from 'fs';

let content = fs.readFileSync('src/data/quizData.ts', 'utf8');

content = content.replace(/\$800 - 1000\^\\circ C\$/g, '800 - 1000°C');
content = content.replace(/\$1250 - 1450\^\\circ C\$/g, '1250 - 1450°C');
content = content.replace(/\$1580 - 1800\^\\circ C\$/g, '1580 - 1800°C');
content = content.replace(/\$2000 - 2200\^\\circ C\$/g, '2000 - 2200°C');
content = content.replace(/\$1580\^\\circ C\$/g, '1580°C');
content = content.replace(/\$1800\^\\circ C\$/g, '1800°C');

const remaining = content.match(/\$[^$]+\$/g);
if (remaining) {
    console.log("Still remaining:", [...new Set(remaining)]);
} else {
    console.log("No LaTeX wrappers left!");
}

fs.writeFileSync('src/data/quizData.ts', content);
