"""
Minimal MCP server in Python.

Three reference tools demonstrating the input/output shapes you'll
encounter writing real tools. Delete them, add your own, ship.

Wire format: JSON-RPC over stdio. The `mcp` package handles serialization;
we just declare tools with the FastMCP-style @mcp.tool() decorator.
"""

import sys
from datetime import datetime, timezone

from mcp.server.fastmcp import FastMCP

# -----------------------------------------------------------------------------
# Server instance.
# The name is surfaced to the client (Claude, Cursor, etc.) so users see
# which MCP server they are talking to.
# -----------------------------------------------------------------------------
mcp = FastMCP("starter-python")


# -----------------------------------------------------------------------------
# Tool 1: echo
# Pattern: pure input, plain text output.
# The simplest possible tool. Useful as a sanity check that the wire is open.
# -----------------------------------------------------------------------------
@mcp.tool()
def echo(message: str) -> str:
    """Echo back the provided message.

    Use this to verify the MCP server is reachable.

    Args:
        message: The message to echo back.
    """
    return message


# -----------------------------------------------------------------------------
# Tool 2: current_time
# Pattern: no input, formatted output.
# Demonstrates that input schemas can be empty.
# -----------------------------------------------------------------------------
@mcp.tool()
def current_time() -> str:
    """Return the current time in ISO 8601 format (UTC)."""
    return datetime.now(timezone.utc).isoformat()


# -----------------------------------------------------------------------------
# Tool 3: word_count
# Pattern: input validation (via type hints), structured analysis,
# multi-line text output. Real tools typically follow this shape.
# -----------------------------------------------------------------------------
@mcp.tool()
def word_count(text: str) -> str:
    """Count characters, words, and lines in a string of text.

    Useful for checking content length.

    Args:
        text: The text to analyze.
    """
    chars = len(text)
    words = 0 if text.strip() == "" else len(text.split())
    lines = 0 if text == "" else len(text.splitlines() or [""])
    # splitlines() returns [] for "", so guard above. For text without a
    # trailing newline, splitlines counts the final line correctly.
    return f"Characters: {chars}\nWords: {words}\nLines: {lines}"


# -----------------------------------------------------------------------------
# Run.
# stdout is reserved for protocol traffic; never print() to stdout in an MCP
# server. Use print() to sys.stderr or the logging module for diagnostics.
# -----------------------------------------------------------------------------
if __name__ == "__main__":
    print("starter-python MCP server running on stdio", file=sys.stderr)
    mcp.run()
