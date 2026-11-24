# mcp-server-minimal-templates

Formerly claude-mcp-starter. The old repository address redirects here.

Bare-minimum [Model Context Protocol](https://modelcontextprotocol.io) server templates. Two equivalent implementations: one in Node/TypeScript, one in Python. Pick the one that matches your stack, copy the folder, edit the tools, ship.

## What is MCP?

The Model Context Protocol is an open standard for connecting LLMs to external systems through tools, resources, and prompts. Anthropic introduced it in November 2024 and it has since been adopted by OpenAI, Google, Microsoft, and most major editor and agent vendors.

An MCP server exposes capabilities (e.g. "search my files", "create a Linear issue", "run a SQL query") that an MCP-aware client (Claude Desktop, Claude Code, Cursor, VS Code, Goose, etc.) can call when the user asks. The server runs locally or remotely; the protocol handles the wire format.

This repo gives you a working server template you can adapt without reading the entire spec.

## Pick a flavor

| Stack | Folder | When to use |
|---|---|---|
| Node / TypeScript | [`node-server/`](node-server/) | You already write JS/TS. You want the official `@modelcontextprotocol/sdk` and a tight `package.json`. |
| Python | [`python-server/`](python-server/) | You already write Python. You want the official `mcp` package with FastMCP-style decorators. |

Both implementations expose the same three reference tools so you can compare patterns side-by-side:

1. `echo`, minimal sanity check; takes a string, returns it.
2. `current_time`, no-input tool; returns the current ISO 8601 timestamp.
3. `word_count`, string input, structured output (chars, words, lines).

The point of these tools is not to be useful. The point is to demonstrate the three input/output shapes you will encounter when writing real tools: pure input, no input, structured output.

## What you do with this

1. Copy either `node-server/` or `python-server/` into a new folder in your projects directory.
2. Rename the package (`name` in `package.json` or `pyproject.toml`).
3. Delete the three reference tools.
4. Add your real tools. Each one is a few lines.
5. Wire it into Claude Desktop or Claude Code (instructions in each subfolder's README).

## Installing into Claude Desktop

Both servers run over stdio, which is what Claude Desktop expects. Edit your `claude_desktop_config.json` to add an entry pointing at your built server. Each subfolder's README has the exact JSON snippet for that flavor.

## Why this exists

Most MCP server examples on GitHub fall into one of two failure modes:

- They are toy demos that omit error handling, type validation, or graceful shutdown.
- They are production codebases for one specific service (Slack, GitHub, etc.) that bury the protocol logic under hundreds of lines of domain code.

This repo is the middle path: small enough to read in 10 minutes, complete enough to be a real starting point.

## More

Part of a catalog of single-file browser tools and plain-language references, all MIT licensed and dependency-free: [0xelitesystem.github.io](https://0xelitesystem.github.io/). Built by [elitesystem.ai](https://elitesystem.ai).

## License

MIT. See [LICENSE](LICENSE).

Independent project. Not affiliated with, endorsed by, or sponsored by Anthropic. Claude is a trademark of Anthropic PBC.

## Related

- [failure-mode-prompts](https://github.com/0xelitesystem/failure-mode-prompts), production prompts targeting LLM failure modes
- [claude-skills-templates](https://github.com/0xelitesystem/claude-skills-templates), five reference Claude Skill patterns
- [byok-patterns](https://github.com/0xelitesystem/byok-patterns), BYOK reference implementations
- [claude-eval-harness](https://github.com/0xelitesystem/claude-eval-harness), compare Claude models side-by-side
- [prompt-cost-across-models](https://github.com/0xelitesystem/prompt-cost-across-models), estimate token cost across providers
- [readme-slop-checker](https://github.com/0xelitesystem/readme-slop-checker), audit a README for AI cliches
