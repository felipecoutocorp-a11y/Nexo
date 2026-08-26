// Simple content selectors for the app

import data from '../data/content.json'

export function getDailyChallenge() {
  // deterministic: pick first text for now
  return data.texts[0]
}

export function getTextsByLevel(level) {
  return data.texts.filter((t) => t.level === level)
}

export function getTextById(id) {
  return data.texts.find((t) => t.id === id)
}

export function getAllTexts() {
  return data.texts
}
