/**
 * Well-known sets inside the library, found by comparing the Arabic of each
 * hadith. The numbers are HadeethEnc's own.
 */
export const COLLECTIONS: Record<
  string,
  { title: [string, string]; ids: number[] }
> = {
  // In the order of Imam an-Nawawi's book, 1 to 42.
  forty: {
    title: ["Forty Hadith of an-Nawawi", "ইমাম নববীর চল্লিশ হাদিস"],
    ids: [
      66511, 4563, 66512, 66513, 66514, 66515, 66516, 4211, 66517, 66518, 66519,
      65255, 66520, 4714, 5437, 4709, 66521, 4302, 66522, 66523, 66524, 65003,
      66526, 4810, 4558, 66527, 66540, 66529, 66530, 66510, 4307, 66531, 66532,
      65001, 4706, 4801, 66533, 66534, 4216, 4704, 66535, 5456,
    ],
  },
  // Sayings the Prophet ﷺ reports from Allah.
  qudsi: {
    title: ["Hadith Qudsi", "হাদিসে কুদসি"],
    ids: [
      4810, 3636, 6337, 5456, 65099, 3342, 3546, 5805, 6461, 8293, 5522, 8314,
      4322, 4817, 3162, 3508, 3362, 8284, 66163, 66284, 6327, 3415, 10404,
      65010, 8313, 8315, 8344,
    ],
  },
};
