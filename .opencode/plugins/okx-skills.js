/**
 * OKX V5 Skills plugin for OpenCode.ai
 *
 * Injects OKX V5 API skill context via system prompt transform.
 * Skills are discovered via OpenCode's native skill tool from the symlinked directory.
 *
 * Installation:
 * git clone https://github.com/open-crab-ai/okx-skills ~/.config/opencode/okx-skills
 * ln -s ~/.config/opencode/okx-skills/.opencode/plugins/okx-skills.js ~/.config/opencode/plugins/okx-skills.js
 * ln -s ~/.config/opencode/okx-skills/skills ~/.config/opencode/skills/okx-skills
 */
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '../..');

const extractAndStripFrontmatter = (content) => {
  const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) return { frontmatter: {}, content };

  const frontmatterStr = match[1];
  const body = match[2];
  const frontmatter = {};

  for (const line of frontmatterStr.split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx > 0) {
      const key = line.slice(0, colonIdx).trim();
      const value = line.slice(colonIdx + 1).trim().replace(/^["']|["']$/g, '');
      frontmatter[key] = value;
    }
  }

  return { frontmatter, content: body };
};

export const OkxV5SkillsPlugin = async ({ client, directory }) => {
  const skillsDir = path.join(PROJECT_ROOT, 'skills');
  const agentsFile = path.join(PROJECT_ROOT, 'AGENTS.md');

  const SKILL_NAMES = [
    'okx-account',
    'okx-trade',
    'okx-market',
    'okx-public',
    'okx-asset',
    'okx-trading-bot',
    'okx-copy-trading',
    'okx-rubik',
    'okx-rfq',
    'okx-spread',
    'okx-finance',
    'okx-subaccount',
    'okx-system',
  ];

  const getBootstrapContent = () => {
    const parts = [];

    if (fs.existsSync(agentsFile)) {
      const agentsContent = fs.readFileSync(agentsFile, 'utf8');
      parts.push(agentsContent.trim());
    }

    const triggerLines = [];
    for (const skillName of SKILL_NAMES) {
      const skillPath = path.join(skillsDir, skillName, 'SKILL.md');
      if (!fs.existsSync(skillPath)) continue;

      const raw = fs.readFileSync(skillPath, 'utf8');
      const { frontmatter } = extractAndStripFrontmatter(raw);

      if (frontmatter.description) {
        triggerLines.push(`- **${skillName}**: ${frontmatter.description}`);
      }
    }

    if (triggerLines.length > 0) {
      parts.push(
        `## When to Load Each Skill\n\n${triggerLines.join('\n')}`
      );
    }

    parts.push(
      `## Using Skills in OpenCode

Use OpenCode's native \`skill\` tool to load a skill when triggered:
${SKILL_NAMES.map(s => `- \`skill: ${s}\``).join('\n')}

**Required environment variables** (set before use):
\`\`\`
OKX_API_KEY=
OKX_SECRET_KEY=
OKX_PASSPHRASE=
\`\`\`
Get credentials at: https://www.okx.com/account/my-api`
    );

    return parts.length > 0
      ? `\n${parts.join('\n\n')}\n`
      : null;
  };

  return {
    'experimental.chat.system.transform': async (_input, output) => {
      const bootstrap = getBootstrapContent();
      if (bootstrap) {
        (output.system ||= []).push(bootstrap);
      }
    },
  };
};
