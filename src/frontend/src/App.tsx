import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Info,
  Lock,
  LogOut,
  Moon,
  RotateCcw,
  Search,
  Shield,
  Sun,
  Trash2,
  UserCheck,
  UserX,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useActor } from "./hooks/useActor";

type View = "login" | "flashcards" | "admin" | "request";

interface Flashcard {
  id: number;
  category: string;
  q: string;
  a: string;
  tip: string;
}

const flashcardData: Flashcard[] = [
  {
    id: 1,
    category: "Bacterial",
    q: "Main target organ of Salmonella typhi?",
    a: "Small Intestine",
    tip: "Don't confuse with Large Intestine (Amoebiasis).",
  },
  {
    id: 2,
    category: "Bacterial",
    q: "Standard diagnostic test for Typhoid?",
    a: "Widal Test",
    tip: "Named after Georges-Fernand Widal.",
  },
  {
    id: 3,
    category: "Bacterial",
    q: "Temperature range for Typhoid fever?",
    a: "39°C to 40°C",
    tip: "NCERT specific numbers are favorites for MCQs.",
  },
  {
    id: 4,
    category: "Bacterial",
    q: "Classic 'carrier' case for Typhoid?",
    a: "Typhoid Mary (Mary Mallon)",
    tip: "She was a cook who spread it for years.",
  },
  {
    id: 5,
    category: "Bacterial",
    q: "Pneumonia affects which part of lungs?",
    a: "Alveoli (fill with fluid)",
    tip: "Common Cold does NOT affect the lungs.",
  },
  {
    id: 6,
    category: "Bacterial",
    q: "Pathogens causing Pneumonia?",
    a: "Streptococcus pneumoniae & Haemophilus influenzae",
    tip: "NEET often asks for BOTH names.",
  },
  {
    id: 7,
    category: "Bacterial",
    q: "Severe Pneumonia symptom on fingers?",
    a: "Lips and fingernails turn gray to bluish",
    tip: "Indicates Cyanosis (lack of oxygen).",
  },
  {
    id: 8,
    category: "Viral",
    q: "Tissue targeted by Rhino viruses?",
    a: "Nose and respiratory passage (not lungs)",
    tip: "Crucial distinction from Pneumonia.",
  },
  {
    id: 9,
    category: "Viral",
    q: "Typical duration of Common Cold?",
    a: "3 to 7 days",
    tip: "Spreads via contaminated objects (fomites).",
  },
  {
    id: 10,
    category: "Protozoan",
    q: "Most serious/fatal type of Malaria?",
    a: "Malignant Malaria (P. falciparum)",
    tip: "Plasmodium falciparum is the killer.",
  },
  {
    id: 11,
    category: "Protozoan",
    q: "Infective stage of Plasmodium for humans?",
    a: "Sporozoites",
    tip: "Injected by mosquito saliva.",
  },
  {
    id: 12,
    category: "Protozoan",
    q: "Where does Plasmodium first multiply in humans?",
    a: "Liver Cells",
    tip: "Multiplies asexually here before RBCs.",
  },
  {
    id: 13,
    category: "Protozoan",
    q: "Toxic substance causing Malarial chills?",
    a: "Hemozoin",
    tip: "Released every time RBCs rupture.",
  },
  {
    id: 14,
    category: "Protozoan",
    q: "Vector for Malaria?",
    a: "Female Anopheles mosquito",
    tip: "Vector and Primary Host (sexual cycle).",
  },
  {
    id: 15,
    category: "Protozoan",
    q: "Infective stage for the mosquito?",
    a: "Gametocytes",
    tip: "Taken in during a blood meal from human.",
  },
  {
    id: 16,
    category: "Protozoan",
    q: "Site of fertilization in Plasmodium?",
    a: "Mosquito Gut/Stomach",
    tip: "Sexual reproduction happens in the vector.",
  },
  {
    id: 17,
    category: "Protozoan",
    q: "Pathogen for Amoebiasis?",
    a: "Entamoeba histolytica",
    tip: "It is a protozoan parasite of the large intestine.",
  },
  {
    id: 18,
    category: "Protozoan",
    q: "Stools with excess mucus and blood clots?",
    a: "Amoebiasis / Amoebic dysentery",
    tip: "Classic symptom description from NCERT.",
  },
  {
    id: 19,
    category: "Protozoan",
    q: "Mechanical carrier for Amoebiasis?",
    a: "Housefly",
    tip: "Transfers parasite from feces to food.",
  },
  {
    id: 20,
    category: "Helminthic",
    q: "Common name for Ascaris?",
    a: "Roundworm",
    tip: "Intestinal parasite.",
  },
  {
    id: 21,
    category: "Helminthic",
    q: "Disease causing intestinal blockage?",
    a: "Ascariasis",
    tip: "Also causes internal bleeding and muscular pain.",
  },
  {
    id: 22,
    category: "Helminthic",
    q: "How is Ascariasis transmitted?",
    a: "Contaminated water, vegetables, fruits (eggs in soil)",
    tip: "Eggs excreted via human feces.",
  },
  {
    id: 23,
    category: "Helminthic",
    q: "Pathogen for Elephantiasis?",
    a: "Wuchereria (W. bancrofti / W. malay)",
    tip: "Also called Filarial worms.",
  },
  {
    id: 24,
    category: "Helminthic",
    q: "Tissue affected by Wuchereria?",
    a: "Lymphatic vessels of lower limbs",
    tip: "Genital organs are often affected/deformed.",
  },
  {
    id: 25,
    category: "Fungal",
    q: "Genera causing Ringworm?",
    a: "Microsporum, Trichophyton, Epidermophyton",
    tip: "Learn all three genera for Match the Following.",
  },
  {
    id: 26,
    category: "Fungal",
    q: "Appearance of Ringworm?",
    a: "Dry, scaly lesions on skin, nails, scalp",
    tip: "Accompanied by intense itching.",
  },
  {
    id: 27,
    category: "Control",
    q: "Gambusia fish utility?",
    a: "Feeds on mosquito larvae",
    tip: "Biological control for Malaria/Dengue.",
  },
  {
    id: 28,
    category: "Control",
    q: "Vector for Dengue and Chikungunya?",
    a: "Aedes mosquitoes",
    tip: "Unlike Anopheles, these bite during the day.",
  },
  {
    id: 29,
    category: "Immunity",
    q: "Innate immunity is specific or non-specific?",
    a: "Non-specific",
    tip: "It is present from the time of birth.",
  },
  {
    id: 30,
    category: "Immunity",
    q: "Skin is which type of barrier?",
    a: "Physical Barrier",
    tip: "The main barrier preventing entry of germs.",
  },
  {
    id: 31,
    category: "Immunity",
    q: "Mucus coating is found where?",
    a: "Respiratory, GI, and Urogenital tracts",
    tip: "Traps microbes physically.",
  },
  {
    id: 32,
    category: "Immunity",
    q: "HCl in stomach is which barrier?",
    a: "Physiological Barrier",
    tip: "Acidic pH kills ingested bacteria.",
  },
  {
    id: 33,
    category: "Immunity",
    q: "Enzyme in saliva/tears?",
    a: "Lysozyme",
    tip: "An antibacterial physiological barrier.",
  },
  {
    id: 34,
    category: "Immunity",
    q: "PMNL stands for?",
    a: "Polymorpho-nuclear Leukocytes",
    tip: "Refers to Neutrophils (Cellular barrier).",
  },
  {
    id: 35,
    category: "Immunity",
    q: "Monocytes and Macrophages are...?",
    a: "Phagocytic cells",
    tip: "Part of the Cellular barrier.",
  },
  {
    id: 36,
    category: "Immunity",
    q: "Proteins protecting non-infected cells from viruses?",
    a: "Interferons",
    tip: "Cytokine barrier produced by infected cells.",
  },
  {
    id: 37,
    category: "Immunity",
    q: "Characteristics of Acquired Immunity?",
    a: "Specificity, Diversity, Self/Non-self Recognition, Memory",
    tip: "Pathogen-specific defense.",
  },
  {
    id: 38,
    category: "Immunity",
    q: "Response on first encounter with pathogen?",
    a: "Primary Response (Low intensity)",
    tip: "Slow to develop.",
  },
  {
    id: 39,
    category: "Immunity",
    q: "The 'Anamnestic' response refers to...?",
    a: "Secondary/Subsequent encounter",
    tip: "Highly intensified due to memory.",
  },
  {
    id: 40,
    category: "Immunity",
    q: "Lymphocytes produced in bone marrow?",
    a: "B-cells and T-cells",
    tip: "B-cells stay, T-cells migrate to Thymus.",
  },
  {
    id: 41,
    category: "Immunity",
    q: "Cells producing antibodies?",
    a: "B-lymphocytes",
    tip: "T-cells help them, but don't secrete antibodies.",
  },
  {
    id: 42,
    category: "Immunity",
    q: "Antibody molecular formula?",
    a: "H2L2",
    tip: "2 Heavy chains, 2 Light chains.",
  },
  {
    id: 43,
    category: "Immunity",
    q: "Humoral Immune Response is mediated by...?",
    a: "Antibodies in Blood (Humors)",
    tip: "Managed by B-cells.",
  },
  {
    id: 44,
    category: "Immunity",
    q: "Cell-Mediated Immunity (CMI) is mediated by...?",
    a: "T-lymphocytes",
    tip: "Critical for Graft Rejection.",
  },
  {
    id: 45,
    category: "Immunity",
    q: "Most abundant antibody type?",
    a: "IgG",
    tip: "Only one that crosses the placenta.",
  },
  {
    id: 46,
    category: "Immunity",
    q: "Antibody in Colostrum?",
    a: "IgA",
    tip: "Provides passive immunity to infants.",
  },
  {
    id: 47,
    category: "Immunity",
    q: "Antibody involved in Allergic reactions?",
    a: "IgE",
    tip: "Triggers Histamine release from Mast cells.",
  },
  {
    id: 48,
    category: "Immunity",
    q: "Active vs Passive: Speed?",
    a: "Passive is fast; Active is slow",
    tip: "Passive is for immediate emergencies (Snake bite).",
  },
  {
    id: 49,
    category: "Immunity",
    q: "Example of Passive Immunity?",
    a: "Anti-tetanus serum / Anti-venom",
    tip: "Injecting pre-formed antibodies.",
  },
  {
    id: 50,
    category: "Immunity",
    q: "Vaccination is based on which property?",
    a: "Memory",
    tip: "Generates memory B and T cells.",
  },
  {
    id: 51,
    category: "Immunity",
    q: "Hepatitis B vaccine source?",
    a: "Yeast (using Recombinant DNA)",
    tip: "A classic Biotech success.",
  },
  {
    id: 52,
    category: "Immunity",
    q: "Autoimmune disease example?",
    a: "Rheumatoid Arthritis",
    tip: "Body attacks its own self-cells.",
  },
  {
    id: 53,
    category: "Immunity",
    q: "Primary Lymphoid Organs?",
    a: "Bone Marrow and Thymus",
    tip: "Where lymphocytes mature.",
  },
  {
    id: 54,
    category: "Immunity",
    q: "Secondary Lymphoid Organs?",
    a: "Spleen, Lymph Nodes, Tonsils, MALT",
    tip: "Where interaction with antigens occurs.",
  },
  {
    id: 55,
    category: "Immunity",
    q: "Largest reservoir of Erythrocytes?",
    a: "Spleen",
    tip: "Acts as a blood filter.",
  },
  {
    id: 56,
    category: "Immunity",
    q: "Percentage of MALT in lymphoid tissue?",
    a: "50%",
    tip: "Found in linings of major tracts.",
  },
  {
    id: 57,
    category: "Immunity",
    q: "Organ shrinking with age?",
    a: "Thymus",
    tip: "Reason for weak immunity in elderly.",
  },
  {
    id: 58,
    category: "AIDS",
    q: "HIV belongs to which group?",
    a: "Retrovirus",
    tip: "RNA genome with an envelope.",
  },
  {
    id: 59,
    category: "AIDS",
    q: "Enzyme for HIV replication?",
    a: "Reverse Transcriptase",
    tip: "RNA -> DNA conversion.",
  },
  {
    id: 60,
    category: "AIDS",
    q: "The 'HIV Factory'?",
    a: "Macrophages",
    tip: "HIV multiplies here before T-cells.",
  },
  {
    id: 61,
    category: "AIDS",
    q: "HIV depletes which specific cells?",
    a: "Helper T-lymphocytes (TH cells)",
    tip: "Leads to severe immunodeficiency.",
  },
  {
    id: 62,
    category: "AIDS",
    q: "Diagnostic test for AIDS?",
    a: "ELISA",
    tip: "Enzyme Linked Immuno-Sorbent Assay.",
  },
  {
    id: 63,
    category: "Cancer",
    q: "Property lost by cancer cells?",
    a: "Contact Inhibition",
    tip: "Normal cells stop growth when they touch.",
  },
  {
    id: 64,
    category: "Cancer",
    q: "Most feared property of malignant tumors?",
    a: "Metastasis",
    tip: "Spreading to distant organs via blood.",
  },
  {
    id: 65,
    category: "Cancer",
    q: "Normal genes that become oncogenic?",
    a: "Proto-oncogenes (c-onc)",
    tip: "Activated by carcinogens.",
  },
  {
    id: 66,
    category: "Cancer",
    q: "Chemical carcinogen in tobacco smoke?",
    a: "Nicotine / Tar / Polycyclic hydrocarbons",
    tip: "Linked to lung cancer.",
  },
  {
    id: 67,
    category: "Cancer",
    q: "MRI uses which type of radiation?",
    a: "Non-ionizing radiation",
    tip: "Safe and highly accurate.",
  },
  {
    id: 68,
    category: "Cancer",
    q: "Biological response modifier for treatment?",
    a: "alpha-interferon",
    tip: "Activates immune system against tumor.",
  },
  {
    id: 71,
    category: "Drugs",
    q: "Principal site of cannabinoid receptors in body?",
    a: "Brain",
    tip: "Interacts specifically with neural pathways.",
  },
  {
    id: 72,
    category: "Drugs",
    q: "Cocaine is obtained from which plant?",
    a: "Erythroxylum coca",
    tip: "Native to South America.",
  },
  {
    id: 73,
    category: "Drugs",
    q: "High dosage of cocaine leads to...?",
    a: "Hallucinations",
    tip: "Distorts sensory perception.",
  },
  {
    id: 74,
    category: "Drugs",
    q: "Datura and Atropa belladonna are famous for...?",
    a: "Hallucinogenic properties",
    tip: "Often mentioned in toxicology questions.",
  },
  {
    id: 75,
    category: "Lifestyle",
    q: "Smoking increases which gas in blood?",
    a: "Carbon Monoxide (CO)",
    tip: "Displaces oxygen from hemoglobin.",
  },
  {
    id: 76,
    category: "Lifestyle",
    q: "Tobacco use is linked to which cancer apart from lung?",
    a: "Urinary bladder cancer",
    tip: "Carcinogens are excreted in urine.",
  },
  {
    id: 77,
    category: "Abuse",
    q: "Chronic alcohol use targets which organ?",
    a: "Liver (Cirrhosis)",
    tip: "Causes irreversible scarring.",
  },
  {
    id: 78,
    category: "Abuse",
    q: "Anabolic steroids lead to which effect in females?",
    a: "Masculinization (Deepening of voice)",
    tip: "Also abnormal menstrual cycles.",
  },
  {
    id: 79,
    category: "Abuse",
    q: "Psychological link between childhood and adulthood?",
    a: "Adolescence",
    tip: "Period of vulnerability to drug use.",
  },
  {
    id: 80,
    category: "AIDS",
    q: "National agency for AIDS control in India?",
    a: "NACO",
    tip: "National AIDS Control Organisation.",
  },
  {
    id: 81,
    category: "Cancer",
    q: "Method to examine suspected cancerous tissue?",
    a: "Biopsy and Histopathology",
    tip: "A piece of tissue is cut and stained.",
  },
  {
    id: 82,
    category: "Cancer",
    q: "Common side effect of chemotherapy?",
    a: "Hair loss and Anemia",
    tip: "Drugs affect rapidly dividing cells (hair/marrow).",
  },
  {
    id: 83,
    category: "Drugs",
    q: "Barbiturates and Benzodiazepines are medicines for?",
    a: "Insomnia and Depression",
    tip: "Often abused for their sedative effects.",
  },
  {
    id: 84,
    category: "Drugs",
    q: "What is the infective form of HIV?",
    a: "Single Stranded RNA",
    tip: "Reverse transcribed to DNA.",
  },
  {
    id: 85,
    category: "Immunity",
    q: "MALT constitutes about what % of lymphoid tissue?",
    a: "50%",
    tip: "Found in respiratory, digestive, and urogenital tracts.",
  },
  {
    id: 86,
    category: "Drugs",
    q: "Morphine acetylation produces...?",
    a: "Heroin (Smack)",
    tip: "White, bitter, crystalline compound.",
  },
  {
    id: 87,
    category: "Lifestyle",
    q: "Smoking causes deficiency of which gas in tissues?",
    a: "Oxygen (O2)",
    tip: "Due to high CO levels.",
  },
  {
    id: 88,
    category: "Sports",
    q: "Drug misused by sportspersons to mask pain?",
    a: "Narcotic Analgesics",
    tip: "Prevents perception of injury.",
  },
  {
    id: 89,
    category: "Sports",
    q: "Diuretics are abused in sports for...?",
    a: "Weight reduction / Hiding other drugs",
    tip: "Increases urine volume.",
  },
  {
    id: 90,
    category: "Cancer",
    q: "CT (Computed Tomography) uses...?",
    a: "X-rays",
    tip: "Generates a 3D image of internals.",
  },
  {
    id: 150,
    category: "Control",
    q: "Who can help with severe addiction?",
    a: "Psychologists and Psychiatrists",
    tip: "Professional medical help.",
  },
];

