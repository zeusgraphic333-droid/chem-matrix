export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const QUIZ_DATA: Record<string, QuizQuestion[]> = {
  chemistry: [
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
      explanation: "This tests the fundamental distinction between mixtures and compounds. Options A, B, and D flip the actual properties; it is mixtures that retain individual properties, can be separated physically, and have variable ratios. Compounds form new substances with new properties through chemical bonding and have fixed atomic ratios (e.g., H₂O)."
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
      question: "When examining the atomic structure of an element, how is the mass number (A) determined?",
      options: [
        "It is equal to the number of electrons orbiting the nucleus.",
        "It is the sum of the number of protons and electrons in a neutral atom.",
        "It is equal to the number of protons found in the nucleus (Z).",
        "It is the sum of the number of protons and the number of neutrons found in the nucleus."
      ],
      correctAnswer: 3,
      explanation: "The mass of an atom is concentrated almost entirely in its nucleus. Protons and neutrons have significant mass, while electrons have negligible mass. Therefore, Mass Number (A) = Protons + Neutrons. Option C describes the Atomic Number (Z)."
    },
    {
      id: 4,
      question: "Based on the aqueous definitions of acids and bases, how is an alkaline substance (base) identified in a solution?",
      options: [
        "It breaks down into hydrogen ions (H⁺) and turns blue litmus paper red.",
        "It acts as a solvent for organic materials and reduces the pH of the solution below 7.",
        "It breaks down into hydroxide ions (OH⁻), feels slippery, and turns red litmus paper blue.",
        "It completely neutralizes any aqueous solution, shifting the pH strictly to 7.0."
      ],
      correctAnswer: 2,
      explanation: "A base (alkaline) releases OH⁻ ions in water, ranges from pH 7-14, feels slippery (like soapy water), and turns red litmus blue. Option A defines an acid."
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
      question: "The 'Three R\\'s' (Reduce, Reuse, Recycle) are universally recognized as the greatest prevention strategy for which specific type of pollution?",
      options: [
        "Air pollution",
        "Land pollution",
        "Radiation pollution",
        "Noise pollution"
      ],
      correctAnswer: 1,
      explanation: "While recycling helps the environment generally, the lecture specifically identifies the 'Three R\\'s' (Reduce Waste, Reuse things, Recycle things) as the greatest prevention method specifically for Land Pollution, combating the accumulation of solid industrial and domestic waste."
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
      question: "During the synthesis of a polymer, it is observed that small molecules such as water (H₂O) or ammonia (NH₃) are split off as byproducts. Which type of polymerization has occurred?",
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
        "800 - 1000°C",
        "1250 - 1450°C",
        "1580 - 1800°C",
        "2000 - 2200°C"
      ],
      correctAnswer: 1,
      explanation: "To successfully fuse limestone and clay into cement clinker (calcium silicates), the rotary kiln must reach 1250 - 1450°C. Option C (1580°C) refers to the temperature at which refractory materials remain unmelted."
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
        "It is utilized exclusively in the manufacture of kilns and furnaces operating above 1800°C."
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
        "They remain unmelted up to at least 1580°C.",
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
      explanation: "Cathodic protection requires a 'sacrificial anode'—a metal with a higher oxidation potential than steel (iron). Magnesium, Zinc, and Aluminum will corrode first, sacrificing themselves to protect the underlying steel structure."
    },
    {
      id: 25,
      question: "The relative volume of the atoms of a metal compared to the volume of its oxide molecules significantly affects its corrosion rate. Why does aluminum (Al) resist progressive corrosion while iron (Fe) does not?",
      options: [
        "Aluminum forms an oxide film of greater volume than the underlying metal, protecting it from further corrosion, while iron forms an oxide film with less volume.",
        "Iron forms an oxide film that is completely insoluble in water, causing it to flake off rapidly, while aluminum's oxide is highly soluble.",
        "Iron has a lower oxidation potential than aluminum, causing it to react instantly with nitrogen in the air.",
        "Aluminum requires a highly acidic environment to form any oxide film, which is rarely present in standard atmospheres."
      ],
      correctAnswer: 0,
      explanation: "When aluminum oxidizes, the resulting Al₂O₃ has a greater volume, creating a tightly packed, impenetrable layer that seals the metal inside from further oxygen. Iron oxide (rust) has a smaller volume, causing it to crack and expose fresh iron to progressive corrosion."
    }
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
      explanation: "A polymer is defined as a long molecule made up of lots of small molecules called monomers. \"Poly\" means many, and \"mer\" means repeat unit."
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
      explanation: "In the production of glass containers, the softened glass from the furnace is cut into individual lumps known as \"gobs\". These gobs then move into molds to be blown into the required shape."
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
        "Seawater contains a high concentration of aggressive ions such as Cl⁻, OH⁻, CO₃²⁻, and SO₄²⁻.",
        "Seawater naturally contains corrosion inhibitors that adversely react with ship paint.",
        "Seawater has a substantially lower dissolved oxygen content."
      ],
      correctAnswer: 1,
      explanation: "The presence of aggressive ions in the medium heavily impacts corrosion. Metallic constructions corrode more in sea-water than in fresh water specifically because of the presence of Cl⁻, OH⁻, CO₃²⁻, and SO₄²⁻ ions."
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
      question: "From a chemical and environmental perspective, how is \"air pollution\" formally defined?",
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
      question: "In the glass manufacturing industry, \"cullet\" is frequently added to the raw material batch. What is cullet, and what is its primary operational benefit?",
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
    },
    {
      id: 51,
      question: "In the industrial synthesis of polymers, what distinguishes addition polymerization from condensation polymerization regarding the atomic structure of the final product?",
      options: [
        "In addition polymerization, the polymer chain loses hydrogen atoms to form double bonds.",
        "In addition polymerization, all the atoms of the monomer molecules become part of the final polymer.",
        "In addition polymerization, small molecules like water or carbon dioxide are split off as byproducts.",
        "In addition polymerization, monomers are linked exclusively through ionic bonding rather than covalent bonding."
      ],
      correctAnswer: 1,
      explanation: "Addition polymerization involves monomers adding together without the loss of any atoms. Every atom in the original monomers is incorporated into the polymer chain. In contrast, condensation polymerization results in the loss of small byproduct molecules (like water or ammonia)."
    },
    {
      id: 52,
      question: "Adhesives are incredibly diverse and can be categorized using several criteria. Which of the following represents valid methods for classifying adhesives according to industrial standards?",
      options: [
        "By electrical conductivity, atomic mass, and neutron count.",
        "By their state of matter as exclusively gases or plasmas.",
        "By function, source, physical form, chemical composition, and mode of application.",
        "By their ability to undergo nuclear fission at room temperature."
      ],
      correctAnswer: 2,
      explanation: "The syllabus classifies adhesives through a variety of practical and chemical methods: function, source (natural vs. synthetic), physical form (liquid, powder, tape), mode of application/setting, and chemical composition (thermoplastic, thermosetting, elastomeric)."
    },
    {
      id: 53,
      question: "Historically, Portland cement was manufactured using a wet process. Why is the dry process gradually displacing the wet process, especially in the design of new manufacturing plants?",
      options: [
        "The dry process utilizes 90 to 180-meter kilns, which allows for a greater volume of clinker production.",
        "The dry process requires significantly less heat energy and utilizes much shorter kilns (as short as 45 m).",
        "The dry process completely eliminates the need for grinding the raw materials before entering the kiln.",
        "The dry process yields a liquid cement that is easier to transport in pipelines."
      ],
      correctAnswer: 1,
      explanation: "The dry process saves massive amounts of heat energy because there is no need to evaporate water from a slurry. Consequently, the rotary kilns can be much shorter (45 m) compared to the massive kilns required for the wet process (90 to 180 m)."
    },
    {
      id: 54,
      question: "When predicting the corrosion behavior of a metal, how does the solubility of its oxidation products in the surrounding media affect the metal's lifespan?",
      options: [
        "If the oxidation products are highly soluble, they form a permanent protective shell around the metal.",
        "If the oxidation products are insoluble, a protective layer covers the metal surface, protecting inner layers against further corrosion.",
        "Solubility has no effect on corrosion; only the ambient temperature dictates the corrosion rate.",
        "Insoluble oxidation products act as catalysts, aggressively accelerating the corrosion of the underlying metal."
      ],
      correctAnswer: 1,
      explanation: "If the rust or oxide layer does not dissolve into the surrounding water/environment (insoluble), it remains on the metal's surface. This physical barrier can shield the deeper, unreacted metal from oxygen and moisture, effectively halting progressive corrosion."
    },
    {
      id: 55,
      question: "Urban planning and engineering utilize specific strategies to combat noise pollution. Which of the following represents the most effective methods to prevent noise pollution?",
      options: [
        "Using soundproof rooms for noisy machines and transferring noise-producing industries and airports away from cities.",
        "Implementing the \"Three R's\" (Reduce, Reuse, Recycle) in daily municipal operations.",
        "Cooling the ambient air around airports to decrease sound wave propagation.",
        "Using filters in industrial smokestacks to absorb sound vibrations."
      ],
      correctAnswer: 0,
      explanation: "Noise pollution is best prevented by isolation and relocation. Soundproof rooms contain industrial noise, and zoning laws that move airports and heavy manufacturing away from residential areas prevent the noise from becoming an annoyance to humans."
    },
    {
      id: 56,
      question: "Refractory materials must withstand extreme temperatures. According to standard refractory compound tables, which of the following compounds boasts the highest melting point?",
      options: [
        "Silica (SiO₂)",
        "Magnesia (MgO)",
        "Silicon Carbide (SiC)",
        "Tantalum Carbide (TaC)"
      ],
      correctAnswer: 3,
      explanation: "According to the provided table of refractory compounds, Tantalum Carbide (TaC) has an exceptionally high melting point of 3800°C, vastly outperforming Silica (1720°C), Magnesia (2800°C), and Silicon Carbide (2700°C)."
    },
    {
      id: 57,
      question: "In the manufacturing of glass containers, the freshly blown hot glass is removed from the mold and immediately placed into a Lehr oven. What is the primary purpose of this critical step?",
      options: [
        "To rapidly quench the glass, making it completely shatterproof.",
        "To anneal the glass, thereby reducing internal stresses that could cause spontaneous breakage.",
        "To melt the glass slightly so that chemical dyes can be added to the surface.",
        "To permanently bond the glass gob to a secondary ceramic body."
      ],
      correctAnswer: 1,
      explanation: "Glass cools unevenly, creating severe internal stresses. The Lehr oven performs annealing—a process of slowly and uniformly cooling the glass container to relieve these internal stresses, ensuring the final product is durable."
    },
    {
      id: 58,
      question: "The pH scale measures the hydrogen ion concentration of a substance. Which of the following substances acts as the standard reference for absolute neutrality (pH 7.0)?",
      options: [
        "Human blood",
        "Distilled water",
        "Cow's milk",
        "Seawater"
      ],
      correctAnswer: 1,
      explanation: "Distilled water is pure H₂O with perfectly balanced H⁺ and OH⁻ ions, yielding a neutral pH of exactly 7.0. Human blood is slightly basic (7.4), cow's milk is slightly acidic (6.6), and seawater is basic (8.0)."
    },
    {
      id: 59,
      question: "A design engineer is selecting a polymer for manufacturing tool handles, electrical insulating equipment, and decorative panels. The material must be highly durable and resist deformation under heat. Which polymer class should be selected?",
      options: [
        "Elastomers",
        "Thermoplastics",
        "Natural gums",
        "Thermosetting plastics (Thermosets)"
      ],
      correctAnswer: 3,
      explanation: "Thermosetting plastics possess high mechanical strength and do not soften or melt when heated (due to strong chemical cross-linking). This makes them ideal for high-heat environments like electrical equipment, tool handles, and durable panels."
    },
    {
      id: 60,
      question: "Covering a metallic structure with paint, varnish, or enamel is a common method of preventing corrosion. What is the fundamental physical mechanism behind this protection?",
      options: [
        "It alters the fundamental oxidation potential of the underlying metal, making it a noble metal.",
        "It acts as a sacrificial anode, corroding in place of the underlying metal.",
        "It creates an impermeable physical barrier that isolates the main metal from atmospheric oxygen and moisture.",
        "It drastically lowers the surrounding temperature to halt chemical reactions."
      ],
      correctAnswer: 2,
      explanation: "Paint, varnish, and enamels do not change the metal's chemistry nor act as sacrificial anodes. They simply provide a physical blockade, preventing the essential components of corrosion (moisture and oxygen) from reaching the metal's surface."
    },
    {
      id: 61,
      question: "In the layout of the Periodic Table, how are the horizontal rows defined, and which elements comprise the second row?",
      options: [
        "They are called groups; they contain transition metals from Sc to Zn.",
        "They are called periods; the second period contains elements from Li through Ne.",
        "They are called periods; the second period contains only H and He.",
        "They are called blocks; they contain lanthanides and actinides."
      ],
      correctAnswer: 1,
      explanation: "Horizontal rows in the periodic table are termed \"periods.\" The first period contains Hydrogen (H) and Helium (He). The second period spans from Lithium (Li) across to Neon (Ne)."
    },
    {
      id: 62,
      question: "With the advancement of modern technology, humanity faces new types of environmental hazards. Which of the following represents major sources of radiation pollution?",
      options: [
        "Traffic congestion and airplanes.",
        "The application of chemical pesticides and fertilizers.",
        "Nuclear power plants, mining activities, smart WiFi meters, and cellphones.",
        "Excessive discharge of hot water into natural lakes."
      ],
      correctAnswer: 2,
      explanation: "Radiation pollution encompasses any radiation resulting from human activities. Major sources include high-level risks like nuclear plants and mining, as well as low-level everyday emitters like smart meters and cellphones."
    },
    {
      id: 63,
      question: "During the raw material preparation phase for glass manufacturing, why is it critical that all raw materials (except cullet) be ground to have the exact same particle size?",
      options: [
        "To lower the melting point of the quartz to room temperature.",
        "To increase the optical transparency of the resulting glass by removing all iron impurities.",
        "To minimize segregation problems during the storage and mixing phases.",
        "To allow the glass to conduct electricity."
      ],
      correctAnswer: 2,
      explanation: "If particles are of drastically different sizes, they will segregate (separate out) when stored in silos or during mixing, leading to an inconsistent batch. Uniform particle size ensures a homogeneous mixture before entering the furnace."
    },
    {
      id: 64,
      question: "After Portland cement clinker is finely ground and mixed with gypsum, the final product must be distributed. How is cement typically delivered to commercial consumers?",
      options: [
        "It is dissolved in water and pumped through municipal pipelines.",
        "It is delivered in bulk tanks or packaged in multilayer paper bags.",
        "It is cast into solid bricks and shipped on wooden pallets.",
        "It is suspended in an organic solvent and transported in chemical drums."
      ],
      correctAnswer: 1,
      explanation: "The final cement powder is highly sensitive to moisture. It is automatically packaged and delivered to consumers either in large bulk tanks (for massive construction sites) or in multilayer paper bags (to protect against humidity)."
    },
    {
      id: 65,
      question: "While refractory materials are heavily associated with metallurgical and ceramic furnaces, they also possess highly specialized modern applications. Where else are these materials critically utilized?",
      options: [
        "In the manufacturing of synthetic natural rubber.",
        "In spacecraft applications and the electrochemical industry.",
        "In the production of thermoplastic food packaging.",
        "In the formulation of water-soluble organic adhesives."
      ],
      correctAnswer: 1,
      explanation: "Because refractory materials can withstand extreme heat, thermal shock, and chemical attacks, their advanced applications extend beyond simple boiler rooms into highly demanding fields like spacecraft heat shields and electrochemical cells."
    },
    {
      id: 66,
      question: "In polymer science, how do hydrophilic polymers fundamentally differ from hydrophobic polymers in terms of solubility?",
      options: [
        "Hydrophilic polymers dissolve in aqueous (water-based) solutions, whereas hydrophobic polymers dissolve in organic solvents.",
        "Hydrophilic polymers dissolve in organic liquid hydrocarbons, whereas hydrophobic polymers dissolve in water.",
        "Hydrophilic polymers are entirely insoluble in any liquid, acting as refractory materials.",
        "Hydrophilic polymers dissolve only at temperatures exceeding 1000°C."
      ],
      correctAnswer: 0,
      explanation: "\"Hydrophilic\" means water-loving, so these polymers (like PVA or PEG) are soluble in water. \"Hydrophobic\" means water-fearing, so these polymers (like Polystyrene or PTFE) resist water and are soluble only in organic solvents."
    },
    {
      id: 67,
      question: "An engineer needs to permanently bond two massive steel plates together for a load-bearing structure. All structural adhesives capable of this heavy-duty application fall under which broad classification?",
      options: [
        "Natural adhesives",
        "Thermoplastic adhesives",
        "Synthetic adhesives",
        "Inorganic silicate adhesives"
      ],
      correctAnswer: 2,
      explanation: "According to the provided classification parameters, natural adhesives (like starch or bone) have low strength. \"All structural adhesives are synthetic,\" relying on advanced chemistry (usually thermosetting) to provide the immense strength required for structural bonding."
    },
    {
      id: 68,
      question: "The atomic structure dictates the overall charge of an element. For an atom to possess a zero net electrical charge, which of the following fundamental conditions must be true?",
      options: [
        "The number of neutrons must equal the number of protons.",
        "The nucleus must contain only neutrons.",
        "The number of protons must equal the number of electrons.",
        "The mass number (A) must be exactly double the atomic number (Z)."
      ],
      correctAnswer: 2,
      explanation: "Protons carry a positive charge (+) and electrons carry a negative charge (-). For an atom to be electrically neutral (zero net charge), the magnitudes of these opposing charges must perfectly cancel out, meaning Protons = Electrons."
    },
    {
      id: 69,
      question: "Although most high molecular weight polymers are solid plastics or rubbers, some exhibit a unique physical state known as a \"polymer melt\" at room temperature. Which of the following polymers exists as a liquid at room temperature?",
      options: [
        "Polyvinyl chloride (PVC)",
        "Polytetrafluoroethylene (PTFE)",
        "Polydimethylsiloxane (PDMS)",
        "Polymethylmethacrylate (PMMA)"
      ],
      correctAnswer: 2,
      explanation: "The syllabus notes that despite their high molecular weight, some polymers like Polybutadiene (PBD) and Polydimethylsiloxane (PDMS/silicone oil) are actually liquids at room temperature. These are technically referred to as polymer melts."
    },
    {
      id: 70,
      question: "What is the critical function of adding 4% to 5% gypsum to the clinker during the final grinding stage of Portland cement production?",
      options: [
        "To lower the overall melting temperature of the limestone in the kiln.",
        "To regulate and control the setting time of the cement when mixed with water.",
        "To bleach the cement to a pure white color for decorative purposes.",
        "To prevent the cement dust from becoming airborne during packaging."
      ],
      correctAnswer: 1,
      explanation: "If pure cement clinker is mixed with water, it sets far too quickly (flash set), making it impossible to pour or work with. Gypsum acts as a chemical retarder, regulating the setting time and allowing workers to shape the concrete properly."
    }
  ],
  design: [
    {
      id: 1,
      question: "According to the course introduction, design is best represented as the intersection of which two fundamental elements?",
      options: [
        "Art and Decoration",
        "Philosophy and Sociology",
        "Creativity and Practicality",
        "Form and Prefiguration"
      ],
      correctAnswer: 2,
      explanation: "Remember the Venn diagram from Lecture 2! While many people think design is just about making things look pretty (decoration/art), true design lives exactly where Creativity meets Practicality. It is about creating actual, usable solutions for people, not just artistic expression."
    },
    {
      id: 2,
      question: "How do systems and everyday objects communicate with humans?",
      options: [
        "Through spoken human languages",
        "Through design",
        "Through complex engineering codes",
        "They are incapable of communication"
      ],
      correctAnswer: 1,
      explanation: "This is a key conceptual point. While humans use languages to speak, systems and things \"speak\" to us through their design. When you look at a door handle, its design tells you whether to push or pull. By studying design, you are learning the language of systems and objects."
    },
    {
      id: 3,
      question: "When considering \"Who designs?\", Ezio Manzini introduced the concept of \"diffuse design.\" What does this mean?",
      options: [
        "Only professionals with a design degree can design.",
        "Design is restricted to expert engineers and architects.",
        "Everyone is a designer, as it is a basic human ability.",
        "Design is a highly specialized, isolated profession."
      ],
      correctAnswer: 2,
      explanation: "The course outlines two answers to \"Who are designers?\": Expert designers (professionals) and Diffuse designers (everyone else). \"Diffuse design\" means that design is a basic human ability. We all make design choices every day, from arranging our desks to repurposing objects to meet our needs."
    },
    {
      id: 4,
      question: "What is the primary purpose of \"Planned Obsolescence\" as a business strategy?",
      options: [
        "To create products that last a lifetime and save resources.",
        "To design products that deliberately become obsolete or out of fashion after a certain period to make money.",
        "To ensure all products are fully recyclable.",
        "To make everyday tasks easier and save time."
      ],
      correctAnswer: 1,
      explanation: "Don't fall for the trap of thinking all design is meant to be helpful forever. Planned obsolescence is an industrial strategy (dating back to the 1920s) where products (like smartphones) are designed to fail, become outdated, or go out of style so consumers are forced to buy the newest version. As Brooks Stevens noted, it's done \"to Make Money!\"."
    },
    {
      id: 5,
      question: "How did early humans act as \"proto-designers\"?",
      options: [
        "By drafting blueprints for future architectural structures.",
        "By using computer-aided design (CAD) to plan settlements.",
        "By adapting natural resources, like transforming a stone into a cutting tool through trial and error.",
        "By establishing the first professional design guilds."
      ],
      correctAnswer: 2,
      explanation: "Before \"design\" was a profession, it was a survival skill. Early humans didn't just use what they found; they transformed it. Picking up a stone to crack a nut, and then modifying it to cut or scrape, shows the ability to imagine an object becoming something else. This makes them the first \"proto-designers\"."
    },
    {
      id: 6,
      question: "During the Industrial Revolution (1771), Josiah Wedgwood introduced a revolutionary concept in his pottery factory that drastically increased output. What was it?",
      options: [
        "Steam-powered delivery trucks.",
        "The Division of Labor.",
        "Computerized firing kilns.",
        "3D printing of ceramics."
      ],
      correctAnswer: 1,
      explanation: "Josiah Wedgwood is a massive figure in design history. He didn't just design pottery (like Creamware and Jasperware); he designed the process. By subdividing skills (mixing, shaping, firing) and giving each to a specialist worker (\"division of labor\"), he transitioned design from individual craft to mass production."
    },
    {
      id: 7,
      question: "Which of the following is a characteristic of design AFTER Industrialization?",
      options: [
        "Products were custom-made and exclusive.",
        "Artists and craft workers were the sole producers of design.",
        "Products featured built-in obsolescence and replicability for a large middle-class market.",
        "The use of luxurious, costly materials was standard."
      ],
      correctAnswer: 2,
      explanation: "The Industrial Revolution changed everything. Before, design was custom, expensive, and made by one craftsman for the aristocracy. After, design was separated from making. It became about mass-producing economical, popular objects for a massive middle-class market, relying heavily on replicability."
    },
    {
      id: 8,
      question: "When a designer focuses primarily on aesthetics, style, shape, size, color, and texture, which \"Essence of Design\" are they practicing?",
      options: [
        "Design as Change",
        "Design as Form-giving",
        "Design as Prefiguration",
        "Design as Redesign"
      ],
      correctAnswer: 1,
      explanation: "This refers to the physical and visual manifestation of an object. \"Form-giving\" is the most traditional view of design—styling a product, choosing its textiles, graphics, and overall aesthetic appeal. If it's about how it looks and feels physically, it's form-giving."
    },
    {
      id: 9,
      question: "Philosopher Vilem Flusser noted that people in Mesopotamia drew lines on clay tablets to indicate where future canals should be dug to handle floods. This is a classic example of:",
      options: [
        "Design as Form-giving",
        "Design as Redesign",
        "Design as Prefiguration",
        "Participatory Design"
      ],
      correctAnswer: 2,
      explanation: "\"Prefiguration\" means imagining and planning for the future before it happens. The Mesopotamians weren't just drawing; they were predicting floods and designing infrastructure in advance to manage them. They were acting as foresight designers."
    },
    {
      id: 10,
      question: "Tying cushions to a hard, metal chair to make it comfortable, or turning a tree branch into a walking cane, are everyday examples of:",
      options: [
        "Design as Form-giving",
        "Design as Redesign (Repurposing)",
        "Professional Expert Design",
        "Design as Prefiguration"
      ],
      correctAnswer: 1,
      explanation: "This falls under \"diffuse design\" or everyday human ability. When you take an existing object and alter it or use it for a new purpose because of an immediate need (improvising with what is available), you are participating in redesign."
    },
    {
      id: 11,
      question: "Herbert Simon famously stated: \"To design is to devise courses of action aimed at changing existing situations into preferred ones.\" Which essence of design does this describe?",
      options: [
        "Design as Form-giving",
        "Design as Prefiguration",
        "Design as Redesign",
        "Design as a Change (Problem Solving)"
      ],
      correctAnswer: 3,
      explanation: "Memorize this quote! Herbert Simon elevated design from just making things look good to a strategic tool for problem-solving. If a situation is bad (existing), a designer plans a \"course of action\" to make it better (preferred). This is Design as Change."
    },
    {
      id: 12,
      question: "Transforming an abandoned, dirty alleyway into a vibrant community seating area with umbrellas and benches is an example of \"Placemaking.\" This is a direct application of:",
      options: [
        "Planned Obsolescence",
        "Design as Change",
        "Design as Prefiguration",
        "The AEIOU Method"
      ],
      correctAnswer: 1,
      explanation: "Placemaking perfectly illustrates Herbert Simon's concept. The \"existing situation\" was an ugly, useless alley. The \"preferred situation\" is a beautiful community hub. The design process enacted that change."
    },
    {
      id: 13,
      question: "What is the correct order of the 5 phases of the Design Thinking Process?",
      options: [
        "Empathize, Define, Ideate, Prototype, Test",
        "Define, Empathize, Prototype, Ideate, Test",
        "Ideate, Empathize, Define, Test, Prototype",
        "Research, Sketch, Build, Sell, Review"
      ],
      correctAnswer: 0,
      explanation: "This is the backbone of modern design methods. You must first Empathize (understand the user), then Define (pinpoint the exact problem), Ideate (brainstorm solutions), Prototype (build a rough model), and Test (see if it works). Remember, it is a non-linear process, meaning you can jump back and forth, but this is the foundational sequence."
    },
    {
      id: 14,
      question: "In the Design Thinking Process, which stage is focused on \"understanding impediments, seeing what works, and iterating quickly\"?",
      options: [
        "Empathize",
        "Define",
        "Ideate",
        "Test"
      ],
      correctAnswer: 3,
      explanation: "After you build a prototype, you must Test it with real users. This phase is about failing fast, understanding what stops the design from working perfectly (impediments), seeing what succeeds, and making quick iterations based on feedback."
    },
    {
      id: 15,
      question: "Which of the following best describes the \"Empathize\" phase of Design Thinking?",
      options: [
        "Brainstorming as many wild ideas as possible.",
        "Conducting non-judgmental interviews and shadowing users to deeply understand their needs.",
        "Building a physical mockup of your solution.",
        "Prioritizing business requirements over user needs."
      ],
      correctAnswer: 1,
      explanation: "Empathy is about putting yourself in the user's shoes. You cannot solve a human problem without understanding the human first. You achieve this by interviewing, shadowing, and observing without passing judgment."
    },
    {
      id: 16,
      question: "What is the primary goal of \"Participatory Design\"?",
      options: [
        "To completely exclude users from the complex engineering process.",
        "To actively involve all stakeholders (users, citizens, partners) in the design process to ensure it meets their needs.",
        "To allow only expert designers to make final decisions.",
        "To speed up the manufacturing process using robots."
      ],
      correctAnswer: 1,
      explanation: "As the name suggests, it's about participation. Instead of a designer sitting in an ivory tower designing for people, Participatory Design brings the actual end-users and stakeholders to the table to design with them, ensuring the final product is actually useful and relevant."
    },
    {
      id: 17,
      question: "There are three types of Participatory Design. Which term describes \"Design WITH users\"?",
      options: [
        "User-Centered Design",
        "Co-Design",
        "User-Generated Design",
        "Diffuse Design"
      ],
      correctAnswer: 1,
      explanation: "This is a vital distinction. \"Design FOR users\" is User-Centered Design (you study them, but you design). \"Design BY users\" is User-Generated Design (they make it themselves). \"Design WITH users\" is Co-Design, where professionals and users collaborate together."
    },
    {
      id: 18,
      question: "In design methodology, what is a \"Stakeholder\"?",
      options: [
        "Only the person funding the project.",
        "Only the lead designer.",
        "Anyone who impacts or is impacted by the designed actions or products (e.g., users, customers, employees).",
        "A government official who issues permits."
      ],
      correctAnswer: 2,
      explanation: "A massive trap is thinking \"stakeholder\" just means \"investor.\" In design, if you are building a school, the stakeholders are the students, teachers, parents, the janitorial staff, and the neighborhood residents. Anyone whose life is touched by the project is a stakeholder."
    },
    {
      id: 19,
      question: "According to Horst Rittel, a problem that is difficult to define, has no clear root cause, and has no definitive \"right or wrong\" solution (only better or worse ones) is called a:",
      options: [
        "Tame Problem",
        "Prefigured Problem",
        "Wicked Problem",
        "Iterative Problem"
      ],
      correctAnswer: 2,
      explanation: "\"Wicked\" doesn't mean evil; it means messy and highly complex. Problems like poverty, traffic jams, or global warming are Wicked. You can never perfectly \"solve\" them definitively; you can only manage them or create better interventions. \"Tame\" problems, on the other hand, have clear, testable solutions."
    },
    {
      id: 20,
      question: "Which of the following is a characteristic of a \"Tame Problem\"?",
      options: [
        "The problem is difficult to define and individuals perceive it differently.",
        "There is always room for more improvement and no end point.",
        "Every problem is essentially unique and formulae are of limited value.",
        "The problem can be clearly written down and has a clear solution and end point."
      ],
      correctAnswer: 3,
      explanation: "Look at the comparison table in the slides. Tame problems (like figuring out how to hang a bike on an apartment wall) can be clearly defined as a gap between what is and what ought to be. Once you build the bike rack, the problem is definitively solved."
    },
    {
      id: 21,
      question: "When conducting user research through observation, the \"AEIOU\" method is highly recommended. What does the \"A\" stand for?",
      options: [
        "Aesthetics",
        "Assumptions",
        "Activities",
        "Analysis"
      ],
      correctAnswer: 2,
      explanation: "AEIOU stands for Activities, Environments, Interactions, Objects, and Users. This is your framework when you go into the field to observe people. It ensures you don't miss any critical data about how people exist in their spaces."
    },
    {
      id: 22,
      question: "During the research phase, designers often create \"Personas.\" What are they?",
      options: [
        "Real people who are hired to test prototypes.",
        "Fictional users created from research data to help identify user motivations and expectations.",
        "The professional designers working on the team.",
        "The financial stakeholders funding the project."
      ],
      correctAnswer: 1,
      explanation: "You can't design for \"everyone\" all at once. After interviewing real people, designers synthesize that data to create a \"Persona\" (a fictional character representing a major user group). This helps keep the team empathetic and focused on a specific \"person\" during the design process."
    },
    {
      id: 23,
      question: "When researching people, a \"fly-on-the-wall\" approach or \"shadowing\" without interfering is known as:",
      options: [
        "Participant observation",
        "Non-participant observation",
        "Structured interviewing",
        "Focus group discussion"
      ],
      correctAnswer: 1,
      explanation: "Direct observation comes in two main flavors. Participant (where you join in the activity) and Non-participant (where you act like a \"fly on the wall,\" minimizing your disturbance so you can see natural behavior without influencing it)."
    },
    {
      id: 24,
      question: "Modern design theory suggests designers need three specific mindsets (Head, Heart, Hands). What does the \"Heart\" mindset represent?",
      options: [
        "Having a toolkit of technical activities and methods.",
        "Understanding which logic to apply at different stages.",
        "Being curious about people and designing with them, rather than for them.",
        "Mastering IT and AI software."
      ],
      correctAnswer: 2,
      explanation: "Because software and AI handle so much technical work now, a designer's true value lies in human empathy. The \"Heart\" represents empathy and curiosity, the \"Head\" represents strategic planning, and the \"Hands\" represents your toolkit of methods."
    },
    {
      id: 25,
      question: "Which of the following is considered a \"Tame Problem\" according to the lectures?",
      options: [
        "Solving traffic jams in Cairo.",
        "Reviving traditional Egyptian Crafts.",
        "Improving food and copy center services at the BUC campus.",
        "Eradicating global poverty."
      ],
      correctAnswer: 2,
      explanation: "Traffic jams and saving dying crafts are massive, tangled issues with multiple conflicting stakeholders (Wicked Problems). Improving the line at the BUC copy center or cafeteria, while annoying, has clear, testable solutions and a definitive end point, making it a Tame Problem."
    },
    {
      id: 26,
      question: "What is the primary academic and professional purpose of keeping a \"Design Notebook\" or sketchbook, as emphasized in the first week?",
      options: [
        "To submit to the university for administrative grading.",
        "To act as a designer's memoir, holding new ideas, modifications, and detailed descriptions of designs you like or dislike.",
        "To practice technical drawing skills exclusively.",
        "To copy other designers' final artworks."
      ],
      correctAnswer: 1,
      explanation: "Your sketchbook is not just a homework requirement; it is your personal \"designer's memoir.\" It is meant to stay with you throughout your studies and career as a living document of your creative journey, observations, and evolving ideas."
    },
    {
      id: 27,
      question: "According to Tony Dunne (2007), what characterizes the \"new hybrids of design\" in the modern era?",
      options: [
        "Designers strictly stick to traditional categories like product or graphic design.",
        "Designers completely ignore engineering and business.",
        "Designers no longer fit neat categories; they are a mixture of artists, engineers, designers, and thinkers.",
        "Design has become purely automated by computers."
      ],
      correctAnswer: 2,
      explanation: "Modern design transcends traditional boundaries. You aren't just a \"graphic designer\" or a \"product designer\" anymore. Today's design problems require a hybrid approach, operating in that \"fuzzy space\" where art, engineering, and psychology meet."
    },
    {
      id: 28,
      question: "Which scenario is a classic example of how \"designed things design us\" (or how design can spoil us), as discussed in the lectures?",
      options: [
        "Using a physical map instead of a GPS.",
        "Walking to the grocery store instead of driving.",
        "Family members ignoring each other at a gathering because they are absorbed in their smartphones.",
        "Using a manual typewriter instead of a laptop."
      ],
      correctAnswer: 2,
      explanation: "Good design solves problems, but it can also create new ones. Smartphones and social media were designed for convenience and connection, but they have ultimately \"redesigned\" our social behaviors, sometimes leading to isolation during physical family gatherings."
    },
    {
      id: 29,
      question: "What famous quote by industrial designer Raymond Loewy perfectly captures the relentless mindset of continuous redesign and product development?",
      options: [
        "\"Form follows function.\"",
        "\"Less is more.\"",
        "\"Never leave well enough alone.\"",
        "\"Design is not just what it looks like, it's how it works.\""
      ],
      correctAnswer: 2,
      explanation: "Raymond Loewy's quote is a cornerstone of the \"Design as Redesign\" philosophy. It means a designer should never be fully satisfied. Even if a product works \"well enough,\" a designer is always looking for ways to improve, iterate, and evolve it."
    },
    {
      id: 30,
      question: "Why were knives not originally designed or used as table utensils until the Bourbon Dynasty in France?",
      options: [
        "Metal was too expensive to waste on eating utensils.",
        "They were dangerously sharp weapons, and people drank a lot of wine, leading to accidental mouth punctures.",
        "People preferred eating exclusively with spoons.",
        "The Church banned the use of knives at the dinner table."
      ],
      correctAnswer: 1,
      explanation: "This is a fascinating historical example of how design adapts to human behavior. Knives were weapons first. Because people drank heavily, eating with sharp weapons became a hazard. This specific problem led to the redesign of the knife into the blunt-tipped table knife we use today."
    },
    {
      id: 31,
      question: "Historically, where were the earliest known table forks utilized?",
      options: [
        "Ancient Rome and Greece",
        "Ancient Egypt and Ancient China",
        "Victorian England",
        "Renaissance Italy"
      ],
      correctAnswer: 1,
      explanation: "While we often associate forks with modern European dining, the earliest known table forks were actually found in Ancient Egypt and Ancient China, showcasing early forms of ergonomic tool design for eating."
    },
    {
      id: 32,
      question: "Looking at the evolution of the Nike sports shoe from the 1970s to the 2010s is a prime example of which specific essence of design?",
      options: [
        "Design as Prefiguration",
        "Design as Placemaking",
        "Design as Redesign (Product Development)",
        "Planned Obsolescence"
      ],
      correctAnswer: 2,
      explanation: "A sneaker already exists and works. However, changing its materials, adding new technologies (like air bubbles), and updating its ergonomics over decades represents \"Design as Redesign.\" It is the continuous cycle of product development."
    },
    {
      id: 33,
      question: "Placing metal spikes under a highway bridge to prevent homeless people from sleeping there is classified as what kind of design intervention?",
      options: [
        "Defensive urban design (A tame solution)",
        "Participatory design",
        "User-centered design",
        "Empathic design"
      ],
      correctAnswer: 0,
      explanation: "Homelessness is a \"Wicked Problem.\" Putting spikes under a bridge is a \"Tame Solution.\" It doesn't solve the complex root cause of homelessness; it merely uses \"defensive design\" to push the visual symptom out of a specific physical location."
    },
    {
      id: 34,
      question: "Why is the Design Thinking Process explicitly described as \"non-linear\"?",
      options: [
        "Because you must strictly follow steps 1 through 5 without ever going backward.",
        "Because teams can jump back and forth between stages, such as using test results to redefine the initial problem.",
        "Because it does not use straightforward logic.",
        "Because it is only used by artists, not engineers."
      ],
      correctAnswer: 1,
      explanation: "This is crucial for the exam. Design Thinking is iterative. If your prototype fails during the \"Test\" phase, you don't give up; you loop back to the \"Ideate\" or \"Define\" phase. It is a continuous, overlapping loop, not a straight line."
    },
    {
      id: 35,
      question: "According to the Interaction Design Foundation, what is the primary purpose of the \"Prototype\" stage?",
      options: [
        "To finalize the product for immediate mass manufacturing.",
        "To spark new ideas and create a tangible representation to test.",
        "To secure financial funding from stakeholders.",
        "To write the official marketing copy for the product."
      ],
      correctAnswer: 1,
      explanation: "A prototype isn't a finished, polished product. It is a rough, quick, and cheap model designed to make an idea tangible. Its entire purpose is to be tested so you can learn what works, fail fast, and spark new, refined ideas."
    },
    {
      id: 36,
      question: "When conducting user research, what is the key difference between \"Participant\" and \"Non-participant\" observation?",
      options: [
        "Participant involves interviewing; Non-participant involves surveys.",
        "Participant involves joining the activity with the user; Non-participant minimizes disturbance like a \"fly-on-the-wall\".",
        "Participant is done in a lab; Non-participant is done online.",
        "There is no difference; they are interchangeable terms."
      ],
      correctAnswer: 1,
      explanation: "If you are researching how people use a cafe, \"Participant\" means you order coffee and interact with the space. \"Non-participant\" (or shadowing) means you sit quietly in the corner, observing without interfering or altering their natural behavior."
    },
    {
      id: 37,
      question: "In the AEIOU observation framework, what does the \"I\" stand for?",
      options: [
        "Ideation",
        "Interviews",
        "Interactions",
        "Iterations"
      ],
      correctAnswer: 2,
      explanation: "AEIOU is your field research checklist: Activities, Environments, Interactions, Objects, and Users. \"Interactions\" refers to how people engage with each other and with the objects in their environment."
    },
    {
      id: 38,
      question: "What does the \"O\" stand for in the AEIOU observation method?",
      options: [
        "Outcomes",
        "Observations",
        "Objectives",
        "Objects"
      ],
      correctAnswer: 3,
      explanation: "Returning to the AEIOU framework, \"Objects\" refers to the tools, devices, and artifacts that people are using within the environment you are studying."
    },
    {
      id: 39,
      question: "When evaluating different types of problems, what is a defining characteristic of a \"Tame Problem\" regarding testability?",
      options: [
        "Solutions can be tested as either clearly correct or false.",
        "There are no criteria for whether a solution is right or wrong.",
        "Solutions can never be tested until the product is sold.",
        "Every solution is considered a symptom of another problem."
      ],
      correctAnswer: 0,
      explanation: "Tame problems are straightforward. If the problem is \"I need a place to hang my bike,\" a wall mount is a solution. You hang the bike. If it falls, the solution is false. If it stays, the solution is correct. It is highly testable."
    },
    {
      id: 40,
      question: "Which of the following scenarios is a textbook example of a \"Wicked Problem\"?",
      options: [
        "Designing a new logo for a local bakery.",
        "Fixing a broken gear in an assembly line machine.",
        "Solving daily traffic jams on a major city bridge.",
        "Creating a mobile app interface for ordering pizza."
      ],
      correctAnswer: 2,
      explanation: "Traffic is messy. If you widen the bridge (a solution), more people might decide to drive, causing more traffic. It involves psychology, urban planning, economics, and environment. There is no single \"correct\" answer, only interventions that are better or worse. This makes it Wicked."
    },
    {
      id: 41,
      question: "In Participatory Design, the term \"User-Generated Design\" refers to which specific relationship with the user?",
      options: [
        "Design FOR users",
        "Design WITH users",
        "Design BY users",
        "Design WITHOUT users"
      ],
      correctAnswer: 2,
      explanation: "This refers to the level of control the user has. When users are given the tools and platforms to create the final solutions themselves, it is \"Design BY users\" (User-Generated Design)."
    },
    {
      id: 42,
      question: "What does the concept \"Design FOR users\" represent in the Participatory Design framework?",
      options: [
        "Co-Design",
        "User-Centered Design",
        "User-Generated Design",
        "Diffuse Design"
      ],
      correctAnswer: 1,
      explanation: "\"Design FOR users\" is the traditional User-Centered approach. The designer is still in total control, but they heavily research the user's needs and design a product specifically tailored for them."
    },
    {
      id: 43,
      question: "Why is it absolutely critical to identify \"Stakeholders\" as early as possible in a design project?",
      options: [
        "Because they are the only ones who will use the product.",
        "Because they provide all the creative ideas.",
        "Because anyone who impacts or is impacted by the design can ultimately influence its success or failure.",
        "Because it is a legal requirement for university projects."
      ],
      correctAnswer: 2,
      explanation: "If you design a beautiful park but fail to consult the local shop owners, residents, or maintenance workers (the stakeholders), they might reject or misuse the park. You must identify everyone impacted early to ensure the solution actually works in the real world."
    },
    {
      id: 44,
      question: "Which research method involves gathering a specific group of users together to discuss their feelings, tastes, and attitudes, a technique commonly used by market researchers?",
      options: [
        "Shadowing",
        "Non-participant observation",
        "Focus Groups",
        "AEIOU Method"
      ],
      correctAnswer: 2,
      explanation: "When you need people to explicitly talk to you in a group setting to uncover their shared attitudes or feelings about a topic, you use a Focus Group. It is distinct from observation, where you stay quiet."
    },
    {
      id: 45,
      question: "What is the primary purpose of creating \"Personas\" during the design process?",
      options: [
        "To create fictional characters based on research that help the team identify and focus on user motivations and expectations.",
        "To generate fake data when real research is unavailable.",
        "To give the design team fun nicknames.",
        "To replace actual human testing."
      ],
      correctAnswer: 0,
      explanation: "Empathy can get lost in data. By turning your research data into a \"Persona\" (e.g., \"Sarah, a busy 22-year-old student\"), your team has a clear, relatable target to keep in mind when making design decisions."
    },
    {
      id: 46,
      question: "In the context of dealing with Wicked Problems, what is the most realistic approach instead of trying to definitively \"solve\" them?",
      options: [
        "Ignore them and focus on Tame problems.",
        "Apply a mathematical formula to find the single root cause.",
        "Confront, define, and manage them while involving stakeholders.",
        "Wait for the problem to resolve itself naturally."
      ],
      correctAnswer: 2,
      explanation: "You cannot \"solve\" poverty or traffic with a single product. You must forget the word \"solve\" and instead aim to manage the problem by creating interventions and continuously working with the stakeholders involved."
    },
    {
      id: 47,
      question: "Modern design theory suggests designers need Head, Heart, and Hands mindsets. Which mindset refers specifically to \"having a toolkit of activities, methods, and techniques to achieve desired outcomes\"?",
      options: [
        "Head",
        "Heart",
        "Hands",
        "Empathy"
      ],
      correctAnswer: 2,
      explanation: "The \"Hands\" represent your tangible skills and your methodological toolkit (like sketching, prototyping, using software, or applying the AEIOU method). It is the practical application of your ideas."
    },
    {
      id: 48,
      question: "How does the \"Ideate\" phase of Design Thinking suggest teams handle idea generation?",
      options: [
        "Immediately reject ideas that seem too expensive.",
        "Allow only the senior designer to speak.",
        "Treat all ideas as worthy, use \"Yes and\" thinking to diverge, and then converge to prioritize.",
        "Focus on finding one perfect idea immediately."
      ],
      correctAnswer: 2,
      explanation: "Ideation is a safe space. You must first \"diverge\" (create dozens of wild ideas without judgment using \"Yes, and...\"). Only after you have a huge pool of ideas do you \"converge\" to select and prioritize the best ones for prototyping."
    },
    {
      id: 49,
      question: "Why do modern designers spend significantly more time in the \"problem space\" (finding, defining, exploring) rather than rushing straight to the \"solution space\"?",
      options: [
        "Because solutions are too easy to create.",
        "Because understanding and accurately defining the correct problem is crucial before attempting to materialize a solution.",
        "Because clients pay more for research than for final products.",
        "Because prototyping software has become obsolete."
      ],
      correctAnswer: 1,
      explanation: "Albert Einstein allegedly said, \"If I had an hour to solve a problem, I'd spend 55 minutes thinking about the problem and 5 minutes thinking about solutions.\" If you solve the wrong problem brilliantly, your design still fails. Exploring the problem space ensures you are fixing the right issue."
    },
    {
      id: 50,
      question: "During the \"Empathize\" phase of Design Thinking, what is the most critical attitude a researcher must maintain while conducting interviews or shadowing?",
      options: [
        "Highly critical and judgmental.",
        "Non-judgmental and seeking to understand.",
        "Assertive and guiding the user to the correct answer.",
        "Impatient and focused on quick results."
      ],
      correctAnswer: 1,
      explanation: "Empathy requires a blank slate. If you judge a user for using a product \"wrong,\" you miss the opportunity to understand why they use it that way. You must observe them with an open, non-judgmental mind to uncover true insights."
    },
    {
      id: 51,
      question: "According to the comparison between Tame and Wicked problems, how do they differ regarding \"Finality\"?",
      options: [
        "Both problems have a clear end point once a solution is implemented.",
        "Tame problems have a clear solution and end point, whereas Wicked problems always have room for improvement with consequences that may continue indefinitely.",
        "Wicked problems can be solved instantly, but Tame problems take years to resolve.",
        "Neither problem type can ever be fully solved."
      ],
      correctAnswer: 1,
      explanation: "This is a core distinction. If you build a bike rack (Tame), the problem of where to put the bike is over. If you implement a new traffic law (Wicked), you haven't \"cured\" traffic forever; you've just shifted the dynamics, and you will likely need to make more improvements later."
    },
    {
      id: 52,
      question: "In the AEIOU observation method used for user research, what does the \"U\" represent?",
      options: [
        "Utility",
        "Usability",
        "Users",
        "Universality"
      ],
      correctAnswer: 2,
      explanation: "The AEIOU framework stands for Activities, Environments, Interactions, Objects, and Users. When you are observing a space, the \"Users\" category prompts you to identify exactly who is present, their roles, and their demographic characteristics."
    },
    {
      id: 53,
      question: "What specific example was highlighted in the lectures to illustrate a \"Wicked Problem\" in the context of Egypt?",
      options: [
        "Providing copy center services at the BUC campus.",
        "Designing a new logo for a local restaurant.",
        "Traffic jams and congestion.",
        "Storing a bicycle in a small apartment."
      ],
      correctAnswer: 2,
      explanation: "Traffic is the ultimate Wicked problem. It involves countless variables: driver behavior, road quality, parking capacity, law enforcement, and urban planning. Because there is no single root cause, there is no single, simple solution."
    },
    {
      id: 54,
      question: "Conversely, which of the following was explicitly listed as an example of a \"Tame Problem\"?",
      options: [
        "Eradicating global poverty.",
        "Reviving traditional Egyptian crafts.",
        "Food services and copy center services at the BUC campus.",
        "Resolving international border disputes."
      ],
      correctAnswer: 2,
      explanation: "While it might feel frustrating to wait in line for a coffee or a printout, fixing a campus food or copy service is a Tame problem. It has easily identifiable variables, testable solutions (like adding another cashier), and a clear definition of success."
    },
    {
      id: 55,
      question: "In the context of \"Design as a Change,\" how is \"Placemaking\" defined?",
      options: [
        "The process of manufacturing identical architectural models.",
        "Changing an empty or underutilized space into a meaningful Place.",
        "Reserving VIP seating at events.",
        "The automatic generation of floor plans using AI."
      ],
      correctAnswer: 1,
      explanation: "\"Space\" is just physical geometry, but a \"Place\" has social meaning and function. Placemaking uses design interventions (like adding colorful umbrellas, seating, and art to a dull alleyway) to change an existing situation into a preferred, community-friendly environment."
    },
    {
      id: 56,
      question: "According to the \"Design Thinking: A Non-Linear Process\" diagram, what does creating a \"Prototype\" do for the design team?",
      options: [
        "It finalizes the product for manufacturing.",
        "It sparks a new idea.",
        "It replaces the need for user testing.",
        "It guarantees commercial success."
      ],
      correctAnswer: 1,
      explanation: "Remember that Design Thinking loops back on itself. When you build a prototype and put it out into the world, interacting with that tangible object often triggers your brain to see flaws and \"spark new ideas\" for the next iteration."
    },
    {
      id: 57,
      question: "In that same non-linear process diagram, what is the ultimate value of conducting \"Tests\" with users?",
      options: [
        "Tests reveal insights that redefine the problem.",
        "Tests generate immediate financial profit.",
        "Tests prove that the designer is always right.",
        "Tests eliminate the need for empathy."
      ],
      correctAnswer: 0,
      explanation: "This is why we test! You might think the problem is X, but when you test your prototype, the user's reaction reveals that the real problem is actually Y. The test sends you back to the \"Define\" phase with a much sharper perspective."
    },
    {
      id: 58,
      question: "Which famous park in Egypt was used in the lectures as a prime example of successful \"Participatory Design\"?",
      options: [
        "Al-Azhar Park",
        "El Andalus Park",
        "Family Park",
        "Orman Garden"
      ],
      correctAnswer: 0,
      explanation: "Al-Azhar Park is a globally recognized case study. Transforming a massive historic rubbish dump into a stunning green space required intense collaboration (Co-Design) with the local community, government, and historical preservationists—making it a perfect example of involving all stakeholders."
    },
    {
      id: 59,
      question: "Regarding the \"Level of Analysis,\" why are Wicked problems so difficult to isolate and fix?",
      options: [
        "Because they can be easily separated from the whole system.",
        "Because every problem can be considered a symptom of another problem, with no single identifiable root cause.",
        "Because they only involve a single stakeholder.",
        "Because they only require a simple mathematical formula to solve."
      ],
      correctAnswer: 1,
      explanation: "If you look at traffic (a wicked problem), is the root cause bad roads? Or is bad roads a symptom of poor funding? Is poor funding a symptom of a larger economic issue? In wicked problems, you cannot easily separate the parts from the whole; everything is interconnected."
    },
    {
      id: 60,
      question: "Modern design requires three mindsets: Head, Heart, and Hands. What does the \"Head\" mindset represent?",
      options: [
        "Having a toolkit of sketching techniques.",
        "Being purely emotional and sympathetic.",
        "Understanding which mindsets and strategic logics to apply at different stages of a design project.",
        "Knowing how to code in HTML."
      ],
      correctAnswer: 2,
      explanation: "The \"Head\" is your strategic brain. It is the part of you that knows when to be empathetic (Heart) during user research, and when to be practical and build things (Hands) during prototyping. It manages the entire process."
    },
    {
      id: 61,
      question: "What makes \"Reproducibility\" virtually impossible when dealing with Wicked Problems?",
      options: [
        "The materials needed are too expensive.",
        "Each problem is a one-shot operation; once a solution is attempted, you cannot undo what you have already done.",
        "Users do not care about the outcome.",
        "Expert designers refuse to work on them twice."
      ],
      correctAnswer: 1,
      explanation: "If you build a massive new highway through a city to fix traffic (a wicked problem), you have permanently altered the city. You cannot simply hit \"undo\" and try a different highway if it doesn't work. It is a one-shot operation with lasting consequences."
    },
    {
      id: 62,
      question: "What does the term \"Futures Literacy\" directly relate to within the four essences of design?",
      options: [
        "Design as Form-giving",
        "Design as Redesign",
        "Design as Prefiguration",
        "Design as Decoration"
      ],
      correctAnswer: 2,
      explanation: "Prefiguration is all about anticipating the future. \"Futures Literacy\" is the skill of imagining different possible futures (like the Mesopotamians anticipating floods) so you can design systems today that will handle the challenges of tomorrow."
    },
    {
      id: 63,
      question: "Before Industrialization, what was the primary nature of the market for designed goods?",
      options: [
        "A massive, global middle-class market.",
        "A small, aristocratic market.",
        "A completely digital, e-commerce market.",
        "A market focused exclusively on disposable items."
      ],
      correctAnswer: 1,
      explanation: "Prior to the Industrial Revolution, items were made by hand by skilled craftsmen. This made them slow to produce and very expensive. Therefore, \"design\" was largely commissioned by the wealthy aristocracy for exclusive, custom-made items."
    },
    {
      id: 64,
      question: "When analyzing the transition from a natural tree branch into a functional walking cane, what core concept is being demonstrated?",
      options: [
        "Advanced CAD modeling.",
        "Design is a basic human ability where humans adapt natural resources into tools.",
        "The necessity of a university design degree.",
        "Mass production mechanics."
      ],
      correctAnswer: 1,
      explanation: "This is the essence of \"diffuse design.\" You don't need a factory or a degree to recognize a need (support while walking) and alter a natural object (a branch) to fulfill that need. It proves that the instinct to design is fundamentally human."
    },
    {
      id: 65,
      question: "In the problem-solving methodology, what critical step must occur after \"Finding a problem\" but before you can successfully \"Explore the problem\"?",
      options: [
        "Prototyping",
        "Testing",
        "Defining the problem",
        "Mass manufacturing"
      ],
      correctAnswer: 2,
      explanation: "You can notice a problem (finding), but until you explicitly Define what that problem actually is, your exploration will be chaotic. You must pinpoint exactly which problem deserves your valuable time before diving into deep research."
    },
    {
      id: 66,
      question: "How did the Industrial Revolution drastically change the creators of design?",
      options: [
        "It merged the roles of artist and factory worker into one job.",
        "It separated art and craft from production, giving rise to the specialized profession of \"designers.\"",
        "It eliminated the need for human thought in creation.",
        "It forced all designers to become politicians."
      ],
      correctAnswer: 1,
      explanation: "Before machines, the person who imagined the chair also carved the chair. The Industrial Revolution split this process. One person (the designer) now imagined and planned the chair, while a machine or factory worker (production) built it."
    },
    {
      id: 67,
      question: "What was the consequence of Industrialization regarding the materials used for everyday objects?",
      options: [
        "A shift towards using only luxurious, costly materials.",
        "A complete ban on using metals.",
        "A shift towards economical, practical materials suitable for mass production.",
        "Materials became entirely irrelevant to the design process."
      ],
      correctAnswer: 2,
      explanation: "To serve a \"large, middle-class market\" quickly and profitably, factories couldn't use rare woods and precious gems for everyday items. Design shifted to focus on materials that were cheap, durable, and easy for machines to process."
    },
    {
      id: 68,
      question: "In the Waste Management example provided in the lectures, what is the \"existing situation\" regarding waste recovery?",
      options: [
        "100% of waste is recycled.",
        "Only 26% of waste is recovered in the form of secondary raw materials.",
        "Poland has already reached a 50% recycling rate.",
        "Waste management does not require any design intervention."
      ],
      correctAnswer: 1,
      explanation: "This illustrates \"Design as a Change.\" The existing, problematic situation is that only 26% of waste is recovered. The \"preferred situation\" (the goal of the design intervention) is to reach a 50% recycling rate within 2 years."
    },
    {
      id: 69,
      question: "When tackling a Wicked Problem, why is applying \"formulaic responses\" ineffective?",
      options: [
        "Because formulas are only used in graphic design.",
        "Because every Wicked Problem is essentially unique, rendering standard formulas of limited value.",
        "Because stakeholders always agree on the solution.",
        "Because Tame problems are the only ones that are unique."
      ],
      correctAnswer: 1,
      explanation: "You can use a formula to calculate the load-bearing capacity of a bridge (Tame). But you cannot use a simple formula to calculate how the neighborhood will culturally react to the bridge being built (Wicked). Wicked problems have too many unique, human variables."
    },
    {
      id: 70,
      question: "What is the overarching philosophy of \"Design Thinking\" regarding its central focus?",
      options: [
        "It is profit-centered.",
        "It is technology-centered.",
        "It is human-centered.",
        "It is machine-centered."
      ],
      correctAnswer: 2,
      explanation: "This is the golden rule of the entire course. As Tim Brown defined it, Design Thinking is a \"human-centered approach to innovation.\" It integrates technology and business, but it always starts and ends with understanding and serving the needs of people."
    },
    {
      id: 71,
      question: "What does the \"A\" in the AEIOU method stand for?",
      options: [
        "Academy",
        "Art",
        "Activities",
        "Acts"
      ],
      correctAnswer: 2,
      explanation: "The AEIOU framework is your field research checklist. It stands for Activities, Environments, Interactions, Objects, and Users. The \"A\" reminds you to observe exactly what actions or tasks people are performing in the space."
    },
    {
      id: 72,
      question: "A traffic jam is considered as which type of problem?",
      options: [
        "Tame",
        "Creative",
        "Dense",
        "Wicked"
      ],
      correctAnswer: 3,
      explanation: "Traffic is the textbook definition of a \"Wicked Problem.\" It has no single root cause (involving urban planning, driver behavior, economics, etc.) and no definitive \"right or wrong\" solution, making it impossible to solve with a simple formula."
    },
    {
      id: 73,
      question: "In design thinking, defining the problem should be done:",
      options: [
        "Without people",
        "Easily",
        "With people",
        "Quickly"
      ],
      correctAnswer: 2,
      explanation: "Design Thinking is inherently human-centered. You cannot accurately define a problem in isolation inside a studio. You must define it with the people (users and stakeholders) who actually experience the issue to ensure you are solving the right problem."
    },
    {
      id: 74,
      question: "Which of the following methods is NOT a direct way to research people?",
      options: [
        "Interviews",
        "Focus Groups",
        "Brainstorming",
        "Fly-on-the-wall observation"
      ],
      correctAnswer: 2,
      explanation: "Interviews, focus groups, and fly-on-the-wall observations are empirical methods used to gather data from or about users. Brainstorming is an internal ideation technique used by the design team after the research phase is complete."
    },
    {
      id: 75,
      question: "\"Design as form-giving\" mostly expresses:",
      options: [
        "Usability",
        "Efficiency",
        "Shapes and Colors",
        "Innovation"
      ],
      correctAnswer: 2,
      explanation: "When a designer acts in a \"form-giving\" capacity, they are focused on the aesthetic, physical, and visual surface of the product. This primarily involves manipulating shapes, colors, textures, and styling."
    },
    {
      id: 76,
      question: "Which of the following is NOT a category in the futures cone?",
      options: [
        "Plausible",
        "Preposterous",
        "Suitable",
        "Probable"
      ],
      correctAnswer: 2,
      explanation: "The Futures Cone is a visual tool used in foresight design to map out different scenarios. Its standard categories include Probable, Plausible, Possible, Preferred, and Preposterous. \"Suitable\" is not a recognized category in this framework."
    },
    {
      id: 77,
      question: "Where were the earliest known table forks used?",
      options: [
        "Japan",
        "France",
        "Italy",
        "Ancient Egypt & China"
      ],
      correctAnswer: 3,
      explanation: "While modern dining etiquette is often associated with European history, the earliest archaeological evidence of forks being used as table utensils traces back to Ancient Egypt and Ancient China."
    },
    {
      id: 78,
      question: "The futures cone is used to simplify the process of:",
      options: [
        "Foresight",
        "Scenarios",
        "Thinking",
        "Design"
      ],
      correctAnswer: 0,
      explanation: "The futures cone visually breaks down the vast, overwhelming concept of \"the future\" into manageable sections (probable, preferred, etc.). This simplifies the complex process of \"foresight\"—allowing designers to anticipate and plan for what might happen."
    },
    {
      id: 79,
      question: "\"Planned obsolescence\" is best described as:",
      options: [
        "Poor production",
        "A Business strategy",
        "A Scientific strategy",
        "A Growth strategy"
      ],
      correctAnswer: 1,
      explanation: "Planned obsolescence is not an accident of poor manufacturing; it is a calculated business strategy. Companies design products with a limited useful lifespan to ensure that consumers will need to purchase replacements, thereby driving continuous revenue."
    },
    {
      id: 80,
      question: "The ability to ___ and ___ are now more important to designers than traditional technical skills.",
      options: [
        "Copy and imitate",
        "Prototype and draw",
        "Dream and meditate",
        "Conceptualize and plan"
      ],
      correctAnswer: 3,
      explanation: "With the rise of AI, CAD, and 3D printing handling the heavy lifting of technical production, a modern designer's true value lies in their cognitive abilities—specifically, their ability to conceptualize complex ideas and plan strategic interventions."
    },
    {
      id: 81,
      question: "Design is fundamentally considered:",
      options: [
        "A human want",
        "Not important",
        "A basic human ability",
        "An exclusive professional skill"
      ],
      correctAnswer: 2,
      explanation: "This refers to the concept of \"diffuse design.\" Long before universities issued design degrees, early humans were altering their environments and making tools. Design is an innate, basic human ability to adapt resources to meet needs."
    },
    {
      id: 82,
      question: "What is the main purpose of a \"persona\" in design?",
      options: [
        "To define wicked problems.",
        "To represent fictional users based on research.",
        "To test prototypes.",
        "To develop business models."
      ],
      correctAnswer: 1,
      explanation: "Personas translate cold, hard research data into relatable, fictional characters. By giving the data a face and a name, the design team can better empathize with the user's motivations and keep their specific needs central throughout the project."
    },
    {
      id: 83,
      question: "Which of the following is a classic example of a \"Wicked Problem\"?",
      options: [
        "Building a bookshelf",
        "Designing a phone case",
        "Choosing a font for a logo",
        "Traffic Jam in a city"
      ],
      correctAnswer: 3,
      explanation: "Building a shelf or designing a phone case are \"Tame\" problems with clear, testable solutions. A city traffic jam involves thousands of variables, human behaviors, and interconnected systems, making it a highly complex, \"Wicked\" problem."
    },
    {
      id: 84,
      question: "Which type of future describes what we want to happen?",
      options: [
        "Possible",
        "Preferred",
        "Reliable",
        "Probable"
      ],
      correctAnswer: 1,
      explanation: "Within the Futures Cone framework, the \"Preferred\" future is the specific scenario that stakeholders actively desire and work toward achieving, shifting away from merely what is likely (Probable) to happen."
    },
    {
      id: 85,
      question: "What is the best description for a \"Preposterous future\"?",
      options: [
        "A future that is rooted in the present.",
        "A future that refers to what we would not like to happen.",
        "A future that refers to what we would like to happen.",
        "Futures that we think will never happen."
      ],
      correctAnswer: 3,
      explanation: "In foresight design, \"Preposterous\" futures represent the extreme outer edge of the cone. These are scenarios that seem completely impossible or absurd based on our current understanding of reality."
    },
    {
      id: 86,
      question: "___ is an approach to design attempting to actively involve all stakeholders in the design process.",
      options: [
        "Planned obsolescence",
        "Product Design",
        "Participatory design",
        "Creative Design"
      ],
      correctAnswer: 2,
      explanation: "Participatory design breaks down the wall between the \"expert\" designer and the user. It brings citizens, customers, and partners directly into the creative process to ensure the final outcome is truly beneficial to the community it serves."
    },
    {
      id: 87,
      question: "According to the basic human requirements discussed in the course, one of the essential human needs is:",
      options: [
        "Gold",
        "Apple watches",
        "Food",
        "Cars"
      ],
      correctAnswer: 2,
      explanation: "Design must distinguish between \"Needs\" and \"Wants.\" Gold, luxury cars, and smartwatches are designed wants. Food, alongside shelter and clothing, represents a fundamental human need that early proto-designers sought to secure."
    },
    {
      id: 88,
      question: "___ is a tool for anticipating, imagining, and designing future possibilities.",
      options: [
        "Six thinking hats",
        "Scamper",
        "Participatory design",
        "Futures Literacy"
      ],
      correctAnswer: 3,
      explanation: "Futures Literacy is a specific capability and methodology that allows designers to move beyond reacting to the present. It empowers them to systematically imagine various future scenarios (using tools like the futures cone) to design proactive solutions."
    },
    {
      id: 89,
      question: "Who introduced into his factory what later became known as the \"division of labour\"?",
      options: [
        "Raymond Loewy",
        "Josiah Wedgwood",
        "Louis Sullivan",
        "Henry Ford"
      ],
      correctAnswer: 1,
      explanation: "Before Ford's assembly lines, Josiah Wedgwood revolutionized the pottery industry in the 1770s. By breaking down the crafting process into specialized, separate tasks for different workers, he laid the foundational blueprint for mass production."
    },
    {
      id: 90,
      question: "Humans speak through languages. Systems and things speak through:",
      options: [
        "Code",
        "Emotions",
        "Design",
        "Architecture"
      ],
      correctAnswer: 2,
      explanation: "Just as humans use words to convey intent and meaning, objects use design. The shape of a chair, the layout of a dashboard, or the color of a warning light are all ways that inanimate systems \"speak\" to us, telling us how they should be used."
    }
  ]
};
