import { GENRE_TAGS, MOOD_TAGS, INSTRUMENT_TAGS, SCENE_TAGS, QUALITY_TAGS } from './constants';
import type { PromptInput } from '../types';

function pickTags(record: Record<string, string>, keys: string[]): string[] {
  const results: string[] = [];
  for (const key of keys) {
    const tag = record[key];
    if (tag) {
      const parts = tag.split(',').map((s) => s.trim());
      results.push(...parts);
    }
  }
  return results;
}

function deduplicateAndJoin(tags: string[]): string {
  const seen = new Set<string>();
  for (const tag of tags) {
    seen.add(tag);
  }
  return Array.from(seen).join(',');
}

export function buildPrompt(input: PromptInput): string {
  const tags: string[] = [];

  if (input.genre) {
    tags.push(...pickTags(GENRE_TAGS, [input.genre]));
  }

  if (input.mood) {
    tags.push(...pickTags(MOOD_TAGS, [input.mood]));
  }

  if (input.instrument) {
    tags.push(...pickTags(INSTRUMENT_TAGS, [input.instrument]));
  }

  if (input.scene) {
    tags.push(...pickTags(SCENE_TAGS, [input.scene]));
  }

  tags.push(...QUALITY_TAGS.split(',').map((s) => s.trim()));

  const finalTags = deduplicateAndJoin(tags);
  return finalTags;
}

export function parseLyrics(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';

  const lines = trimmed.split('\n');
  const firstLine = lines[0].trim().toUpperCase();

  const hasAnyTag = firstLine.startsWith('[');

  if (hasAnyTag) {
    const cleanLines: string[] = [];
    for (const line of lines) {
      const trimmedLine = line.trim();
      if (!trimmedLine) {
        cleanLines.push('');
      } else if (trimmedLine.startsWith('[')) {
        const tagContent = trimmedLine.match(/^\[([^\]]+)\]/)?.[1] || '';
        const normalizedTag = `[${tagContent}]`;
        cleanLines.push(normalizedTag);
      } else {
        cleanLines.push(trimmedLine);
      }
    }
    return cleanLines.join('\n');
  }

  return `[Verse]\n${trimmed}`;
}

export function estimatePromptLength(prompt: string): number {
  return prompt.length;
}

export const MAX_PROMPT_LENGTH = 2000;
export const MAX_LYRICS_LENGTH = 3500;
