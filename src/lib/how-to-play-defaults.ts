export interface DefaultHowToPlayStep {
  id: number;
  step: number;
  title: string;
  description: string;
  mediaUrl: string;
  sortOrder: number;
}

export const DEFAULT_HOW_TO_PLAY_STEPS: readonly DefaultHowToPlayStep[] = [
  {
    id: 1,
    step: 1,
    title: "Sentuh Benteng & Ambil Status FRESH",
    description:
      "Mulai dari markas timmu untuk mengisi energi FRESH agar bisa mengejar dan menangkap lawan.",
    mediaUrl: "",
    sortOrder: 0,
  },
  {
    id: 2,
    step: 2,
    title: "Kejar & Tangkap Lawan ke Tahanan",
    description:
      "Kejar pemain lawan di arena, tekan tombol Tag untuk memasukkannya ke Zona Tahanan.",
    mediaUrl: "",
    sortOrder: 1,
  },
  {
    id: 3,
    step: 3,
    title: "Selamatkan Rekan Satu Tim",
    description:
      "Sentuh rantai kawan yang tertahan untuk membebaskannya lalu lari kembali ke benteng sendiri.",
    mediaUrl: "",
    sortOrder: 2,
  },
  {
    id: 4,
    step: 4,
    title: "Rebut Benteng Lawan (BAREN!)",
    description:
      "Kuasai benteng lawan atau tahan seluruh anggota tim lawan untuk memenangkan ronde!",
    mediaUrl: "",
    sortOrder: 3,
  },
];
