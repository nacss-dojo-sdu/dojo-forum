#!/usr/bin/env node
// Validate the JSON data files that drive the site.
// Runs without dependencies so CI can call it directly: node scripts/validate-data.mjs

import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const dataDir = resolve(here, '../src/data');

const errors = [];

const load = (name) => {
	const path = resolve(dataDir, name);
	if (!existsSync(path)) {
		errors.push(`${name}: missing`);
		return null;
	}
	try {
		return JSON.parse(readFileSync(path, 'utf8'));
	} catch (error) {
		errors.push(`${name}: invalid JSON — ${error.message}`);
		return null;
	}
};

const weights = ['hacking', 'writing', 'building', 'reading', 'contribution', 'consistency'];

/* ---------- shi-leaderboard.json ---------- */
const shi = load('shi-leaderboard.json');
if (shi) {
	const w = shi.weights ?? {};
	for (const key of weights) {
		if (typeof w[key] !== 'number') errors.push(`shi-leaderboard.json: weights.${key} must be a number`);
	}
	const total = weights.reduce((sum, key) => sum + (Number(w[key]) || 0), 0);
	if (Math.abs(total - 1) > 0.001) errors.push(`shi-leaderboard.json: weights must sum to 1 (got ${total})`);

	const records = shi.records;
	if (!Array.isArray(records)) {
		errors.push('shi-leaderboard.json: records must be an array');
	} else {
		const seen = new Set();
		records.forEach((row, index) => {
			const where = `shi-leaderboard.json: records[${index}]`;
			for (const field of ['id', 'name', 'level', 'board']) {
				if (!row[field]) errors.push(`${where}: missing ${field}`);
			}
			if (row.id && seen.has(row.id)) errors.push(`${where}: duplicate id ${row.id}`);
			if (row.id) seen.add(row.id);
			for (const key of weights) {
				const value = row[key];
				if (value !== undefined && (typeof value !== 'number' || value < 0 || value > 100)) {
					errors.push(`${where}: ${key} must be a number between 0 and 100`);
				}
			}
			if (row.verifiedBy && row.name && row.verifiedBy === row.name) {
				errors.push(`${where}: a record cannot be verified by its owner`);
			}
		});
	}
}

/* ---------- showcase.json ---------- */
const showcase = load('showcase.json');
if (showcase && !Array.isArray(showcase.items)) {
	errors.push('showcase.json: items must be an array');
} else if (showcase) {
	showcase.items.forEach((item, index) => {
		const where = `showcase.json: items[${index}]`;
		if (!item.title) errors.push(`${where}: missing title`);
		if (!item.url) errors.push(`${where}: missing url`);
		if (!item.verifiedBy) errors.push(`${where}: missing verifiedBy`);
	});
}

/* ---------- events.json ---------- */
const events = load('events.json');
if (events) {
	if (!Array.isArray(events.upcoming)) errors.push('events.json: upcoming must be an array');
	if (!Array.isArray(events.past)) errors.push('events.json: past must be an array');
	if (events.trailer && events.trailer.video_url && !/^https?:\/\//.test(events.trailer.video_url)) {
		errors.push('events.json: trailer.video_url must be an http(s) URL');
	}
}

/* ---------- hall-of-fame.json ---------- */
const hof = load('hall-of-fame.json');
if (hof) {
	if (!Array.isArray(hof.inductees)) errors.push('hall-of-fame.json: inductees must be an array');
	else hof.inductees.forEach((person, index) => {
		const where = `hall-of-fame.json: inductees[${index}]`;
		if (!person.name) errors.push(`${where}: missing name`);
		if (!person.office) errors.push(`${where}: missing office`);
	});
}

/* ---------- podcast.json ---------- */
const podcast = load('podcast.json');
if (podcast) {
	if (!Array.isArray(podcast.episodes)) errors.push('podcast.json: episodes must be an array');
	else podcast.episodes.forEach((episode, index) => {
		const where = `podcast.json: episodes[${index}]`;
		if (!episode.title) errors.push(`${where}: missing title`);
		if (!episode.audio) errors.push(`${where}: missing audio`);
	});
}

/* ---------- chronicles.json ---------- */
const chronicles = load('chronicles.json');
if (chronicles && !Array.isArray(chronicles.entries)) {
	errors.push('chronicles.json: entries must be an array');
}

/* ---------- netacad-profiles.json ---------- */
const netacad = load('netacad-profiles.json');
if (netacad && typeof netacad.profiles !== 'object') {
	errors.push('netacad-profiles.json: profiles must be an object');
}

/* ---------- tenure.json ---------- */
const tenure = load('tenure.json');
if (tenure) {
	for (const field of ['start', 'end']) {
		if (!tenure[field] || Number.isNaN(Date.parse(tenure[field]))) {
			errors.push(`tenure.json: ${field} must be an ISO date`);
		}
	}
	if (tenure.start && tenure.end && Date.parse(tenure.end) <= Date.parse(tenure.start)) {
		errors.push('tenure.json: end must be after start');
	}
}

if (errors.length) {
	console.error('Data validation failed:');
	for (const error of errors) console.error(`  - ${error}`);
	process.exit(1);
}

console.log('Data validation passed.');
