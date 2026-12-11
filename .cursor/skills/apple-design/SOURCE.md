# Skill source

- **Repository:** https://github.com/dickwu/apple-design-skill
- **License:** MIT (see `LICENSE`); Apple's guideline text in `references/hig/` is **not** covered by MIT — see `NOTICE.md`
- **Installed:** curated copy of `SKILL.md`, `references/`, `assets/`, and maintenance `scripts/` for Cursor under `.cursor/skills/apple-design/`
- **Reviewed:** Markdown/CSS/HTML references plus local Node maintenance scripts (`pull-hig`, contrast, check-refs). No network calls at skill load time; `pull-hig.mjs` only fetches from `developer.apple.com` when run intentionally. No obfuscated payloads found.
- **Commit/ref at install:** clone of `main` on 2026-12-11 (repo updated the same day; ~7.7k GitHub stars)

## Alternatives considered

| Candidate | Why not chosen |
| --- | --- |
| [Neel-Sh/Apple-HIG](https://github.com/Neel-Sh/Apple-HIG) | Clean Markdown-only synthesis (no Apple verbatim HIG text, safer copyright profile) with CI — but much less maintained/adopted (1 star). Strong alternative if you prefer synthesis-only. |
| [zanwei/human-interface-guidelines-skill](https://github.com/zanwei/human-interface-guidelines-skill) | MIT + Python fetch/search helpers; lighter catalog. Fewer stars and older last update than dickwu. |
| [XOVIET-GAME/apple-design-skill](https://github.com/XOVIET-GAME/apple-design-skill) | Similar packaging; less clear maintenance/adoption vs dickwu. |
| [heyimjames/ios-design-skills](https://github.com/heyimjames/ios-design-skills) | Swift-oriented `.mdc` rule packs; not a general HIG skill for React Native. |