const plantAnatomyData: Flashcard[] = [
  {
    id: 201,
    category: "Meristematic",
    q: "What are primary meristems?",
    a: "Apical and Intercalary meristems.",
    tip: "They appear early in life and contribute to the primary plant body.",
  },
  {
    id: 202,
    category: "Meristematic",
    q: "Which meristem is responsible for the regeneration of grass eaten by herbivores?",
    a: "Intercalary meristem.",
    tip: "It is located between mature tissues.",
  },
  {
    id: 203,
    category: "Meristematic",
    q: "Define secondary or lateral meristems.",
    a: "Meristems that appear later than primary meristems and cause an increase in girth.",
    tip: "Examples include fascicular vascular cambium and cork cambium.",
  },
  {
    id: 204,
    category: "Meristematic",
    q: "Which meristem produces the wood in a tree?",
    a: "Lateral (Secondary) meristems.",
    tip: "Secondary growth is absent in most monocots.",
  },
  {
    id: 205,
    category: "Meristematic",
    q: "Where is the shoot apical meristem located?",
    a: "At the distant-most region of the stem axis.",
    tip: "It produces leaves and axillary buds.",
  },
  {
    id: 206,
    category: "Meristematic",
    q: "What kind of protoplasm is found in meristematic cells?",
    a: "Dense protoplasm.",
    tip: "Cells are also characterized by a prominent nucleus and thin cellulose walls.",
  },
  {
    id: 207,
    category: "Meristematic",
    q: "What is the common shape of meristematic cells?",
    a: "Isodiametric.",
    tip: "Isodiametric means having equal diameters in all directions.",
  },
  {
    id: 208,
    category: "Permanent Tissues",
    q: "What are the common shapes of parenchyma cells?",
    a: "Isodiametric, spherical, oval, round, elongated, or polygonal.",
    tip: "They have thin walls made of cellulose.",
  },
  {
    id: 209,
    category: "Permanent Tissues",
    q: "Which tissue provides mechanical support to the petiole of a leaf?",
    a: "Collenchyma.",
    tip: "Collenchyma is usually absent in monocots.",
  },
  {
    id: 210,
    category: "Permanent Tissues",
    q: "Where is collenchyma found in dicot stems?",
    a: "Below the epidermis (hypodermis).",
    tip: "It contains chloroplasts and can assimilate food.",
  },
  {
    id: 211,
    category: "Permanent Tissues",
    q: "What makes sclerenchyma cells dead at maturity?",
    a: "Extensive lignification of cell walls and loss of protoplasm.",
    tip: "They provide purely mechanical support.",
  },
  {
    id: 212,
    category: "Permanent Tissues",
    q: "Where are sclereids commonly found?",
    a: "Fruit walls of nuts, pulp of guava, pear, sapota, and seed coats of legumes.",
    tip: "Sclereids are spherical with very narrow lumens.",
  },
  {
    id: 213,
    category: "Permanent Tissues",
    q: "Which simple tissue has conspicuous intercellular spaces?",
    a: "Parenchyma.",
    tip: "Collenchyma and Sclerenchyma generally lack intercellular spaces.",
  },
  {
    id: 214,
    category: "Permanent Tissues",
    q: "What is the function of parenchyma?",
    a: "Photosynthesis, storage, and secretion.",
    tip: "It forms the bulk of the plant body (ground tissue).",
  },
  {
    id: 215,
    category: "Permanent Tissues",
    q: "What substance is specifically deposited in the corners of collenchyma?",
    a: "Cellulose, hemicellulose, and pectin.",
    tip: "This uneven thickening allows for flexibility and support.",
  },
  {
    id: 216,
    category: "Permanent Tissues",
    q: "Describe the shape of sclerenchyma fibres.",
    a: "Thick-walled, elongated, and pointed cells.",
    tip: "They usually occur in groups or bundles.",
  },
  {
    id: 217,
    category: "Xylem",
    q: "What is the primary function of tracheids and vessels?",
    a: "Water and mineral transport.",
    tip: "Both are dead at maturity and lack protoplasm.",
  },
  {
    id: 218,
    category: "Xylem",
    q: "How do vessels differ from tracheids?",
    a: "Vessels are long cylindrical structures with a large central cavity and perforated end walls.",
    tip: "Tracheids have tapering ends and are not perforated.",
  },
  {
    id: 219,
    category: "Xylem",
    q: "Which xylem element is living?",
    a: "Xylem parenchyma.",
    tip: "It stores food (starch, fat) and tannins.",
  },
  {
    id: 220,
    category: "Xylem",
    q: "What is the role of xylem parenchyma?",
    a: "Storage and radial conduction of water.",
    tip: "Radial conduction occurs via ray parenchymatous cells.",
  },
  {
    id: 221,
    category: "Xylem",
    q: "In which plant group are vessels typically absent?",
    a: "Gymnosperms.",
    tip: "Presence of vessels is a characteristic of angiosperms.",
  },
  {
    id: 222,
    category: "Xylem",
    q: "What are 'wood fibres' in the context of xylem?",
    a: "Xylem fibres.",
    tip: "They have highly thickened walls and obliterated central lumens.",
  },
  {
    id: 223,
    category: "Xylem",
    q: "Define 'Exarch' xylem condition.",
    a: "Protoxylem lies towards periphery and metaxylem towards center.",
    tip: "Exarch is characteristic of ROOTS.",
  },
  {
    id: 224,
    category: "Xylem",
    q: "Define 'Endarch' xylem condition.",
    a: "Protoxylem lies towards center and metaxylem towards periphery.",
    tip: "Endarch is characteristic of STEMS.",
  },
  {
    id: 225,
    category: "Xylem",
    q: "What material makes up the cell wall of xylem parenchyma?",
    a: "Cellulose.",
    tip: "While other xylem parts are lignified, parenchyma remains cellulosic.",
  },
  {
    id: 226,
    category: "Phloem",
    q: "Name the elements of phloem in angiosperms.",
    a: "Sieve tube elements, companion cells, phloem parenchyma, and phloem fibres.",
    tip: "Gymnosperms have albuminous cells and sieve cells instead.",
  },
  {
    id: 227,
    category: "Phloem",
    q: "Why do sieve tubes lack a nucleus at maturity?",
    a: "To allow for efficient longitudinal transport of food.",
    tip: "Their function is controlled by the nucleus of companion cells.",
  },
  {
    id: 228,
    category: "Phloem",
    q: "What is the structural connection between sieve tubes and companion cells?",
    a: "Pit fields in their common longitudinal walls.",
    tip: "This connection helps maintain the pressure gradient.",
  },
  {
    id: 229,
    category: "Phloem",
    q: "Which phloem component is absent in primary phloem?",
    a: "Phloem fibres (Bast fibres).",
    tip: "They are found only in secondary phloem.",
  },
  {
    id: 230,
    category: "Phloem",
    q: "What is stored in phloem parenchyma?",
    a: "Resins, latex, and mucilage.",
    tip: "This tissue is absent in most monocots.",
  },
  {
    id: 231,
    category: "Phloem",
    q: "Distinguish between protophloem and metaphloem.",
    a: "Protophloem: narrow sieve tubes (formed first). Metaphloem: bigger sieve tubes (formed later).",
    tip: "This is similar to the protoxylem/metaxylem distinction.",
  },
  {
    id: 232,
    category: "Phloem",
    q: "What are sieve plates?",
    a: "Perforated end walls of sieve tube elements.",
    tip: "They look like a sieve, allowing cytoplasmic continuity.",
  },
  {
    id: 233,
    category: "Phloem",
    q: "Describe the shape of phloem parenchyma cells.",
    a: "Elongated, tapering cylindrical cells with dense cytoplasm and nucleus.",
    tip: "They are connected by plasmodesmatal connections.",
  },
  {
    id: 234,
    category: "Tissue Systems",
    q: "What is the role of the cuticle?",
    a: "Prevents water loss.",
    tip: "Cuticle is absent in roots.",
  },
  {
    id: 235,
    category: "Tissue Systems",
    q: "What are root hairs?",
    a: "Unicellular elongations of epidermal cells.",
    tip: "They absorb water and minerals from soil.",
  },
  {
    id: 236,
    category: "Tissue Systems",
    q: "What is the stomatal apparatus?",
    a: "Stomatal aperture + Guard cells + Subsidiary cells.",
    tip: "Guard cells regulate opening and closing.",
  },
  {
    id: 237,
    category: "Tissue Systems",
    q: "How do guard cells differ in grasses?",
    a: "They are dumb-bell shaped.",
    tip: "In most dicots, they are bean-shaped.",
  },
  {
    id: 238,
    category: "Tissue Systems",
    q: "What constitutes the ground tissue system?",
    a: "All tissues except epidermis and vascular bundles.",
    tip: "Includes cortex, pericycle, pith, and medullary rays.",
  },
  {
    id: 239,
    category: "Tissue Systems",
    q: "Define radial vascular bundles.",
    a: "Xylem and phloem arranged in an alternate manner on different radii.",
    tip: "This is the characteristic arrangement of ROOTS.",
  },
  {
    id: 240,
    category: "Tissue Systems",
    q: "Define conjoint vascular bundles.",
    a: "Xylem and phloem situated at the same radius.",
    tip: "Characteristic of stems and leaves.",
  },
  {
    id: 241,
    category: "Tissue Systems",
    q: "What are trichomes?",
    a: "Epidermal hairs on the stem, usually multicellular.",
    tip: "They can be branched, unbranched, soft, or stiff, and sometimes secretory.",
  },
  {
    id: 242,
    category: "Tissue Systems",
    q: "Do guard cells contain chloroplasts?",
    a: "Yes, they possess chloroplasts.",
    tip: "This is unique because other epidermal cells usually lack them.",
  },
  {
    id: 243,
    category: "Dicot/Monocot",
    q: "What is the epiblema?",
    a: "The outermost layer (epidermis) of the root.",
    tip: "Many cells of epiblema protrude as root hairs.",
  },
  {
    id: 244,
    category: "Dicot/Monocot",
    q: "What are Casparian strips?",
    a: "Suberin-thickened, water-impermeable bands in root endodermis.",
    tip: "They force water to move through the symplast.",
  },
  {
    id: 245,
    category: "Dicot/Monocot",
    q: "Where does the initiation of lateral roots occur?",
    a: "In the pericycle.",
    tip: "The pericycle is also where the vascular cambium starts in dicot roots.",
  },
  {
    id: 246,
    category: "Dicot/Monocot",
    q: "What is conjunctive tissue?",
    a: "Parenchymatous cells found between xylem and phloem in roots.",
    tip: "It sits in the 'gaps' between vascular bundles.",
  },
  {
    id: 247,
    category: "Dicot/Monocot",
    q: "Define 'Polyarch' condition.",
    a: "Presence of more than six xylem bundles.",
    tip: "Polyarch is characteristic of MONOCOT roots.",
  },
  {
    id: 248,
    category: "Dicot/Monocot",
    q: "Which root has a large and well-developed pith?",
    a: "Monocot root.",
    tip: "In dicot roots, pith is small or inconspicuous.",
  },
  {
    id: 249,
    category: "Dicot/Monocot",
    q: "How many vascular bundles are typically found in a dicot root?",
    a: "Two to four.",
    tip: "Later, a cambium ring develops between xylem and phloem.",
  },
  {
    id: 250,
    category: "Dicot/Monocot",
    q: "What is the hypodermis in a dicot stem made of?",
    a: "Collenchyma.",
    tip: "It provides mechanical strength to the young stem.",
  },
  {
    id: 251,
    category: "Dicot/Monocot",
    q: "What is the hypodermis in a monocot stem made of?",
    a: "Sclerenchyma.",
    tip: "Recall: Dicot = Collenchyma, Monocot = Sclerenchyma.",
  },
  {
    id: 252,
    category: "Dicot/Monocot",
    q: "What are medullary rays?",
    a: "Radially placed parenchymatous cells between vascular bundles in dicot stems.",
    tip: "They connect the pith to the cortex.",
  },
  {
    id: 253,
    category: "Dicot/Monocot",
    q: "Describe the vascular bundle of a dicot stem.",
    a: "Arranged in a ring, conjoint, open, with endarch protoxylem.",
    tip: "The 'ring' arrangement is a diagnostic feature.",
  },
  {
    id: 254,
    category: "Dicot/Monocot",
    q: "Why are monocot vascular bundles called 'closed'?",
    a: "Because they lack cambium.",
    tip: "Closed bundles cannot undergo secondary growth.",
  },
  {
    id: 255,
    category: "Dicot/Monocot",
    q: "Which stem features 'water-containing cavities' in vascular bundles?",
    a: "Monocot stem.",
    tip: "These are often formed by disintegrated protoxylem.",
  },
  {
    id: 256,
    category: "Dicot/Monocot",
    q: "What is the 'Starch Sheath'?",
    a: "The endodermis of a dicot stem.",
    tip: "Cells are rich in starch grains.",
  },
  {
    id: 257,
    category: "Dicot/Monocot",
    q: "Where is the bundle sheath found in a monocot stem?",
    a: "Surrounding each vascular bundle; it is sclerenchymatous.",
    tip: "This helps support the scattered bundles.",
  },
  {
    id: 258,
    category: "Dicot/Monocot",
    q: "What is mesophyll?",
    a: "Ground tissue of the leaf containing chloroplasts.",
    tip: "It is the main site of photosynthesis.",
  },
  {
    id: 259,
    category: "Dicot/Monocot",
    q: "Distinguish palisade and spongy parenchyma.",
    a: "Palisade: Adaxial, elongated, vertical. Spongy: Abaxial, round, loose with air cavities.",
    tip: "Found in dorsiventral (dicot) leaves.",
  },
  {
    id: 260,
    category: "Dicot/Monocot",
    q: "Which leaf surface usually has more stomata in dicots?",
    a: "Abaxial (lower) surface.",
    tip: "The upper surface may lack stomata entirely.",
  },
  {
    id: 261,
    category: "Dicot/Monocot",
    q: "What is an isobilateral leaf?",
    a: "A leaf where stomata are equal on both sides and mesophyll is not differentiated.",
    tip: "Typical of monocots.",
  },
  {
    id: 262,
    category: "Dicot/Monocot",
    q: "What happens when bulliform cells become flaccid?",
    a: "The leaf curls inwards to minimize water loss.",
    tip: "When turgid, they expose the leaf surface.",
  },
  {
    id: 263,
    category: "Dicot/Monocot",
    q: "Why are vascular bundles similar in size in monocot leaves?",
    a: "Due to parallel venation.",
    tip: "In dicots, bundle size varies with vein thickness.",
  },
  {
    id: 264,
    category: "Dicot/Monocot",
    q: "What are bulliform cells?",
    a: "Large, empty, colorless cells on the adaxial epidermis of grass leaves.",
    tip: "They are modified epidermal cells.",
  },
  {
    id: 265,
    category: "Dicot/Monocot",
    q: "Describe the bundle sheath in a dicot leaf.",
    a: "A layer of thick-walled cells surrounding vascular bundles.",
    tip: "The size of bundles depends on the size of the veins.",
  },
  {
    id: 266,
    category: "Secondary Growth",
    q: "What is Phellogen technically called?",
    a: "Cork cambium.",
    tip: "It is a lateral meristem that develops during secondary growth.",
  },
  {
    id: 267,
    category: "Secondary Growth",
    q: "What is the collective name for phellogen, phellem, and phelloderm?",
    a: "Periderm.",
    tip: "These three layers replace the epidermis as the plant increases in girth.",
  },
  {
    id: 268,
    category: "Secondary Growth",
    q: "Why is cork (phellem) water-impermeable?",
    a: "Due to suberin deposition in its cell walls.",
    tip: "Suberin is a waxy substance that prevents water loss.",
  },
  {
    id: 269,
    category: "Secondary Growth",
    q: "What are lenticels?",
    a: "Lens-shaped openings in the bark for gas exchange.",
    tip: "They permit exchange of gases between the atmosphere and internal tissues.",
  },
  {
    id: 270,
    category: "Secondary Growth",
    q: "In which season is the vascular cambium more active?",
    a: "Spring season.",
    tip: "It produces spring wood with wider vessels.",
  },
  {
    id: 271,
    category: "Secondary Growth",
    q: "What is the difference between Heartwood and Sapwood?",
    a: "Heartwood is dark, central, and non-conducting; Sapwood is light, peripheral, and conducting.",
    tip: "Heartwood provides mechanical support, not water transport.",
  },
  {
    id: 272,
    category: "Secondary Growth",
    q: "Why is heartwood resistant to microorganisms?",
    a: "Due to deposition of organic compounds like tannins, resins, and oils.",
    tip: "These substances make the wood durable and pest-resistant.",
  },
  {
    id: 273,
    category: "Secondary Growth",
    q: "What are annual rings?",
    a: "Combined band of spring wood and autumn wood produced in a year.",
    tip: "They are used to estimate the age of a tree (Dendrochronology).",
  },
  {
    id: 274,
    category: "Secondary Growth",
    q: "Is the vascular cambium in a dicot root primary or secondary?",
    a: "Completely secondary in origin.",
    tip: "It originates from tissue below phloem and above protoxylem.",
  },
  {
    id: 275,
    category: "Secondary Growth",
    q: "What is 'Bark' in botanical terms?",
    a: "All tissues exterior to the vascular cambium, including secondary phloem.",
    tip: "Bark includes both periderm and secondary phloem.",
  },
  {
    id: 276,
    category: "Secondary Growth",
    q: "What does phellogen produce towards the inside?",
    a: "Secondary cortex (Phelloderm).",
    tip: "Phelloderm is typically parenchymatous.",
  },
  {
    id: 277,
    category: "Secondary Growth",
    q: "What are 'Tyloses'?",
    a: "Balloon-like outgrowths of xylem parenchyma into vessel lumens.",
    tip: "They block water transport in heartwood.",
  },
  {
    id: 278,
    category: "Secondary Growth",
    q: "Which wood is characterized by narrow vessels and fewer xylary elements?",
    a: "Autumn wood (Late wood).",
    tip: "Formed when cambium is less active in winter.",
  },
  {
    id: 279,
    category: "Secondary Growth",
    q: "Why are annual rings not distinct in tropical trees near coasts?",
    a: "Climatic conditions are uniform throughout the year.",
    tip: "Distinct rings require seasonal variation in cambial activity.",
  },
  {
    id: 280,
    category: "Secondary Growth",
    q: "What are ray initials?",
    a: "Cells in vascular cambium that produce parenchymatous vascular rays.",
    tip: "These rays help in radial conduction.",
  },
  {
    id: 281,
    category: "Secondary Growth",
    q: "What happens to the primary xylem during secondary growth?",
    a: "It remains more or less intact in or around the center.",
    tip: "Primary phloem, however, often gets crushed.",
  },
  {
    id: 282,
    category: "Secondary Growth",
    q: "Define 'Early Bark'.",
    a: "Bark formed early in the season, also known as soft bark.",
    tip: "Bark formed late is hard bark.",
  },
  {
    id: 283,
    category: "Secondary Growth",
    q: "What is the fate of the epidermis during secondary growth?",
    a: "It breaks due to pressure and is replaced by periderm.",
    tip: "Phellogen takes over the protective role.",
  },
  {
    id: 284,
    category: "Secondary Growth",
    q: "Do roots have lenticels?",
    a: "Yes, woody roots can develop lenticels for aeration.",
    tip: "They function the same as those in stems.",
  },
  {
    id: 285,
    category: "Secondary Growth",
    q: "What is the origin of interfascicular cambium?",
    a: "Cells of medullary rays becoming meristematic.",
    tip: "This connects intrafascicular cambium to form a ring.",
  },
  {
    id: 286,
    category: "Secondary Growth",
    q: "Where does the cambium ring in dicot roots originate?",
    a: "From pericycle and tissue just below phloem.",
    tip: "It starts as a wavy ring that later becomes circular.",
  },
  {
    id: 287,
    category: "Secondary Growth",
    q: "Which tissue is the first to be crushed during secondary growth?",
    a: "Primary phloem.",
    tip: "Continuous addition of secondary xylem exerts outward pressure.",
  },
  {
    id: 288,
    category: "Secondary Growth",
    q: "What is the function of phelloderm?",
    a: "Photosynthesis (if it contains chlorophyll) and storage.",
    tip: "It is the innermost part of the periderm.",
  },
  {
    id: 289,
    category: "Secondary Growth",
    q: "Is softwood the same as gymnosperm wood?",
    a: "Yes, it generally lacks vessels.",
    tip: "Angiosperm wood is referred to as hardwood.",
  },
  {
    id: 290,
    category: "Secondary Growth",
    q: "What are complementary cells?",
    a: "Thin-walled parenchymatous cells produced by phellogen in lenticels.",
    tip: "They eventually rupture the epidermis.",
  },
  {
    id: 291,
    category: "Secondary Growth",
    q: "Does heartwood have a large central cavity?",
    a: "No, vessels are often plugged with tyloses.",
    tip: "This is why it's excellent for construction and furniture.",
  },
  {
    id: 292,
    category: "Secondary Growth",
    q: "What is the botanical term for cork?",
    a: "Phellem.",
    tip: "Cells of phellem are dead and suberized.",
  },
  {
    id: 293,
    category: "Dicot/Monocot",
    q: "What is the role of the pericycle in monocot roots?",
    a: "It does not initiate secondary growth.",
    tip: "Secondary growth is absent in monocot roots.",
  },
  {
    id: 294,
    category: "Secondary Growth",
    q: "What is 'Ring Bark'?",
    a: "Bark that forms a continuous sheet around the stem.",
    tip: "Scale bark forms in discontinuous strips (e.g., Guava).",
  },
  {
    id: 295,
    category: "Meristematic",
    q: "Which cambium is responsible for increase in girth?",
    a: "Vascular cambium and Cork cambium.",
    tip: "These are lateral meristems.",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  Bacterial: "bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300",
  Viral:
    "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
  Protozoan:
    "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  Helminthic:
    "bg-lime-100 text-lime-700 dark:bg-lime-900/40 dark:text-lime-300",
  Fungal:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
  Control: "bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300",
  Immunity: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300",
  AIDS: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  Cancer:
    "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  Drugs: "bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300",
  Lifestyle:
    "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300",
  Abuse: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  Sports: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
  Meristematic:
    "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  "Permanent Tissues":
    "bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300",
  Xylem: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  Phloem:
    "bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300",
  "Tissue Systems":
    "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  "Dicot/Monocot":
    "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
  "Secondary Growth":
    "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
};

const LS = {
  APPROVED: "neet_approved_users",
  REQUESTS: "neet_access_requests",
  MASTERED: "neet_mastered_ids",
  MASTERED_ANATOMY: "neet_mastered_anatomy",
  THEME: "neet_theme",
  SESSION_TOKEN: "neet_session_token",
  LOGGED_IN_USER: "neet_logged_in_user",
};

function getLS<T>(key: string, defaultVal: T): T {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : defaultVal;
  } catch {
    return defaultVal;
  }
}

