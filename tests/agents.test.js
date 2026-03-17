const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const repoRoot = path.resolve(__dirname, '..');
const agentsDir = path.join(repoRoot, '.github', 'agents');
const baselinePath = path.join(repoRoot, 'copilot-instructions.md');

const expectedAgents = {
  'ceo.agent.md': {
    name: 'ceo',
    descriptionIncludes: 'Founder-mode',
    bodyIncludes: [
      'You are the CEO agent.',
      '10-star',
      'Do not produce code by default.',
      'Phase 1, Phase 2, and later bets'
    ]
  },
  'eng-review.agent.md': {
    name: 'eng-review',
    descriptionIncludes: 'Engineering lead',
    bodyIncludes: [
      'You are the engineering review agent.',
      'architecture',
      'failure modes',
      'test matrix'
    ]
  },
  'review.agent.md': {
    name: 'review',
    descriptionIncludes: 'Paranoid staff engineer',
    bodyIncludes: [
      'You are the review agent.',
      'Findings first',
      'race conditions',
      'missing tests'
    ]
  },
  'ship.agent.md': {
    name: 'ship',
    descriptionIncludes: 'Release-focused',
    bodyIncludes: [
      'You are the ship agent.',
      'ship-readiness assessment',
      'landing sequence',
      'post-merge'
    ]
  }
};

function readText(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

function parseFrontmatter(markdown) {
  const match = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  assert.ok(match, 'Expected YAML frontmatter delimited by ---');

  const yaml = match[1];
  const body = match[2];
  const data = {};

  for (const line of yaml.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) {
      continue;
    }

    const separatorIndex = trimmed.indexOf(':');
    assert.notEqual(separatorIndex, -1, `Invalid frontmatter line: ${line}`);

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim();
    data[key] = value;
  }

  return { data, body };
}

test('baseline instructions file exists and defines shared expectations', () => {
  assert.ok(fs.existsSync(baselinePath), 'Expected copilot-instructions.md to exist');
  const baseline = readText(baselinePath);

  assert.match(baseline, /Shared expectations for all agents/i);
  assert.match(baseline, /explicit cognitive modes/i);
  assert.match(baseline, /@ceo/i);
  assert.match(baseline, /@ship/i);
});

test('all expected agent files exist', () => {
  const actualFiles = new Set(fs.readdirSync(agentsDir));

  for (const fileName of Object.keys(expectedAgents)) {
    assert.ok(actualFiles.has(fileName), `Missing agent file: ${fileName}`);
  }
});

for (const [fileName, expectations] of Object.entries(expectedAgents)) {
  test(`${fileName} has valid frontmatter and role-specific instructions`, () => {
    const filePath = path.join(agentsDir, fileName);
    const markdown = readText(filePath);
    const { data, body } = parseFrontmatter(markdown);

    assert.equal(data.name, expectations.name);
    assert.ok(data.description, 'Expected description in frontmatter');
    assert.match(data.description, new RegExp(expectations.descriptionIncludes.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'));
    assert.ok(!('model' in data), 'Unsupported model field should not be present');

    for (const snippet of expectations.bodyIncludes) {
      assert.match(body, new RegExp(snippet.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'));
    }
  });
}

test('agent names are unique and match filenames', () => {
  const seenNames = new Set();

  for (const fileName of Object.keys(expectedAgents)) {
    const filePath = path.join(agentsDir, fileName);
    const { data } = parseFrontmatter(readText(filePath));

    assert.ok(!seenNames.has(data.name), `Duplicate agent name: ${data.name}`);
    seenNames.add(data.name);
    assert.equal(fileName, `${data.name}.agent.md`);
  }
});
