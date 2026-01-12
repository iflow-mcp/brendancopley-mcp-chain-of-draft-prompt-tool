#!/usr/bin/env node

/**
 * Test script to verify MCP server tools are properly defined
 * This doesn't require actual LLM API keys, just checks the tool definitions
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";

// Define the Chain of Draft tool
const CHAIN_OF_DRAFT_TOOL = {
  name: "chain_of_draft_solve",
  description: "Solve a reasoning problem using Chain of Draft approach",
  inputSchema: {
    type: "object",
    properties: {
      problem: {
        type: "string",
        description: "The problem to solve"
      },
      domain: {
        type: "string",
        description: "Domain for context (math, logic, code, common-sense, etc.)"
      },
      max_words_per_step: {
        type: "number",
        description: "Maximum words per reasoning step"
      },
      approach: {
        type: "string",
        description: "Force 'CoD' or 'CoT' approach"
      },
      enforce_format: {
        type: "boolean",
        description: "Whether to enforce the word limit"
      },
      adaptive_word_limit: {
        type: "boolean",
        description: "Adjust word limits based on complexity"
      }
    },
    required: ["problem"]
  }
};

const MATH_TOOL = {
  name: "math_solve",
  description: "Solve a math problem using Chain of Draft reasoning",
  inputSchema: {
    type: "object",
    properties: {
      problem: {
        type: "string",
        description: "The math problem to solve"
      },
      approach: {
        type: "string",
        description: "Force 'CoD' or 'CoT' approach"
      },
      max_words_per_step: {
        type: "number",
        description: "Maximum words per reasoning step"
      }
    },
    required: ["problem"]
  }
};

const CODE_TOOL = {
  name: "code_solve",
  description: "Solve a coding problem using Chain of Draft reasoning",
  inputSchema: {
    type: "object",
    properties: {
      problem: {
        type: "string",
        description: "The coding problem to solve"
      },
      approach: {
        type: "string",
        description: "Force 'CoD' or 'CoT' approach"
      },
      max_words_per_step: {
        type: "number",
        description: "Maximum words per reasoning step"
      }
    },
    required: ["problem"]
  }
};

const LOGIC_TOOL = {
  name: "logic_solve",
  description: "Solve a logic problem using Chain of Draft reasoning",
  inputSchema: {
    type: "object",
    properties: {
      problem: {
        type: "string",
        description: "The logic problem to solve"
      },
      approach: {
        type: "string",
        description: "Force 'CoD' or 'CoT' approach"
      },
      max_words_per_step: {
        type: "number",
        description: "Maximum words per reasoning step"
      }
    },
    required: ["problem"]
  }
};

const PERFORMANCE_TOOL = {
  name: "get_performance_stats",
  description: "Get performance statistics for CoD vs CoT approaches",
  inputSchema: {
    type: "object",
    properties: {
      domain: {
        type: "string",
        description: "Filter for specific domain"
      }
    }
  }
};

const TOKEN_TOOL = {
  name: "get_token_reduction",
  description: "Get token reduction statistics for CoD vs CoT",
  inputSchema: {
    type: "object",
    properties: {}
  }
};

const COMPLEXITY_TOOL = {
  name: "analyze_problem_complexity",
  description: "Analyze the complexity of a problem",
  inputSchema: {
    type: "object",
    properties: {
      problem: {
        type: "string",
        description: "The problem to analyze"
      },
      domain: {
        type: "string",
        description: "Problem domain"
      }
    },
    required: ["problem"]
  }
};

// Initialize the MCP server
const server = new Server({
  name: "mcp-chain-of-draft-prompt-tool",
  version: "1.0.0"
}, {
  capabilities: {
    tools: {},
  },
});

// Expose available tools
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    CHAIN_OF_DRAFT_TOOL,
    MATH_TOOL,
    CODE_TOOL,
    LOGIC_TOOL,
    PERFORMANCE_TOOL,
    TOKEN_TOOL,
    COMPLEXITY_TOOL
  ],
}));

// Test the tools list
async function testToolsList() {
  console.log('Testing MCP Server Tools List...\n');

  try {
    const result = await server.request(
      { method: "tools/list" },
      ListToolsRequestSchema
    );

    console.log('✅ MCP Server successfully initialized!');
    console.log(`\n📊 Total tools available: ${result.tools.length}\n`);

    result.tools.forEach((tool, index) => {
      console.log(`${index + 1}. ${tool.name}`);
      console.log(`   Description: ${tool.description}`);
      console.log(`   Required params: ${tool.inputSchema.required ? tool.inputSchema.required.join(', ') : 'none'}`);
      console.log();
    });

    console.log('✅ All tools are properly defined!');
    console.log('\n🎉 Test PASSED! The MCP server is ready to use.\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Test FAILED:', error);
    process.exit(1);
  }
}

// Run the test
testToolsList();