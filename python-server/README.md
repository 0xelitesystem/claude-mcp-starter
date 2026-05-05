# python-server

Minimal MCP server in Python using the official `mcp` package and FastMCP-style decorators. Exposes three reference tools over stdio. Replace the tools with your own.

## Install

This repo uses [uv](https://docs.astral.sh/uv/) for dependency management. If you prefer plain `pip`, install the dependencies in `pyproject.toml` manually.

```bash
cd python-server
uv sync
```

## Run

```bash
uv run python server.py
```

Or, if you installed without uv:

```bash
python server.py
```

The server reads JSON-RPC messages from stdin and writes responses to stdout. Errors and logs go to stderr (stdout is reserved for protocol traffic).

## Wire into Claude Desktop

Edit `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) or `%APPDATA%\Claude\claude_desktop_config.json` (Windows):

```json
{
  "mcpServers": {
    "starter-python": {
      "command": "uv",
      "args": ["--directory", "/absolute/path/to/python-server", "run", "python", "server.py"]
    }
  }
}
```

If you are not using uv, swap to:

```json
{
  "mcpServers": {
    "starter-python": {
      "command": "python",
      "args": ["/absolute/path/to/python-server/server.py"]
    }
  }
}
```

Restart Claude Desktop. The three reference tools (`echo`, `current_time`, `word_count`) appear.

## Wire into Claude Code

```bash
claude mcp add starter-python uv --directory /absolute/path/to/python-server run python server.py
```

## Adding your own tool

Open `server.py`. Each tool is a function decorated with `@mcp.tool()`:

```python
@mcp.tool()
def your_tool_name(param_name: str) -> str:
    """What this tool does (shown to the model).

    Args:
        param_name: What this parameter is.
    """
    return do_your_thing(param_name)
```

Three rules:

1. The docstring is what the model reads. Be specific. The first line is the short description; everything after is detailed help.
2. Type hints become the input schema. Use them. `int`, `str`, `bool`, `list[str]`, `dict[str, int]`, Pydantic models all work.
3. Return type matters. Strings become text content; dicts and lists are JSON-serialized; Pydantic models are serialized as JSON.

## Errors

Raise a regular Python exception. The SDK serializes it into a tool error response. The model sees the error and can react.

## Testing without Claude

```bash
npx @modelcontextprotocol/inspector uv run python server.py
```

The Inspector is a TUI/web tool that speaks the MCP protocol. It lists your tools, lets you call them, and shows raw request/response pairs.

## File map

```
python-server/
|-- pyproject.toml        # deps and metadata
|-- README.md             # this file
+-- server.py             # the server (~80 lines)
```
