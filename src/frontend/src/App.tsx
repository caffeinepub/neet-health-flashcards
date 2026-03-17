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
import { useCallback, useEffect, useState } from "react";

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
};

const LS = {
  APPROVED: "neet_approved_users",
  REQUESTS: "neet_access_requests",
  MASTERED: "neet_mastered_ids",
  THEME: "neet_theme",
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
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [unmasteredOnly, setUnmasteredOnly] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === "dark" ? "light" : "dark";
      setLS(LS.THEME, next);
      return next;
    });
  }, []);

  // Filtered cards
  const filteredCards = flashcardData.filter((card) => {
    const q = searchQuery.toLowerCase();
    const matchSearch =
      !q ||
      card.q.toLowerCase().includes(q) ||
      card.a.toLowerCase().includes(q) ||
      card.category.toLowerCase().includes(q);
    const matchMastery = !unmasteredOnly || !masteredIds.includes(card.id);
    return matchSearch && matchMastery;
  });

  const currentCard = filteredCards[cardIndex];
  const totalCards = filteredCards.length;
  const masteredCount = masteredIds.length;
  const masteredPct =
    flashcardData.length > 0
      ? Math.round((masteredCount / flashcardData.length) * 100)
      : 0;
  const isMastered = currentCard ? masteredIds.includes(currentCard.id) : false;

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

  // Sync approved users to LS
  useEffect(() => {
    setLS(LS.APPROVED, approvedUsers);
  }, [approvedUsers]);

  // Sync requests to LS
  useEffect(() => {
    setLS(LS.REQUESTS, accessRequests);
  }, [accessRequests]);

  const handleLogin = () => {
    const email = loginEmail.trim().toLowerCase();
    if (approvedUsers.map((e) => e.toLowerCase()).includes(email)) {
      setLoginError(false);
      setView("flashcards");
    } else {
      setLoginError(true);
    }
  };

  const handleRequestSubmit = () => {
    const email = requestEmail.trim();
    if (!email) return;
    if (!accessRequests.includes(email)) {
      setAccessRequests((prev) => [...prev, email]);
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

  const approveRequest = (email: string) => {
    if (!approvedUsers.includes(email)) {
      setApprovedUsers((prev) => [...prev, email]);
    }
    setAccessRequests((prev) => prev.filter((e) => e !== email));
  };

  const rejectRequest = (email: string) => {
    setAccessRequests((prev) => prev.filter((e) => e !== email));
  };

  const removeUser = (email: string) => {
    setApprovedUsers((prev) => prev.filter((e) => e !== email));
  };

  const toggleMastered = () => {
    if (!currentCard) return;
    setMasteredIds((prev) =>
      prev.includes(currentCard.id)
        ? prev.filter((id) => id !== currentCard.id)
        : [...prev, currentCard.id],
    );
  };

  const resetMastery = () => {
    setMasteredIds([]);
    setConfirmReset(false);
  };

  const uniqueCategories = [...new Set(flashcardData.map((c) => c.category))];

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
                }}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className={`rounded-xl h-12 ${
                  isDark ? "bg-slate-800 border-slate-700 text-slate-100" : ""
                }`}
              />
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
                        <span className="text-sm truncate flex-1">{email}</span>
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
                    masteredIds.length > 0 ? setConfirmReset(true) : null
                  }
                  title="Reset all mastery"
                >
                  <RotateCcw className="w-4 h-4 mr-1" />
                  Reset
                </Button>
              )}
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
                      {masteredCount} of {flashcardData.length} mastered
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
