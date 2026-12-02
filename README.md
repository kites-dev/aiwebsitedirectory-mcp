# AIWebsiteDirectory MCP Server

Official Model Context Protocol (MCP) server for [AIWebsiteDirectory.com](https://aiwebsitedirectory.com) — enabling Claude, Cursor, Windsurf, and autonomous AI agents to search, filter, and compare 200+ verified AI tools scored on a [6-Factor Originality Rubric](https://aiwebsitedirectory.com/uniqueness).

## Features & Exposed Tools

| Tool | Description |
| :--- | :--- |
| `search_tools` | Search approved AI tools by keyword, tagline, description, tags, or category. |
| `list_approved_sites` | Filter tools by category, minimum originality score (1.0–10.0), active deals, or sort by votes/originality/recent. |
| `list_categories` | List all AI tool categories and their verified product counts. |
| `get_site_details` | Retrieve full product metadata, originality rubric scores, pricing, and links for a specific tool. |
| `get_top_tools` | Fetch the highest-ranked AI tools across the directory. |

## Hosted Remote Endpoints

AIWebsiteDirectory supports both **Streamable HTTP** and **SSE** directly:

- **Streamable HTTP:** `https://aiwebsitedirectory.com/mcp`
- **SSE:** `https://aiwebsitedirectory.com/mcp/sse`
- **API & MCP Docs:** [https://aiwebsitedirectory.com/api-docs](https://aiwebsitedirectory.com/api-docs)
- **Machine-Readable Index:** [https://aiwebsitedirectory.com/llms.txt](https://aiwebsitedirectory.com/llms.txt)

## Quick Start (Claude Desktop / Cursor)

### Option 1: Remote HTTP MCP Configuration

```json
{
  "mcpServers": {
    "aiwebsitedirectory": {
      "url": "https://aiwebsitedirectory.com/mcp",
      "headers": {
        "x-api-key": "YOUR_AIWD_API_KEY"
      }
    }
  }
}
```

### Option 2: Local stdio Bridge (Zero Dependencies, Node.js 18+)

```bash
git clone https://github.com/kites-dev/aiwebsitedirectory-mcp.git
cd aiwebsitedirectory-mcp
AIWD_API_KEY=your_api_key node index.mjs
```

Or register in your MCP client config:

```json
{
  "mcpServers": {
    "aiwebsitedirectory": {
      "command": "node",
      "args": ["/path/to/aiwebsitedirectory-mcp/index.mjs"],
      "env": {
        "AIWD_API_KEY": "YOUR_AIWD_API_KEY"
      }
    }
  }
}
```

Request an API key at [aiwebsitedirectory.com/api-docs](https://aiwebsitedirectory.com/api-docs) or submit your own AI tool for free badge-verified inclusion at [aiwebsitedirectory.com/submit](https://aiwebsitedirectory.com/submit).

## License

MIT
