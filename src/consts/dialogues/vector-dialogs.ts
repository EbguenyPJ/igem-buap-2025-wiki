import tochtliDoubt from "@/assets/images/avatar/tochtli-doubt.png";
import tochtliSmart from "@/assets/images/avatar/tochtli-smart.png";
import tochtliADN from "@/assets/images/avatar/tochtli-adn.png";
import tochtliWithHisLaptop from "@/assets/images/avatar/tochtli-with-his-laptop.png";
import tochtliWithHisBook from "@/assets/images/avatar/tochtli-reading-book.png";
import SPC_CDS from "@/assets/images/other-files/SP-C_CompleteCDS.png";
import tochtliHappy from "@/assets/images/avatar/tochtli-happy.png";
import aminoacidTraduction from "@/assets/images/other-files/aminoacid-traduction.png";
import optimizedSequence from "@/assets/images/other-files/optimized-sequence.png";
import optimizedSequence1 from "@/assets/images/other-files/optimized-1.png";
import optimizedSequence2 from "@/assets/images/other-files/optimized-2.png";
import SP_A from "@/assets/images/other-files/SP-A.png";
import SP_B from "@/assets/images/other-files/SP-B.png";
import SP_C from "@/assets/images/other-files/SP-C.png";



import { DialogVector } from "@/types/dialogVector";

export const vectorDialogues: DialogVector[] = [
  {
    id: 1,
    text1: "Have you ever heard about genetic vectors?",
    avatarSrc: tochtliDoubt,
    avatarAltText: "Tochtli Doubt avatar",
    directionsTail: {
      mobile: "down",
      desktop: "left",
    },
    changeDirection: true,
  },
  {
    id: 2,
    text1: "A genetic vector is like a molecular vehicle that carries genetic information to a cell so that it can carry out a specific instruction.",
    avatarSrc: tochtliSmart,
    avatarAltText: "Tochtli Smart Avatar",
    directionsTail: {
      mobile: "down",
      desktop: "right",
    },
    changeDirection: false,
  },
  {
    id: 3,
    text1: "Specific vectors have been designed for the induction of recombinant protein secretion in P. Pastoris.",
    avatarSrc: tochtliADN,
    avatarAltText: "Tochtli ADN",
    directionsTail: {
      mobile: "down",
      desktop: "right",
    },
    changeDirection: false,
  },
  {
    id: 4,
    text1: "Pulmonary surfactant proteins A, B, and C have been introduced into Pichia Pastoris using a genetic vector that allows their production for potential applications in respiratory diseases.",
    avatarSrc: tochtliWithHisLaptop,
    avatarAltText: "Tochtli Laptop",
    directionsTail: {
      mobile: "down",
      desktop: "right",
    },
    changeDirection: false,
  },
  {
    id: 5,
    title: "General procedure",
    subtitle: "1. Identification of the ORF",
    text1: "Obtain the nucleotide sequence of the gene of interest from the NCBI database. \nIdentify the complete open reading frame (ORF), starting with an ATG and ending with a stop codon (TAA, TAG, TGA), using the ApE platform.",
    avatarSrc: tochtliHappy,
    avatarAltText: "Tochtli",
    avatar2Src: SPC_CDS,
    avatar2AltText: "SP-C Gene Complete CDS",
    directionsTail: { mobile: "down", desktop: "down" },
    renderType: "vector2"
  },
  {
    id: 6,
    subtitle: "2. Translation and Comparison with the CDS",
    text1: "Translate the ORF sequence into amino acids using ApE and compare the resulting protein with the CDS (Coding DNA Sequence) reference sequence using Clustal Omega to verify identity, reading frame and possible differences.",
    avatarSrc: aminoacidTraduction,
    avatarAltText: "Aminoacid Traduction",
    avatar2Src: tochtliHappy,
    avatar2AltText: "Tochtli",
    directionsTail: { mobile: "down", desktop: "down" },
    renderType: "vector2"
  },
  {
    id: 7,
    subtitle: "3. Codon Usage Optimization",
    text1: "Copy the original ORF sequence and enter it into the NovoPro Lab codon optimization tool. \nSelect the host organism: Pichia pastoris. \nDownload the optimized sequence and verify the removal of rare codons for this expression system.", 
    avatarSrc: optimizedSequence,
    avatarAltText: "Optimized Sequence",
    avatar2Src: tochtliWithHisBook,
    avatar2AltText: "Tochtli with a book",
    directionsTail: { mobile: "down", desktop: "down" },
    renderType: "vector2"
  },
  {
    id: 8,
    title: "",
    subtitle: "4. Restriction Sites Insertion",
    text1: "Open the optimized sequence in APE. \nReview and remove unwanted restriction sites that could interfere with cloning. \nManually insert the following restriction sites compatible with the recipient vector into the gene ends:",
    text2: "Confirm that the restriction sites are out of frame and do not generate premature stop codons.",
    avatarSrc: SPC_CDS,
    avatarAltText: "SP-C Gene Complete CDS",
    highlightWords: ["EcoRI", "PstI", "XbaI", "BamHI", "HindIII"],
    directionsTail: { mobile: "down", desktop: "down" },
    renderType: "vector3"
  },
  {
    id: 9,
    title: "",
    subtitle: "5. Optimización del Uso de Codones",
    text1: "Double-check the integrity of the entire reading frame in ApE. \nConfirm that the final sequence: \n1) is optimized for Pichia pastoris, 2) contains the selected restriction sites, 3) does not contain unwanted internal stop codons, and is ready for synthesis or cloning.",
    avatarSrc: tochtliHappy,
    avatarAltText: "Tochtli",
    avatar2Src: optimizedSequence1,
    avatar2AltText: "Optimized Sequence 1",
    avatar3Src: optimizedSequence2,
    avatar3AltText: "Optimized Sequence 1",
    directionsTail: { mobile: "down", desktop: "down" },
    renderType: "vector2"
  },
  {
    id: 10,
    subtitle: "Final Vectors",
    avatarSrc: SP_A,
    avatarAltText: "SP-A",
    directionsTail: { mobile: "down", desktop: "down" },
    renderType: "vector4"
  },
  {
    id: 11,
    subtitle: "Final Vectors",
    avatarSrc: SP_B,
    avatarAltText: "SP-B",
    directionsTail: { mobile: "down", desktop: "down" },
    renderType: "vector4"
  },
  {
    id: 12,
    subtitle: "Final Vectors",
    avatarSrc: SP_C,
    avatarAltText: "SP-C",
    directionsTail: { mobile: "down", desktop: "down" },
    renderType: "vector4"
  }
  
];
