import * as fs from 'fs';

const dataToAdd = `
    ,{
      id: 26,
      question: "How are elements with similar chemical properties organized within the periodic table?",
      options: [
        "They are placed in the same horizontal row, known as a period.",
        "They are placed in the same horizontal row, known as a group.",
        "They are placed in the same vertical column, known as a period.",
        "They are placed in the same vertical column, known as a group."
      ],
      correctAnswer: 3,
      explanation: "The periodic table organizes elements based on the properties they have in common. Vertical columns are called groups, and elements in the same group have similar chemical properties. Horizontal rows are called periods."
    },
    {
      id: 27,
      question: "When analyzing an unknown element, it is found to be brittle, a poor conductor of electricity, and tends to form negative ions during chemical bonding. Where is this element most likely located on the periodic table, and what is its classification?",
      options: [
        "On the left side; Metal.",
        "On the right side; Nonmetal.",
        "In the central block; Transition metal.",
        "Along the zigzag line; Metalloid."
      ],
      correctAnswer: 1,
      explanation: "Nonmetals are located on the right side of the periodic table. They are characterized as being brittle and non-conductors of heat and electricity. During chemical bonding, they tend to gain electrons, forming negative ions."
    },
    {
      id: 28,
      question: "A laboratory technician is testing an unknown aqueous solution. The solution feels slippery to the touch and turns red litmus paper blue. Based on these observations, what is the nature of the solution and its probable pH range?",
      options: [
        "Acidic; pH 0-7.",
        "Acidic; pH 7-14.",
        "Basic; pH 0-7.",
        "Basic; pH 7-14."
      ],
      correctAnswer: 3,
      explanation: "A base is characterized by feeling slippery (like soapy water) and turning red litmus paper blue. On the pH scale, bases have a pH range from 7 to 14."
    },
    {
      id: 29,
      question: "According to environmental chemistry principles, which of the following activities are considered primary sources of air pollution?",
      options: [
        "The excessive use of agricultural fertilizers and pesticides.",
        "Power and heat generation, transportation, and the burning of solid wastes.",
        "The discharge of hot wastewater from power plants into rivers.",
        "The use of heavy machinery in soundproof rooms."
      ],
      correctAnswer: 1,
      explanation: "Air pollution is the presence of harmful solid, liquid, or gaseous substances in the atmosphere. Its major sources specifically include power and heat generation, the burning of solid wastes, industrial processes, and transportation. Option A describes land pollution, and Option C describes thermal pollution."
    },
    {
      id: 30,
      question: "Which of the following is considered an effective engineering method for preventing industrial water pollution before it reaches natural bodies of water?",
      options: [
        "Transferring noise-producing industries away from cities.",
        "Minimizing the use of agricultural pesticides.",
        "Cooling the wastewater before releasing it into the river.",
        "Treatment of wastes before discharge."
      ],
      correctAnswer: 3,
      explanation: "To prevent water pollution, it is crucial to treat wastes before discharging them into river water. Cooling wastewater addresses thermal pollution specifically, while minimizing pesticides relates to land pollution."
    },
    {
      id: 31,
      question: "From a materials science perspective, how is an adhesive fundamentally defined?",
      options: [
        "A substance that melts upon heating to fuse metallic joints.",
        "A continuous glass coat covering the surface of a ceramic body.",
        "A substance capable of holding at least two surfaces together in a strong and permanent manner.",
        "A polymer that stretches under tension and perfectly recovers its shape."
      ],
      correctAnswer: 2,
      explanation: "An adhesive is formally defined as a substance capable of holding at least two surfaces (substrates) together in a strong and permanent manner."
    },
    {
      id: 32,
      question: "Elastomeric adhesives are widely used in applications requiring flexibility. In which physical forms are these synthetic adhesives typically supplied to the industry?",
      options: [
        "Solely as dry powders to be mixed with water.",
        "As solutions in organic solvents, latex cements, dispersions, and pressure-sensitive tapes.",
        "Only as single-component melts that harden upon cooling.",
        "Exclusively as inorganic liquids like sodium silicate."
      ],
      correctAnswer: 1,
      explanation: "Elastomeric adhesives may be supplied in multiple forms, including solutions in organic solvents, latex cement, dispersions, pressure-sensitive tapes, and solvent-free liquids or pastes. Options A and D represent natural adhesives, and Option C describes thermoplastic adhesives."
    },
    {
      id: 33,
      question: "How do thermoplastic adhesives primarily achieve their hardened, bonded state?",
      options: [
        "Through a chemical cross-linking reaction requiring careful metering of a hardener.",
        "By cooling from a melt state or through the evaporation of a solvent or water content.",
        "By the addition of a chemical catalyst that triggers polycondensation.",
        "Through vulcanization using high heat and sustained pressure."
      ],
      correctAnswer: 1,
      explanation: "Thermoplastic adhesives are single-component systems that harden upon cooling from a melt state, or by the evaporation of a solvent or water content (like common household wood glues). They do not require chemical cross-linking, which is a trait of thermosetting adhesives."
    },
    {
      id: 34,
      question: "The structural integrity of a polymer is derived from its chemical building blocks. What is the precise term for the small molecules that link together to form a long polymer chain?",
      options: [
        "Monomers",
        "Isomers",
        "Elastomers",
        "Polypeptides"
      ],
      correctAnswer: 0,
      explanation: "A polymer is defined as a long molecule made up of lots of small molecules called monomers. \\"Poly\\" means many, and \\"mer\\" means repeat unit."
    },
    {
      id: 35,
      question: "During the synthesis of certain polymers, atoms from the reacting molecules are split off as secondary products. Which of the following sets of molecules represents typical byproducts of condensation polymerization?",
      options: [
        "Hydrogen gas and pure oxygen.",
        "Sodium hydroxide and hydrochloric acid.",
        "Water, alcohol, ammonia, or carbon dioxide.",
        "Ethylene and propylene."
      ],
      correctAnswer: 2,
      explanation: "In condensation polymerization, some of the atoms of the monomer are split off in the reaction as byproducts such as water, alcohol, ammonia, or carbon dioxide. In addition polymerization, no atoms are lost."
    },
    {
      id: 36,
      question: "Thermosetting plastics (thermosets) are extensively used in structural applications. What defines their mechanical behavior compared to other polymer types?",
      options: [
        "They exhibit high mechanical and physical strength but have notably poor elasticity.",
        "They can be repeatedly melted, reshaped, and cooled without structural degradation.",
        "They possess extreme elasticity and can stretch to several times their original length.",
        "They are water-soluble and rely on weak physical bonds for their structure."
      ],
      correctAnswer: 0,
      explanation: "Thermosets are made by polymers joined together by chemical bonds. They are characterized by having high mechanical and physical strength compared with thermoplastics or elastomers, but they have poor elasticity."
    },
    {
      id: 37,
      question: "In the float process for manufacturing flat (sheet) glass, at approximately what temperature does the soft molten glass leave the furnace before overflowing into the continuous ribbon process?",
      options: [
        "600°C",
        "1050°C",
        "1500°C",
        "1800°C"
      ],
      correctAnswer: 1,
      explanation: "In the float process, soft glass from the glass furnace overflows at a temperature of about 1050°C to be drawn into a ribbon by cooled steel rollers."
    },
    {
      id: 38,
      question: "What is the primary mechanical process used to convert molten glass into fiberglass?",
      options: [
        "Floating the molten glass on a bath of liquid tin and stretching it with rollers.",
        "Pressing a solid glass gob into a mold using compressed air.",
        "Annealing the glass in a Lehr oven until it naturally splinters into fine threads.",
        "Introducing molten glass into a rapidly spinning cup with small holes, followed by blowing air to stretch the streams into fibers."
      ],
      correctAnswer: 3,
      explanation: "Fiberglass forming is achieved by introducing molten glass into a spinning cup containing small holes. As it rotates at high speed, it forms glass streams, and blown air converts them into fibers."
    },
    {
      id: 39,
      question: "During the manufacturing of glass containers, the continuous flow of softened glass from the furnace is first cut into specific, individual portions before entering the molds. What are these individual portions called?",
      options: [
        "Cullets",
        "Frits",
        "Gobs",
        "Ingots"
      ],
      correctAnswer: 2,
      explanation: "In the production of glass containers, the softened glass from the furnace is cut into individual lumps known as \\"gobs\\". These gobs then move into molds to be blown into the required shape."
    },
    {
      id: 40,
      question: "The foundation of modern construction relies heavily on Portland cement. Which two primary raw materials are essential for its production by the dry process?",
      options: [
        "Limestone and clay.",
        "Silica sand and sodium carbonate.",
        "Calcium silicate and washing soda.",
        "High-alumina clay and gypsum."
      ],
      correctAnswer: 0,
      explanation: "The manufacture of Portland cement necessitates two primary raw materials: limestone and clay. These are crushed, mixed, and burnt in rotary kilns to produce clinker."
    },
    {
      id: 41,
      question: "A civil engineer is designing a concrete structure that will be exposed to severe seawater and sulphate attacks, and also requires a rapid rate of setting. Which type of cement must be specified?",
      options: [
        "Ordinary Portland cement",
        "Portland slag cement",
        "White cement",
        "High alumina cement"
      ],
      correctAnswer: 3,
      explanation: "High alumina cements are specifically characterized by their rapid rate of setting and their high resistance to seawater and sulphate attacks."
    },
    {
      id: 42,
      question: "Refractory materials are designed to withstand extreme environments. What are the most common chemical bases used in the manufacture of these heat-resistant materials?",
      options: [
        "Organic polymers and synthetic resins.",
        "Metallic alloys composed of iron and zinc.",
        "Oxides and graphite, with modern applications utilizing borides and nitrides.",
        "Carbonate and bicarbonate salts."
      ],
      correctAnswer: 2,
      explanation: "The most common refractory materials are manufactured from oxides and graphite (carbon). For more modern, advanced applications, borides and nitrides are used."
    },
    {
      id: 43,
      question: "The physical state of a metal significantly influences its susceptibility to corrosion. Which of the following conditions will most likely accelerate the corrosion process of a metallic structure?",
      options: [
        "Subjecting the metal to bending stresses, hammering, and mechanical strains.",
        "Ensuring a perfectly smooth, stress-free surface.",
        "Utilizing a metal of exceptionally high purity.",
        "Operating the metal structure in a completely dry atmosphere."
      ],
      correctAnswer: 0,
      explanation: "The physical state of the metal is a major factor in corrosion. Metals that are subjected to bending stresses, hammering, and strains are highly liable to corrode. Pure metals and dry atmospheres prevent corrosion."
    },
    {
      id: 44,
      question: "Why do metallic constructions, such as ship hulls, corrode significantly faster in seawater compared to fresh water?",
      options: [
        "Seawater maintains a consistently higher average temperature than fresh water.",
        "Seawater contains a high concentration of aggressive ions such as $Cl^-$, $OH^-$, $CO_3^{2-}$, and $SO_4^{2-}$.",
        "Seawater naturally contains corrosion inhibitors that adversely react with ship paint.",
        "Seawater has a substantially lower dissolved oxygen content."
      ],
      correctAnswer: 1,
      explanation: "The presence of aggressive ions in the medium heavily impacts corrosion. Metallic constructions corrode more in sea-water than in fresh water specifically because of the presence of $Cl^-$, $OH^-$, $CO_3^{2-}$, and $SO_4^{2-}$ ions."
    },
    {
      id: 45,
      question: "Glazing is a critical final step in the production of many ceramic goods. Which of the following accurately describes the primary functional purposes of applying a glaze?",
      options: [
        "It increases the porosity of the ceramic body to allow it to absorb ambient moisture.",
        "It acts as a sacrificial anode to prevent the underlying ceramic from rusting.",
        "It provides a hard, non-absorbent, easily cleaned surface while protecting the body from erosion and applying color.",
        "It lowers the melting point of the ceramic body so it can be fired in lower-temperature kilns."
      ],
      correctAnswer: 2,
      explanation: "The main purposes of glazing are to provide a hard, non-absorbent surface that is easily cleaned, to apply a colored surface, and to protect the ceramic body from possible erosion or corrosion."
    },
    {
      id: 46,
      question: "From a chemical and environmental perspective, how is \\"air pollution\\" formally defined?",
      options: [
        "The emission of greenhouse gases exclusively from industrial power plants.",
        "The presence of any solid, liquid, or gaseous substance, including noise and radioactive radiation, in the atmosphere that is harmful to humans.",
        "The destruction of the earth's surface through poor agricultural practices.",
        "The introduction of hot waste water into surrounding rivers and streams."
      ],
      correctAnswer: 1,
      explanation: "Air pollution is defined as the presence of any solid, liquid, or gaseous substance—including noise and radioactive radiation—in the atmosphere which is harmful to humans."
    },
    {
      id: 47,
      question: "Polymers are ubiquitous in both nature and industry. Which of the following lists contains ONLY naturally occurring polymers?",
      options: [
        "Polyurethane, Teflon, and Polystyrene.",
        "Rubber, Cellulose, Wool, and Starch.",
        "Nylon, Proteins, and Polyethylene.",
        "Silk, Polyvinyl chloride (PVC), and Silicone."
      ],
      correctAnswer: 1,
      explanation: "Natural polymers include materials found in nature such as rubber, cellulose, wool, starch, and proteins. Options containing Polyurethane, Teflon, Nylon, or PVC list synthetic polymers produced from petroleum-based raw materials."
    },
    {
      id: 48,
      question: "In the glass manufacturing industry, \\"cullet\\" is frequently added to the raw material batch. What is cullet, and what is its primary operational benefit?",
      options: [
        "It is an inorganic dye used to impart specific colors to the glass.",
        "It is a specialized form of sodium carbonate that increases the final hardness of the glass.",
        "It is crushed, broken recycled glass that significantly lowers the energy consumption required for melting.",
        "It is a refractory material used to line the furnace and protect it from the molten glass."
      ],
      correctAnswer: 2,
      explanation: "Cullet consists of crushed, broken glass. Its addition to the raw batch (usually 30% to 60%) is highly beneficial because it lowers energy consumption during the melting process."
    },
    {
      id: 49,
      question: "White cement is highly valued for prestige construction projects and decorative work. How does its structural strength generally compare to that of ordinary Portland cement?",
      options: [
        "It is significantly higher due to specialized high-temperature firing.",
        "It is generally lower than that of ordinary Portland cement.",
        "It is identical, offering the exact same load-bearing capacities.",
        "It fluctuates depending entirely on the amount of water mixed on-site."
      ],
      correctAnswer: 1,
      explanation: "While white cement is excellent for decorative work and prestige projects, a key characteristic is that its strength is generally lower than that of ordinary Portland cement."
    },
    {
      id: 50,
      question: "When analyzing an alkaline solution (a base) on the pH scale, how does the numerical value correlate with the strength of the base?",
      options: [
        "A base falls strictly between pH 0 and 7; the lower the number, the stronger the base.",
        "A base falls between pH 7 and 14; a lower numerical value indicates a stronger base.",
        "A base falls strictly at pH 7.0; any deviation indicates acidity.",
        "A base falls between pH 7 and 14; a higher pH value indicates a stronger base."
      ],
      correctAnswer: 3,
      explanation: "Bases have a pH ranging from 7 to 14. Crucially, a higher pH value on this side of the scale indicates a stronger base. Conversely, for acids (pH 0-7), a lower value indicates a stronger acid."
    }
`;

const fileStr = fs.readFileSync('src/data/quizData.ts', 'utf8');

const targetStr = `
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
  ],
  design: [`;

const updatedTargetStr = `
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
    }${dataToAdd}
  ],
  design: [`;

if (fileStr.includes(targetStr.trim())) {
    const updated = fileStr.replace(targetStr.trim(), updatedTargetStr.trim());
    fs.writeFileSync('src/data/quizData.ts', updated);
    console.log("Success");
} else {
    console.log("Could not find perfectly matching target string.");
}
