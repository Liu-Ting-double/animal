import personalities from "@/data/personalities.js";

function matchesProfile(userProfile, target) {
  for (const [key, value] of Object.entries(target)) {
    if (userProfile[key] !== value) return false;
  }
  return true;
}

const rules = [
  { type: "SWAN", require: { S1: "H", Ac1: "H", Ac3: "H", M3: "H", Em2: "L" } },
  { type: "HONEY", require: { Ac1: "H", Ac2: "H", Ac3: "H", M1: "H", M2: "H" } },
  { type: "OWL", require: { S1: "H", S2: "H", Em1: "H", Em2: "L", So1: "L", So3: "H" } },
  { type: "FALCON", require: { M3: "H", Ac1: "H", Ac2: "H", M2: "H", Em2: "L" } },
  { type: "FOX", require: { So1: "L", So3: "H", S1: "H", S2: "H", Em2: "L" } },
  { type: "BEE", require: { M3: "H", Ac1: "H", Ac3: "H", S1: "H", So1: "L" } },
  { type: "CROW", require: { Em1: "H", Em2: "H", M1: "L", S2: "H" } },
  { type: "DODO", require: { S2: "H", S3: "H", Em1: "H", So1: "H", So2: "L" } },
  { type: "CAPY", require: { Em1: "L", Em3: "H", M1: "H", M3: "L", Ac1: "L" } },
  { type: "SHIBA", require: { Em2: "H", Em3: "H", So1: "H", M1: "H" } },
  { type: "SLOTH", require: { Em1: "L", Em2: "L", Em3: "H", M1: "H", Ac1: "L" } },
  { type: "KOALA", require: { Ac1: "L", Ac3: "M", M1: "H", M2: "M", M3: "L" } },
  { type: "HEDGE", require: { Em1: "H", Em3: "H", So1: "L", So3: "H", S2: "H" } },
  { type: "PARA", require: { So1: "H", So3: "H", Em2: "H", Ac1: "H", Ac3: "L" } },
  { type: "DOLPH", require: { Em1: "H", Em2: "H", Em3: "H", So1: "H" } },
  { type: "POLAR", require: { So1: "M", Em1: "H", Em2: "L", S1: "H" } },
  { type: "RACCO", require: { Ac1: "H", Ac2: "M", Ac3: "L", M2: "H" } },
  { type: "JELLY", require: { Ac1: "L", Ac2: "M", Ac3: "L", M1: "H", S2: "L" } },
  { type: "CAT", require: { S1: "M", S2: "M", Em1: "H", Em2: "H", M1: "H", Ac1: "H" } },
  { type: "OCTO", require: { Ac1: "H", So1: "H", So2: "H", Ac3: "L" } },
];

function matchPersonality(lmhProfile) {
  for (const rule of rules) {
    if (matchesProfile(lmhProfile, rule.require)) {
      return rule.type;
    }
  }
  return findMostSimilar(lmhProfile);
}

function findMostSimilar(lmhProfile) {
  let bestMatch = "CAT";
  let bestScore = -1;

  for (const [code, data] of Object.entries(personalities)) {
    const score = calculateSimilarity(lmhProfile, data.profile);
    if (score > bestScore) {
      bestScore = score;
      bestMatch = code;
    }
  }

  return bestMatch;
}

function calculateSimilarity(user, target) {
  const keys = Object.keys(user);
  let dotProduct = 0;
  let magUser = 0;
  let magTarget = 0;

  const map = { L: -1, M: 0, H: 1 };

  for (const key of keys) {
    const u = map[user[key]] || 0;
    const t = map[target[key]] || 0;
    dotProduct += u * t;
    magUser += u * u;
    magTarget += t * t;
  }

  if (magUser === 0 || magTarget === 0) return 0;
  return dotProduct / (Math.sqrt(magUser) * Math.sqrt(magTarget));
}

export { matchPersonality, calculateSimilarity };