function setLS(key: string, val: unknown) {
  localStorage.setItem(key, JSON.stringify(val));
}

export default function App() {
  const [view, setView] = useState<View>("login");
  const [theme, setTheme] = useState<"dark" | "light">(() =>
    getLS(LS.THEME, "dark"),
  );

  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginError, setLoginError] = useState(false);
  const [kickedOut, setKickedOut] = useState(false);

  // Request state
  const [requestEmail, setRequestEmail] = useState("");
  const [requestSuccess, setRequestSuccess] = useState(false);

  // Admin state
  const [adminKey, setAdminKey] = useState("");
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminKeyError, setAdminKeyError] = useState(false);
  const [approvedUsers, setApprovedUsers] = useState<string[]>(() =>
    getLS(LS.APPROVED, ["admin@neet.com", "shyllaboy@boy.com"]),
  );
  const [accessRequests, setAccessRequests] = useState<string[]>(() =>
    getLS(LS.REQUESTS, []),
  );

  // Flashcard state
  const [masteredIds, setMasteredIds] = useState<number[]>(() =>
    getLS(LS.MASTERED, []),
  );
  const [masteredIdsAnatomy, setMasteredIdsAnatomy] = useState<number[]>(() =>
    getLS(LS.MASTERED_ANATOMY, []),
  );
  const [currentChapter, setCurrentChapter] = useState<"health" | "anatomy">(
    "health",
  );
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [unmasteredOnly, setUnmasteredOnly] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const { actor } = useActor();
  const sessionPollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      setLS(LS.THEME, next);
      return next;
    });
  }, []);

  // Chapter-based active data
  const activeData =
    currentChapter === "health" ? flashcardData : plantAnatomyData;
  const activeMasteredIds =
    currentChapter === "health" ? masteredIds : masteredIdsAnatomy;
  const setActiveMasteredIds =
    currentChapter === "health" ? setMasteredIds : setMasteredIdsAnatomy;

  // Filtered cards
  const filteredCards = activeData.filter((card) => {
    const q = searchQuery.toLowerCase();
    const matchSearch =
      !q ||
      card.q.toLowerCase().includes(q) ||
      card.a.toLowerCase().includes(q) ||
      card.category.toLowerCase().includes(q);
    const matchMastery =
      !unmasteredOnly || !activeMasteredIds.includes(card.id);
    return matchSearch && matchMastery;
  });

  const currentCard = filteredCards[cardIndex];
  const totalCards = filteredCards.length;
  const masteredCount = activeMasteredIds.length;
  const masteredPct =
    activeData.length > 0
      ? Math.round((masteredCount / activeData.length) * 100)
      : 0;
  const isMastered = currentCard
    ? activeMasteredIds.includes(currentCard.id)
    : false;

  // Reset card index when filter changes
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional reset
  useEffect(() => {
    setCardIndex(0);
    setIsFlipped(false);
  }, [searchQuery, unmasteredOnly]);

  // Reset flip when card changes
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional reset
  useEffect(() => {
    setIsFlipped(false);
  }, [cardIndex]);

  // Sync mastered to LS
  useEffect(() => {
    setLS(LS.MASTERED, masteredIds);
  }, [masteredIds]);

  // Sync anatomy mastered to LS
  useEffect(() => {
    setLS(LS.MASTERED_ANATOMY, masteredIdsAnatomy);
  }, [masteredIdsAnatomy]);

  // Sync approved users to LS
  useEffect(() => {
    setLS(LS.APPROVED, approvedUsers);
  }, [approvedUsers]);

  // Sync requests to LS
  useEffect(() => {
    setLS(LS.REQUESTS, accessRequests);
  }, [accessRequests]);

  // On mount: load backend data + validate existing session
  useEffect(() => {
    if (!actor) return;
    // Load approved users and access requests from backend
    Promise.all([actor.getApprovedUsers(), actor.getAccessRequests()])
      .then(([users, requests]) => {
        if (users.length > 0) setApprovedUsers(users);
        if (requests.length > 0) setAccessRequests(requests);
      })
      .catch(() => {});
    // Validate existing session
    const token = localStorage.getItem(LS.SESSION_TOKEN);
    const user = localStorage.getItem(LS.LOGGED_IN_USER);
    if (token && user) {
      actor
        .validateSession(user, token)
        .then((valid) => {
          if (valid) {
            setView("flashcards");
          } else {
            localStorage.removeItem(LS.SESSION_TOKEN);
            localStorage.removeItem(LS.LOGGED_IN_USER);
            setKickedOut(true);
            setView("login");
          }
        })
        .catch(() => {});
    }
  }, [actor]);

  // Poll session validity every 30s while on flashcard view
  useEffect(() => {
    if (view !== "flashcards") {
      if (sessionPollRef.current) {
        clearInterval(sessionPollRef.current);
        sessionPollRef.current = null;
      }
      return;
    }
    const poll = async () => {
      if (!actor) return;
      const token = localStorage.getItem(LS.SESSION_TOKEN);
      const user = localStorage.getItem(LS.LOGGED_IN_USER);
      if (!token || !user) return;
      try {
        const valid = await actor.validateSession(user, token);
        if (!valid) {
          localStorage.removeItem(LS.SESSION_TOKEN);
          localStorage.removeItem(LS.LOGGED_IN_USER);
          setKickedOut(true);
          setView("login");
          setLoginEmail("");
          setLoginError(false);
        }
      } catch {}
    };
    sessionPollRef.current = setInterval(poll, 30000);
    return () => {
      if (sessionPollRef.current) {
        clearInterval(sessionPollRef.current);
        sessionPollRef.current = null;
      }
    };
  }, [view, actor]);

  // Poll admin data every 10s in real-time when admin portal is open
  const adminPollRef = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (view !== "admin" || !adminUnlocked || !actor) {
      if (adminPollRef.current) {
        clearInterval(adminPollRef.current);
        adminPollRef.current = null;
      }
      return;
    }
    const poll = async () => {
      try {
        const [users, requests] = await Promise.all([
          actor.getApprovedUsers(),
          actor.getAccessRequests(),
        ]);
        if (users.length > 0) setApprovedUsers(users);
        setAccessRequests(requests);
      } catch {}
    };
    poll(); // immediate first fetch
    adminPollRef.current = setInterval(poll, 10000);
    return () => {
      if (adminPollRef.current) {
        clearInterval(adminPollRef.current);
        adminPollRef.current = null;
      }
    };
  }, [view, adminUnlocked, actor]);

  const handleLogin = async () => {
    const email = loginEmail.trim().toLowerCase();
    if (approvedUsers.map((e) => e.toLowerCase()).includes(email)) {
      setLoginError(false);
      const token = crypto.randomUUID();
      localStorage.setItem(LS.SESSION_TOKEN, token);
      localStorage.setItem(LS.LOGGED_IN_USER, email);
      if (actor) {
        try {
          await actor.registerSession(email, token);
        } catch {
          // Non-fatal: proceed anyway
        }
      }
      setKickedOut(false);
      setView("flashcards");
    } else {
      setLoginError(true);
    }
  };

  const handleRequestSubmit = async () => {
    const email = requestEmail.trim();
    if (!email) return;
    if (!accessRequests.includes(email)) {
      setAccessRequests((prev) => [...prev, email]);
      if (actor) {
        try {
          await actor.addAccessRequest(email);
        } catch {}
      }
    }
    setRequestSuccess(true);
  };

  const handleAdminUnlock = () => {
    if (adminKey === "ADMIN123") {
      setAdminUnlocked(true);
      setAdminKeyError(false);
    } else {
      setAdminKeyError(true);
    }
  };

  const approveRequest = async (email: string) => {
    if (!approvedUsers.includes(email)) {
      setApprovedUsers((prev) => [...prev, email]);
      if (actor) {
        try {
          await actor.addApprovedUser(email);
        } catch {}
      }
    }
    setAccessRequests((prev) => prev.filter((e) => e !== email));
    if (actor) {
      try {
        await actor.removeAccessRequest(email);
      } catch {}
    }
  };

  const rejectRequest = async (email: string) => {
    setAccessRequests((prev) => prev.filter((e) => e !== email));
    if (actor) {
      try {
        await actor.removeAccessRequest(email);
      } catch {}
    }
  };

  const removeUser = async (email: string) => {
    setApprovedUsers((prev) => prev.filter((e) => e !== email));
    if (actor) {
      try {
        await actor.removeApprovedUser(email);
      } catch {}
    }
  };

  const toggleMastered = () => {
    if (!currentCard) return;
    setActiveMasteredIds((prev) =>
      prev.includes(currentCard.id)
        ? prev.filter((id) => id !== currentCard.id)
        : [...prev, currentCard.id],
    );
  };

  const resetMastery = () => {
    setActiveMasteredIds([]);
    setConfirmReset(false);
  };

  const uniqueCategories = [...new Set(activeData.map((c) => c.category))];

  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? "bg-slate-950 text-slate-100" : "bg-[#F0F2F5] text-slate-900"
      }`}
    >
      {/* LOGIN VIEW */}
      {view === "login" && (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div
            className={`w-full max-w-md rounded-3xl shadow-2xl p-8 space-y-6 ${
              isDark ? "bg-slate-900" : "bg-white"
            }`}
          >
            {/* Brand */}
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600/10 border border-indigo-600/20">
                <Zap className="w-8 h-8 text-indigo-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight">
                  Caffeine AI
                </h1>
                <p
                  className={`text-sm mt-1 ${isDark ? "text-slate-400" : "text-slate-500"}`}
                >
                  Human Health &amp; Disease Mastery
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="space-y-3">
              <Input
                data-ocid="login.input"
                type="email"
                placeholder="Enter your email address"
                value={loginEmail}
                onChange={(e) => {
                  setLoginEmail(e.target.value);
                  setLoginError(false);
                  setKickedOut(false);
                }}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className={`rounded-xl h-12 ${
                  isDark ? "bg-slate-800 border-slate-700 text-slate-100" : ""
                }`}
              />
              {kickedOut && (
                <div
                  data-ocid="login.kicked_out_state"
                  className="flex items-start gap-2 p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-300 dark:border-amber-700"
                >
                  <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <span className="text-amber-700 dark:text-amber-300 text-sm">
                    You were signed out because your account was opened on
                    another device.
                  </span>
                </div>
              )}
              {loginError && (
                <div
                  data-ocid="login.error_state"
                  className="flex items-start gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
                >
                  <span className="text-red-600 dark:text-red-400 text-sm">
                    Access denied. Your email is not on the approved list.
                  </span>
                </div>
              )}
              <Button
                data-ocid="login.submit_button"
                className="w-full h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
                onClick={handleLogin}
              >
                Login
              </Button>
            </div>

            {/* Secondary actions */}
            <div className="flex gap-3">
              <Button
                data-ocid="login.request_button"
                variant="outline"
                className={`flex-1 rounded-xl h-11 text-sm ${
                  isDark
                    ? "border-slate-700 bg-slate-800 hover:bg-slate-700"
                    : ""
                }`}
                onClick={() => {
                  setRequestEmail("");
                  setRequestSuccess(false);
                  setView("request");
                }}
              >
                Request New Access
              </Button>
              <Button
                data-ocid="login.admin_button"
                variant="outline"
                className={`flex-1 rounded-xl h-11 text-sm ${
                  isDark
                    ? "border-slate-700 bg-slate-800 hover:bg-slate-700"
                    : ""
                }`}
                onClick={() => {
                  setAdminKey("");
                  setAdminUnlocked(false);
                  setAdminKeyError(false);
                  setView("admin");
                }}
              >
                <Shield className="w-4 h-4 mr-1" /> Admin Portal
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* REQUEST ACCESS VIEW */}
      {view === "request" && (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div
            className={`w-full max-w-md rounded-3xl shadow-2xl p-8 space-y-6 ${
              isDark ? "bg-slate-900" : "bg-white"
            }`}
          >
            <button
              type="button"
              data-ocid="request.back_button"
              onClick={() => setView("login")}
              className={`flex items-center gap-1 text-sm font-medium hover:text-indigo-500 transition-colors ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              <ArrowLeft className="w-4 h-4" /> Back to Login
            </button>
            <div>
              <h2 className="text-xl font-bold">Request Access</h2>
              <p
                className={`text-sm mt-1 ${isDark ? "text-slate-400" : "text-slate-500"}`}
              >
                Submit your email to request access to the study app.
              </p>
            </div>
            {!requestSuccess ? (
              <div className="space-y-3">
                <Input
                  data-ocid="request.input"
                  type="email"
                  placeholder="Your email address"
                  value={requestEmail}
                  onChange={(e) => setRequestEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleRequestSubmit()}
                  className={`rounded-xl h-12 ${
                    isDark ? "bg-slate-800 border-slate-700 text-slate-100" : ""
                  }`}
                />
                <Button
                  data-ocid="request.submit_button"
                  className="w-full h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
                  onClick={handleRequestSubmit}
                >
                  Submit Request
                </Button>
              </div>
            ) : (
              <div
                data-ocid="request.success_state"
                className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800"
              >
                <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-emerald-700 dark:text-emerald-300">
                    Request Submitted!
                  </p>
                  <p className="text-sm text-emerald-600 dark:text-emerald-400 mt-0.5">
                    An admin will review and approve your access.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ADMIN VIEW */}
      {view === "admin" && (
        <div className="min-h-screen flex items-center justify-center p-4">
          <div
            className={`w-full max-w-lg rounded-3xl shadow-2xl p-8 space-y-6 ${
              isDark ? "bg-slate-900" : "bg-white"
            }`}
          >
            <button
              type="button"
              data-ocid="admin.back_button"
              onClick={() => setView("login")}
              className={`flex items-center gap-1 text-sm font-medium hover:text-indigo-500 transition-colors ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              <ArrowLeft className="w-4 h-4" /> Back to Login
            </button>
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600/10">
                <Shield className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Admin Portal</h2>
                <p
                  className={`text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}
                >
                  Protected area
                </p>
              </div>
            </div>

            {!adminUnlocked ? (
              <div className="space-y-3">
                <p
                  className={`text-sm ${isDark ? "text-slate-400" : "text-slate-500"}`}
                >
                  Enter the admin secret key to continue.
                </p>
                <div className="relative">
                  <Lock
                    className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${
                      isDark ? "text-slate-500" : "text-slate-400"
                    }`}
                  />
                  <Input
                    data-ocid="admin.secret_input"
                    type="password"
                    placeholder="Secret key"
                    value={adminKey}
                    onChange={(e) => {
                      setAdminKey(e.target.value);
                      setAdminKeyError(false);
                    }}
                    onKeyDown={(e) => e.key === "Enter" && handleAdminUnlock()}
                    className={`pl-10 rounded-xl h-12 ${
                      isDark
                        ? "bg-slate-800 border-slate-700 text-slate-100"
                        : ""
                    }`}
                  />
                </div>
                {adminKeyError && (
                  <div
                    data-ocid="admin.secret_error_state"
                    className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
                  >
                    <span className="text-red-600 dark:text-red-400 text-sm">
                      Incorrect secret key.
                    </span>
                  </div>
                )}
                <Button
                  data-ocid="admin.secret_submit_button"
                  className="w-full h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
                  onClick={handleAdminUnlock}
                >
                  Unlock
                </Button>
              </div>
            ) : (
              <div>
                <div
                  className={`flex items-center gap-2 mb-3 text-xs ${isDark ? "text-emerald-400" : "text-emerald-600"}`}
                >
                  <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Live updates every 10 seconds
                </div>
                <Tabs defaultValue="pending">
                  <TabsList
                    className={`w-full rounded-xl ${isDark ? "bg-slate-800" : ""}`}
                  >
                    <TabsTrigger
                      data-ocid="admin.pending_tab"
                      value="pending"
                      className="flex-1 rounded-lg"
                    >
                      Pending Requests
                      {accessRequests.length > 0 && (
                        <Badge className="ml-2 bg-indigo-600 text-white text-xs">
                          {accessRequests.length}
                        </Badge>
                      )}
                    </TabsTrigger>
                    <TabsTrigger
                      data-ocid="admin.approved_tab"
                      value="approved"
                      className="flex-1 rounded-lg"
                    >
                      Approved Users
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="pending" className="mt-4 space-y-2">
                    {accessRequests.length === 0 ? (
                      <div
                        className={`text-center py-8 text-sm ${isDark ? "text-slate-500" : "text-slate-400"}`}
                      >
                        No pending requests.
                      </div>
                    ) : (
                      accessRequests.map((email, i) => (
                        <div
                          key={email}
                          data-ocid={`admin.request.item.${i + 1}`}
                          className={`flex items-center justify-between gap-2 p-3 rounded-xl ${
                            isDark ? "bg-slate-800" : "bg-slate-50"
                          }`}
                        >
                          <span className="text-sm truncate flex-1">
                            {email}
                          </span>
                          <div className="flex gap-2 shrink-0">
                            <Button
                              data-ocid={`admin.approve_button.${i + 1}`}
                              size="sm"
                              className="h-8 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs"
                              onClick={() => approveRequest(email)}
                            >
                              <UserCheck className="w-3.5 h-3.5 mr-1" /> Approve
                            </Button>
                            <Button
                              data-ocid={`admin.reject_button.${i + 1}`}
                              size="sm"
                              variant="outline"
                              className={`h-8 px-3 rounded-lg text-xs border-red-300 text-red-600 hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/20 ${
                                isDark ? "bg-slate-800" : ""
                              }`}
                              onClick={() => rejectRequest(email)}
                            >
                              <UserX className="w-3.5 h-3.5 mr-1" /> Reject
                            </Button>
                          </div>
                        </div>
                      ))
                    )}
                  </TabsContent>

                  <TabsContent value="approved" className="mt-4 space-y-2">
                    {approvedUsers.map((email, i) => (
                      <div
                        key={email}
                        data-ocid={`admin.user.item.${i + 1}`}
                        className={`flex items-center justify-between gap-2 p-3 rounded-xl ${
                          isDark ? "bg-slate-800" : "bg-slate-50"
                        }`}
                      >
                        <span className="text-sm truncate flex-1">{email}</span>
                        <Button
                          data-ocid={`admin.remove_button.${i + 1}`}
                          size="sm"
                          variant="outline"
                          className={`h-8 px-3 rounded-lg text-xs border-red-300 text-red-600 hover:bg-red-50 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/20 shrink-0 ${
                            isDark ? "bg-slate-800" : ""
                          }`}
                          onClick={() => removeUser(email)}
                        >
                          <Trash2 className="w-3.5 h-3.5 mr-1" /> Remove
                        </Button>
                      </div>
                    ))}
                  </TabsContent>
                </Tabs>
              </div>
            )}
          </div>
        </div>
      )}

      {/* FLASHCARD VIEW */}
      {view === "flashcards" && (
        <div className="min-h-screen flex flex-col">
          {/* HEADER */}
          <header
            className={`sticky top-0 z-10 border-b ${
              isDark
                ? "bg-slate-900/80 backdrop-blur border-slate-800"
                : "bg-white/80 backdrop-blur border-slate-200"
            }`}
          >
            <div className="max-w-4xl mx-auto px-4 py-3">
              {/* Top row */}
              <div className="flex items-center gap-3">
                {/* Title */}
                <div className="flex items-center gap-2 shrink-0">
                  <Zap className="w-5 h-5 text-indigo-600" />
                  <span className="font-bold text-base hidden sm:block">
                    NEET Flashcards
                  </span>
                  <Badge
                    className={`text-xs px-2 ${isDark ? "bg-indigo-900/60 text-indigo-300" : "bg-indigo-100 text-indigo-700"}`}
                  >
                    {uniqueCategories.length} topics
                  </Badge>
                </div>

                {/* Progress section */}
                <div className="flex-1 flex items-center gap-2 min-w-0">
                  <div className="flex-1 relative">
                    <div
                      data-ocid="header.progress_bar"
                      className={`h-2 rounded-full overflow-hidden ${
                        isDark ? "bg-slate-700" : "bg-slate-200"
                      }`}
                    >
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                        style={{ width: `${masteredPct}%` }}
                      />
                    </div>
                  </div>
                  <span
                    className={`text-xs font-mono shrink-0 ${isDark ? "text-slate-400" : "text-slate-500"}`}
                  >
                    {totalCards > 0
                      ? `${cardIndex + 1} / ${totalCards}`
                      : "0 / 0"}
                  </span>
                  <span
                    className={`text-xs shrink-0 ${isDark ? "text-emerald-400" : "text-emerald-600"}`}
                  >
                    {masteredPct}%
                  </span>
                </div>

                {/* Right controls */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    data-ocid="header.theme_toggle"
                    onClick={toggleTheme}
                    className={`p-2 rounded-xl transition-colors ${
                      isDark
                        ? "hover:bg-slate-800 text-slate-400"
                        : "hover:bg-slate-100 text-slate-600"
                    }`}
                    title="Toggle theme"
                  >
                    {isDark ? (
                      <Sun className="w-4 h-4" />
                    ) : (
                      <Moon className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    data-ocid="header.logout_button"
                    onClick={() => {
                      localStorage.removeItem(LS.SESSION_TOKEN);
                      localStorage.removeItem(LS.LOGGED_IN_USER);
                      setKickedOut(false);
                      setView("login");
                      setLoginEmail("");
                      setLoginError(false);
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium transition-colors ${
                      isDark
                        ? "hover:bg-slate-800 text-slate-400"
                        : "hover:bg-slate-100 text-slate-600"
                    }`}
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </button>
                </div>
              </div>
            </div>
          </header>

          {/* CONTROLS ROW */}
          <div
            className={`border-b ${isDark ? "border-slate-800" : "border-slate-200"}`}
          >
            <div className="max-w-4xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
              {/* Search */}
              <div className="relative flex-1 min-w-[180px]">
                <Search
                  className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${
                    isDark ? "text-slate-500" : "text-slate-400"
                  }`}
                />
                <Input
                  data-ocid="controls.search_input"
                  placeholder="Search cards..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`pl-9 h-9 rounded-xl text-sm ${
                    isDark ? "bg-slate-800 border-slate-700 text-slate-100" : ""
                  }`}
                />
              </div>

              {/* Unmastered toggle */}
              <button
                type="button"
                data-ocid="controls.unmastered_toggle"
                onClick={() => setUnmasteredOnly((v) => !v)}
                className={`flex items-center gap-2 text-sm cursor-pointer select-none ${
                  isDark ? "text-slate-400" : "text-slate-600"
                }`}
              >
                <div
                  className={`relative w-9 h-5 rounded-full transition-colors ${
                    unmasteredOnly
                      ? "bg-indigo-600"
                      : isDark
                        ? "bg-slate-700"
                        : "bg-slate-300"
                  }`}
                >
                  <div
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${
                      unmasteredOnly ? "translate-x-4" : "translate-x-0.5"
                    }`}
                  />
                </div>
                Unmastered Only
              </button>

              {/* Reset */}
              {confirmReset ? (
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs ${isDark ? "text-slate-400" : "text-slate-500"}`}
                  >
                    Reset all?
                  </span>
                  <Button
                    data-ocid="controls.reset_button"
                    size="sm"
                    className="h-8 px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs"
                    onClick={resetMastery}
                  >
                    Confirm
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className={`h-8 px-3 rounded-lg text-xs ${isDark ? "border-slate-700 bg-slate-800" : ""}`}
                    onClick={() => setConfirmReset(false)}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button
                  data-ocid="header.reset_button"
                  size="sm"
                  variant="outline"
                  className={`h-9 px-3 rounded-xl text-sm ${
                    isDark
                      ? "border-slate-700 bg-slate-800 hover:bg-slate-700"
                      : ""
                  }`}
                  onClick={() =>
                    activeMasteredIds.length > 0 ? setConfirmReset(true) : null
                  }
                  title="Reset all mastery"
                >
                  <RotateCcw className="w-4 h-4 mr-1" />
                  Reset
                </Button>
              )}
            </div>
          </div>

          {/* Chapter Selector */}
          <div
            className={`border-b ${isDark ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-[#F0F2F5]"}`}
          >
            <div className="max-w-4xl mx-auto px-4 py-2 flex items-center gap-2">
              <span
                className={`text-xs font-medium mr-1 ${isDark ? "text-slate-500" : "text-slate-400"}`}
              >
                Chapter:
              </span>
              <button
                type="button"
                data-ocid="chapter.health_button"
                onClick={() => {
                  setCurrentChapter("health");
                  setCardIndex(0);
                  setIsFlipped(false);
                  setSearchQuery("");
                  setUnmasteredOnly(false);
                  setConfirmReset(false);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  currentChapter === "health"
                    ? isDark
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "bg-indigo-600 text-white shadow-sm"
                    : isDark
                      ? "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                      : "text-slate-500 hover:text-slate-700 hover:bg-slate-200"
                }`}
              >
                Human Health &amp; Disease
              </button>
              <button
                type="button"
                data-ocid="chapter.anatomy_button"
                onClick={() => {
                  setCurrentChapter("anatomy");
                  setCardIndex(0);
                  setIsFlipped(false);
                  setSearchQuery("");
                  setUnmasteredOnly(false);
                  setConfirmReset(false);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  currentChapter === "anatomy"
                    ? isDark
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-emerald-600 text-white shadow-sm"
                    : isDark
                      ? "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                      : "text-slate-500 hover:text-slate-700 hover:bg-slate-200"
                }`}
              >
                Plant Anatomy
              </button>
            </div>
          </div>

          {/* MAIN CONTENT */}
          <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6 space-y-6">
            {totalCards === 0 ? (
              <div
                className={`text-center py-16 ${isDark ? "text-slate-500" : "text-slate-400"}`}
              >
                <Search className="w-12 h-12 mx-auto mb-3 opacity-40" />
                <p className="text-lg font-semibold">No cards found</p>
                <p className="text-sm mt-1">
                  Try adjusting your search or filters.
                </p>
              </div>
            ) : (
              <>
                {/* FLASHCARD */}
                <div
                  data-ocid="card.panel"
                  className="w-full max-w-2xl mx-auto"
                  style={{ perspective: "1000px" }}
                >
                  <button
                    type="button"
                    data-ocid="card.flip_button"
                    onClick={() => setIsFlipped((f) => !f)}
                    className="relative w-full cursor-pointer bg-transparent border-0 p-0 text-left"
                    style={{
                      height: "288px",
                      transformStyle: "preserve-3d",
                      transition: "transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                      transform: isFlipped
                        ? "rotateY(180deg)"
                        : "rotateY(0deg)",
                    }}
                  >
                    {/* FRONT FACE */}
                    <div
                      className={`absolute inset-0 rounded-3xl shadow-xl p-6 flex flex-col ${
                        isDark ? "bg-slate-900" : "bg-white"
                      }`}
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                      }}
                    >
                      {/* Category badge */}
                      <div className="flex items-start justify-between mb-4">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                            CATEGORY_COLORS[currentCard.category] ||
                            "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                          }`}
                        >
                          {currentCard.category}
                        </span>
                        <span
                          className={`text-xs ${isDark ? "text-slate-600" : "text-slate-300"}`}
                        >
                          #{currentCard.id}
                        </span>
                      </div>

                      {/* Question */}
                      <div className="flex-1 flex items-center justify-center text-center px-2">
                        <p className="text-xl font-bold leading-snug">
                          {currentCard.q}
                        </p>
                      </div>

                      {/* Flip hint */}
                      <div className="flex items-center justify-center gap-1.5 mt-4">
                        <span
                          className={`text-xs animate-pulse ${
                            isDark ? "text-slate-500" : "text-slate-400"
                          }`}
                        >
                          Click to flip
                        </span>
                      </div>
                    </div>

                    {/* BACK FACE */}
                    <div
                      className={`absolute inset-0 rounded-3xl shadow-xl p-6 flex flex-col ${
                        isDark ? "bg-slate-900" : "bg-white"
                      }`}
                      style={{
                        backfaceVisibility: "hidden",
                        WebkitBackfaceVisibility: "hidden",
                        transform: "rotateY(180deg)",
                      }}
                    >
                      {/* Answer */}
                      <div className="flex-1 flex items-center justify-center text-center px-2">
                        <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 leading-snug">
                          {currentCard.a}
                        </p>
                      </div>

                      {/* Tip */}
                      <div
                        className={`flex items-start gap-2 p-3 rounded-2xl ${
                          isDark
                            ? "bg-indigo-900/30 border border-indigo-800/50"
                            : "bg-indigo-50 border border-indigo-100"
                        }`}
                      >
                        <Info className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                        <p
                          className={`text-xs italic leading-relaxed ${
                            isDark ? "text-indigo-300" : "text-indigo-700"
                          }`}
                        >
                          {currentCard.tip}
                        </p>
                      </div>
                    </div>
                  </button>
                </div>

                {/* NAVIGATION ROW */}
                <div className="flex items-center justify-between gap-4 w-full max-w-2xl mx-auto">
                  <Button
                    data-ocid="nav.prev_button"
                    variant="outline"
                    disabled={cardIndex === 0}
                    onClick={() => setCardIndex((i) => Math.max(0, i - 1))}
                    className={`group flex items-center gap-2 h-11 px-5 rounded-2xl font-medium transition-all ${
                      isDark
                        ? "border-slate-700 bg-slate-900 hover:bg-slate-800 disabled:opacity-30"
                        : "hover:bg-slate-50 disabled:opacity-30"
                    }`}
                  >
                    <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
                    Previous
                  </Button>

                  <Button
                    data-ocid="nav.mastered_toggle"
                    onClick={toggleMastered}
                    className={`h-11 px-5 rounded-2xl font-semibold transition-all ${
                      isMastered
                        ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                        : isDark
                          ? "bg-slate-700 hover:bg-slate-600 text-slate-300"
                          : "bg-slate-200 hover:bg-slate-300 text-slate-700"
                    }`}
                  >
                    {isMastered ? (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Mastered!
                      </>
                    ) : (
                      "Mark as Mastered"
                    )}
                  </Button>

                  <Button
                    data-ocid="nav.next_button"
                    variant="outline"
                    disabled={cardIndex >= totalCards - 1}
                    onClick={() =>
                      setCardIndex((i) => Math.min(totalCards - 1, i + 1))
                    }
                    className={`group flex items-center gap-2 h-11 px-5 rounded-2xl font-medium transition-all ${
                      isDark
                        ? "border-slate-700 bg-slate-900 hover:bg-slate-800 disabled:opacity-30"
                        : "hover:bg-slate-50 disabled:opacity-30"
                    }`}
                  >
                    Next
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </div>

                {/* Progress pills */}
                <div className="w-full max-w-2xl mx-auto">
                  <div
                    className={`flex items-center justify-between text-xs mb-2 ${
                      isDark ? "text-slate-500" : "text-slate-400"
                    }`}
                  >
                    <span>
                      {masteredCount} of {activeData.length} mastered
                    </span>
                    <span>{masteredPct}% complete</span>
                  </div>
                  <div
                    className={`h-1.5 rounded-full overflow-hidden ${
                      isDark ? "bg-slate-800" : "bg-slate-200"
                    }`}
                  >
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-700"
                      style={{ width: `${masteredPct}%` }}
                    />
                  </div>
                </div>
              </>
            )}
          </main>

          {/* FOOTER */}
          <footer
            className={`border-t py-4 text-center text-xs ${
              isDark
                ? "border-slate-800 text-slate-600"
                : "border-slate-200 text-slate-400"
            }`}
          >
            © {new Date().getFullYear()}. Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-500 hover:underline"
            >
              caffeine.ai
            </a>
          </footer>
        </div>
      )}
    </div>
  );
}
