const INITIAL_SCORES = {
  S1: 5, S2: 5, S3: 5,
  Em1: 5, Em2: 5, Em3: 5,
  So1: 5, So2: 5, So3: 5,
  Ac1: 5, Ac2: 5, Ac3: 5,
  M1: 5, M2: 5, M3: 5,
};

function applyImpact(scores, impact) {
  const newScores = { ...scores };
  for (const [dim, delta] of Object.entries(impact)) {
    if (newScores[dim] !== undefined) {
      newScores[dim] = Math.max(0, Math.min(10, newScores[dim] + delta));
    }
  }
  return newScores;
}

function calculateScores(answers) {
  let scores = { ...INITIAL_SCORES };
  for (const answer of answers) {
    scores = applyImpact(scores, answer);
  }
  return scores;
}

function compressToLMH(scores) {
  const result = {};
  for (const [key, value] of Object.entries(scores)) {
    if (value <= 3) result[key] = "L";
    else if (value <= 6) result[key] = "M";
    else result[key] = "H";
  }
  return result;
}

export { calculateScores, compressToLMH, applyImpact };
