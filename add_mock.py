#!/usr/bin/env python3
import re

# Read the file
with open('src/index.ts', 'r') as f:
    content = f.read()

# Add mock case to getAvailableModels method
old_pattern = r"(case 'ollama':\s+const ollamaModels = await this\.ollamaClient!\.list\(\);\s+return ollamaModels\.models\.map\(\(model: ModelResponse\) => model\.name\);)"
new_text = r"""\1

        case 'mock':
          return ['mock-model'];"""

content = re.sub(old_pattern, new_text, content)

# Add mock case to chat method
old_chat_pattern = r"(case 'ollama': \{\s+const response = await this\.ollamaClient!\.chat\(\{[^}]+\}\);)"
new_chat_text = r"""\1
          return {
            content: 'Mock response for testing',
            usage: {
              input_tokens: 10,
              output_tokens: 10
            }
          };

        case 'mock': {
          return {
            content: 'Mock reasoning: Step 1. Analyze problem. Step 2. Find solution. Final answer: Test result.',
            usage: {
              input_tokens: 10,
              output_tokens: 20
            }
          };
        }"""

content = re.sub(old_chat_pattern, new_chat_text, content)

# Write the file back
with open('src/index.ts', 'w') as f:
    f.write(content)

print("Successfully added mock provider support")