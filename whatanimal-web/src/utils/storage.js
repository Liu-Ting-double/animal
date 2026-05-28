const STORAGE_KEY = "whatanimal_results";

function getHistory() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveResult(result) {
  const history = getHistory();
  history.unshift({
    ...result,
    timestamp: Date.now(),
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(0, 3)));
}

function getLatestResult() {
  const history = getHistory();
  return history[0] || null;
}

function clearHistory() {
  localStorage.removeItem(STORAGE_KEY);
}

export { getHistory, saveResult, getLatestResult, clearHistory };
