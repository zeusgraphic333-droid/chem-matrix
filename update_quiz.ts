import * as fs from 'fs';

const content = fs.readFileSync('src/data/quizData.ts', 'utf8');

const newChemistry = `  chemistry: [
    {
      id: 1,
      question: "Which of the following statements accurately distinguishes a chemical compound from a mixture?",
      options: [
        "In a compound, substances retain their individual physical properties, whereas in a mixture, they do not.",
        "A compound can be easily separated using physical techniques like filtration, while a mixture requires chemical reactions.",
        "A compound consists of two or more different elements chemically bonded together with entirely different properties, whereas a mixture consists of substances that are not chemically joined and keep their own properties.",
        "A mixture always has a fixed, invariable ratio of its components, whereas the composition of a compound can vary depending on its preparation."
      ],
      correctAnswer: 2,
      explanation: "This tests the fundamental distinction between mixtures and compounds. Options A, B, and D flip the actual properties; it is mixtures that retain individual properties, can be separated physically, and have variable ratios. Compounds form new substances with new properties through chemical bonding and have fixed atomic ratios (e.g., $H_2O$)."
    },
    {
      id: 2,
      question: "According to the periodic table classification, which set of properties is characteristic of metals?",
      options: [
        "Dull appearance, high brittleness, non-malleability, and a tendency to gain electrons forming negative ions.",
        "High shiny luster, high ductility, good conductivity of heat and electricity, and a tendency to lose electrons forming positive ions.",
        "High malleability, dull appearance, poor conductivity of heat, and existence primarily as gases at room temperature.",
        "Shiny appearance but highly brittle, acting as poor conductors of electricity, and found adjacent to the zigzag line."
      ],
      correctAnswer: 1,
      explanation: "Metals are fundamentally characterized by their ability to lose electrons (electropositivity) and their physical traits like luster, ductility, and conductivity. Option A describes nonmetals, while Option D describes metalloids (like silicon) which sit on the zigzag line."
    },
    {
      id: 3,
      question: "When examining the atomic structure of an element, how is the mass number ($A$) determined?",
      options: [
        "It is equal to the number of electrons orbiting the nucleus.",
        "It is the sum of the number of protons and electrons in a neutral atom.",
        "It is equal to the number of protons found in the nucleus ($Z$).",
        "It is the sum of the number of protons and the number of neutrons found in the nucleus."
      ],
      correctAnswer: 3,
      explanation: "The mass of an atom is concentrated almost entirely in its nucleus. Protons and neutrons have significant mass, while electrons have negligible mass. Therefore, Mass Number ($A$) = Protons + Neutrons. Option C describes the Atomic Number ($Z$)."
    },
    {
      id: 4,
      question: "Based on the aqueous definitions of acids and bases, how is an alkaline substance (base) identified in a solution?",
      options: [
        "It breaks down into hydrogen ions ($H^+$) and turns blue litmus paper red.",
        "It acts as a solvent for organic materials and reduces the pH of the solution below 7.",
        "It breaks down into hydroxide ions ($OH^-$), feels slippery, and turns red litmus paper blue.",
        "It completely neutralizes any aqueous solution, shifting the pH strictly to 7.0."
      ],
      correctAnswer: 2,
      explanation: "A base (alkaline) releases $OH^-$ ions in water, ranges from pH 7-14, feels slippery (like soapy water), and turns red litmus blue. Option A defines an acid."
    },
    {
      id: 5,
      question: "A water quality analyst is testing various samples. Sample X has a pH of 2.4, and Sample Y has a pH of 6.0. Which of the following conclusions is correct?",
      options: [
        "Sample X is a stronger acid than Sample Y because a lower pH value indicates a higher concentration of hydrogen ions.",
        "Sample Y is a stronger acid than Sample X because a higher pH value on the 0-7 scale indicates stronger acidity.",
        "Both samples are considered bases since they fall below the neutral pH of 7.",
        "Sample X is a weak base, while Sample Y is a neutral substance closely resembling human blood."
      ],
      correctAnswer: 0,
      explanation: "The pH scale for acids runs from 0 to 7. A critical concept is that the lower the pH value, the stronger the acid. Therefore, 2.4 is significantly more acidic than 6.0."
    },
    {
      id: 6,
      question: "Which of the following scenarios is the primary cause of thermal pollution in aquatic ecosystems?",
      options: [
        "The excessive use of agricultural pesticides and fertilizers that wash into nearby rivers.",
        "The emission of radioactive radiation from nuclear power plant mining operations.",
        "The removal and discharge of hot waste water into rivers, typically from power plants and industrial cooling processes.",
        "The accumulation of non-biodegradable plastics and solid domestic wastes along coastlines."
      ],
      correctAnswer: 2,
      explanation: "Thermal pollution specifically refers to the degradation of water quality by any process that changes ambient water temperature, usually the discharge of heated water from industrial plants. Option A is land/water chemical pollution, and Option D is solid waste pollution."
    },
    {
      id: 7,
      question: "The \"Three R's\" (Reduce, Reuse, Recycle) are universally recognized as the greatest prevention strategy for which specific type of pollution?",
      options: [
        "Air pollution",
        "Land pollution",
        "Radiation pollution",
        "Noise pollution"
      ],
      correctAnswer: 1,
      explanation: "While recycling helps the environment generally, the lecture specifically identifies the \"Three R's\" (Reduce Waste, Reuse things, Recycle things) as the greatest prevention method specifically for Land Pollution, combating the accumulation of solid industrial and domestic waste."
    },
    {
      id: 8,
      question: "When utilizing thermosetting adhesives in an industrial application, what is considered a significant disadvantage of this class of adhesives?",
      options: [
        "They harden solely by the evaporation of a solvent or water content, requiring extended drying times.",
        "They require highly specific metering and mixing of one- or two-part systems to ensure the resultant mixture is homogeneous.",
        "They melt and lose structural integrity upon cooling from a melt state.",
        "They are inherently weak and are only suitable for temporary bonding of paper and light wood."
      ],
      correctAnswer: 1,
      explanation: "Thermosetting adhesives cross-link chemically. If the resin and hardener are not metered and mixed perfectly, the chemical reaction will fail, resulting in a weak bond. Option A and C describe thermoplastic adhesives, and Option D describes natural adhesives."
    },
    {
      id: 9,
      question: "An adhesive is produced from organic materials such as bone, starch, and natural gums. Which of the following properties is characteristic of this type of adhesive?",
      options: [
        "It is highly expensive and requires complex organic solvents to activate.",
        "It develops tack quickly but generally has low strength properties and is water-soluble.",
        "It sets by a chemical cross-linking reaction that requires careful metering of an epoxy and a hardener.",
        "It is classified as an elastomeric adhesive and is supplied as pressure-sensitive tapes."
      ],
      correctAnswer: 1,
      explanation: "Natural adhesives (vegetables, animals, starch) are inexpensive, easy to apply, develop tack quickly, but suffer from low structural strength and are usually water-soluble. Option C is a thermoset, and Option D is elastomeric."
    },
    {
      id: 10,
      question: "Which of the following adhesives is classified as an elastomeric adhesive?",
      options: [
        "Polyvinyl acetate",
        "Urea-formaldehyde",
        "Sodium silicate",
        "Styrene-butadiene rubber"
      ],
      correctAnswer: 3,
      explanation: "Elastomeric adhesives are based on synthetic or natural rubbers. Styrene-butadiene rubber is a classic elastomer. Polyvinyl acetate is thermoplastic; Urea-formaldehyde is thermosetting; Sodium silicate is a natural inorganic adhesive."
    },
    {
      id: 11,
      question: "During the synthesis of a polymer, it is observed that small molecules such as water ($H_2O$) or ammonia ($NH_3$) are split off as byproducts. Which type of polymerization has occurred?",
      options: [
        "Addition polymerization",
        "Condensation polymerization",
        "Radical separation polymerization",
        "Elastomeric vulcanization"
      ],
      correctAnswer: 1,
      explanation: "In condensation polymerization, monomers join together and lose a small molecule (like water, alcohol, or carbon dioxide) as a byproduct. In contrast, addition polymerization incorporates all atoms of the monomer into the final polymer chain without any loss."
    },
    {
      id: 12,
      question: "A manufacturer is selecting a polymer for a product that must be repeatedly softened, reshaped, and molded upon heating. Which class of polymer is exclusively suited for this requirement?",
      options: [
        "Thermosetting plastics",
        "Natural inorganic polymers",
        "Thermoplastics",
        "Polybenzimidazole"
      ],
      correctAnswer: 2,
      explanation: "Thermoplastics are defined by their ability to become elastic and flexible above a certain temperature, allowing them to be repeatedly melted and reshaped. Thermosets, once chemically bonded, will burn or degrade rather than melt if reheated."
    },
    {
      id: 13,
      question: "Lycra, gaskets, and vehicle tires require materials that can stretch rapidly under tension to several times their original length. Which polymer group possesses this high flexibility and elasticity?",
      options: [
        "Thermosets",
        "Thermoplastics",
        "Elastomers",
        "Refractory polymers"
      ],
      correctAnswer: 2,
      explanation: "Elastomers are polymers joined by specific chemical bonds that give them extreme elasticity, allowing them to stretch and recover their original shape perfectly, which is vital for tires and flexible clothing."
    },
    {
      id: 14,
      question: "In the production of flat (sheet) glass and container glass, what are the essential raw materials required?",
      options: [
        "Quartz, borax, and limestone.",
        "Quartz, limestone, and soda ash (sodium carbonate).",
        "Clay, washing soda, and calcium silicate.",
        "Silica powder, sodium silicate, and high-alumina cement."
      ],
      correctAnswer: 1,
      explanation: "Standard soda-lime glass (used for sheets and containers) requires silica (quartz) as the former, soda ash as the flux to lower melting temperature, and limestone to act as a stabilizer to improve chemical durability. Option A represents materials for fiberglass."
    },
    {
      id: 15,
      question: "Why are glass raw materials wetted with a few percent of caustic soda solution before entering the mixer?",
      options: [
        "To lower the overall melting point of the silica inside the rotary kiln.",
        "To initiate an exothermic reaction that pre-heats the batch.",
        "To build a thin film around the particles, preventing segregation during storage and mixing.",
        "To increase the viscosity of the molten glass in the float process."
      ],
      correctAnswer: 2,
      explanation: "Because raw materials (except cullet) are ground to specific sizes, wetting them with caustic soda creates a cohesive film that holds the distinct particles together, ensuring the batch remains thoroughly mixed and homogeneous before melting."
    },
    {
      id: 16,
      question: "In the float process for producing sheet glass, what material is used in the bath to allow the soft glass to spread uniformly to the required thickness?",
      options: [
        "Molten aluminum",
        "Molten tin",
        "Distilled water",
        "Molten lead"
      ],
      correctAnswer: 1,
      explanation: "The float glass process involves floating molten glass over a bath of molten tin. Tin is chosen because it has a high specific gravity (so glass floats on it) and does not react with the glass at operating temperatures."
    },
    {
      id: 17,
      question: "A specific type of fiberglass is required for an application involving elevated electrical resistance. Which type of fiberglass should be selected?",
      options: [
        "A-type",
        "C-type",
        "E-type",
        "T-type"
      ],
      correctAnswer: 2,
      explanation: "E-type (Electrical) fiberglass is specifically engineered for elevated electrical resistance. A-type is multipurpose, C-type is chemical resistant, and T-type is for high thermal resistance."
    },
    {
      id: 18,
      question: "During the dry process of manufacturing Portland cement, the raw materials are burnt in a rotary kiln to form clinker. What is the approximate temperature range required to complete these reactions?",
      options: [
        "$800 - 1000^\\circ C$",
        "$1250 - 1450^\\circ C$",
        "$1580 - 1800^\\circ C$",
        "$2000 - 2200^\\circ C$"
      ],
      correctAnswer: 1,
      explanation: "To successfully fuse limestone and clay into cement clinker (calcium silicates), the rotary kiln must reach $1250 - 1450^\\circ C$. Option C ($1580^\\circ C$) refers to the temperature at which refractory materials remain unmelted."
    },
    {
      id: 19,
      question: "After the cement clinker is produced and finely ground, why is 4 to 5% of gypsum added to the final product?",
      options: [
        "To lower the cost of the final cement product.",
        "To increase the whiteness and decorative appeal of the cement.",
        "To prevent the segregation problem of cement during packaging.",
        "To regulate the setting time of the cement."
      ],
      correctAnswer: 3,
      explanation: "Without gypsum, Portland cement would set almost instantly when mixed with water (flash set). Gypsum retards the hydration reaction, allowing workers sufficient time to pour and shape the concrete."
    },
    {
      id: 20,
      question: "Which type of cement is obtained by mixing two parts by weight of silica powder with one part of sodium silicate, and is primarily used for lining chemical apparatuses?",
      options: [
        "High alumina cement",
        "Portland slag cement",
        "Acid-resistant cement",
        "White cement"
      ],
      correctAnswer: 2,
      explanation: "Acid-resistant cement is formed from silica and sodium silicate. Because it resists all acids (except hydrofluoric acid), it is critical for chemical laboratories and lining chemical apparatuses."
    },
    {
      id: 21,
      question: "Portland slag cement possesses certain advantages and disadvantages compared to ordinary Portland cement. Which of the following is a true statement regarding its application?",
      options: [
        "It is highly recommended for reinforced concrete structures due to its superior strength.",
        "It is primarily used for decorative work because of its pristine white finish.",
        "It is inferior to ordinary Portland cement in many properties and is recommended NOT to be used in reinforced concrete structures.",
        "It is utilized exclusively in the manufacture of kilns and furnaces operating above $1800^\\circ C$."
      ],
      correctAnswer: 2,
      explanation: "While slag cement is cheaper and has high water resistance, its overall mechanical properties make it unsuitable for critical load-bearing applications like reinforced concrete. It is instead used for less critical tasks like lining walls."
    },
    {
      id: 22,
      question: "Which application method for a glaze suspension in water is standardly used for glazing sanitary ware?",
      options: [
        "Pouring",
        "Spraying",
        "Brushing",
        "Dipping"
      ],
      correctAnswer: 1,
      explanation: "Glaze application methods are specific to the product geometry. Spraying (using a gun) ensures an even coat over the complex, large curves of sanitary ware. Pouring is used for flat tiles, and brushing for small artware."
    },
    {
      id: 23,
      question: "Refractory materials are crucial in high-temperature industrial applications. Which of the following is NOT a defining characteristic of a refractory material?",
      options: [
        "They remain unmelted up to at least $1580^\\circ C$.",
        "They are chemically inert.",
        "They fuse and warp easily to mold to the shape of the furnace at working temperatures.",
        "They are strong enough to withstand weight, wear, slags, and resist spalling."
      ],
      correctAnswer: 2,
      explanation: "The primary purpose of a refractory material is its complete resistance to heat. They specifically do NOT fuse or warp at working temperatures, allowing them to maintain the structural integrity of furnaces and kilns."
    },
    {
      id: 24,
      question: "In cathodic protection of metallic structures such as steel fuel tanks and ship hulls, bars of certain metals are attached to the steel. Which set of metals is commonly used for this purpose?",
      options: [
        "Copper, Silver, or Gold",
        "Magnesium, Zinc, or Aluminum",
        "Iron, Lead, or Nickel",
        "Platinum, Titanium, or Tin"
      ],
      correctAnswer: 1,
      explanation: "Cathodic protection requires a \"sacrificial anode\"—a metal with a higher oxidation potential than steel (iron). Magnesium, Zinc, and Aluminum will corrode first, sacrificing themselves to protect the underlying steel structure."
    },
    {
      id: 25,
      question: "The relative volume of the atoms of a metal compared to the volume of its oxide molecules significantly affects its corrosion rate. Why does aluminum ($Al$) resist progressive corrosion while iron ($Fe$) does not?",
      options: [
        "Aluminum forms an oxide film of greater volume than the underlying metal, protecting it from further corrosion, while iron forms an oxide film with less volume.",
        "Iron forms an oxide film that is completely insoluble in water, causing it to flake off rapidly, while aluminum's oxide is highly soluble.",
        "Iron has a lower oxidation potential than aluminum, causing it to react instantly with nitrogen in the air.",
        "Aluminum requires a highly acidic environment to form any oxide film, which is rarely present in standard atmospheres."
      ],
      correctAnswer: 0,
      explanation: "When aluminum oxidizes, the resulting $Al_2O_3$ has a greater volume, creating a tightly packed, impenetrable layer that seals the metal inside from further oxygen. Iron oxide (rust) has a smaller volume, causing it to crack and expose fresh iron to progressive corrosion."
    }
  ],`;

const startIndex = content.indexOf('  chemistry: [');
const endIndex = content.indexOf('  design: [');

if (startIndex !== -1 && endIndex !== -1) {
  const updatedContent = content.substring(0, startIndex) + newChemistry + '\n' + content.substring(endIndex);
  fs.writeFileSync('src/data/quizData.ts', updatedContent);
  console.log('Successfully updated quizData.ts');
} else {
  console.error('Could not find chemistry or design arrays in quizData.ts');
}
