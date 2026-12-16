import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/** if/else nunca na mesma linha: `if (x) { return; }` vira um bloco de várias linhas. */
const ifMultilinha = {
  meta: {
    type: "layout",
    fixable: "whitespace",
    schema: [],
    messages: { mesmaLinha: "O corpo do if/else deve ficar em outra linha." },
  },
  create(context) {
    const { sourceCode } = context;

    function verificar(bloco, ifNode) {
      if (bloco?.type !== "BlockStatement" || bloco.body.length === 0) {
        return;
      }
      const abre = sourceCode.getFirstToken(bloco);
      const fecha = sourceCode.getLastToken(bloco);
      const primeiro = sourceCode.getTokenAfter(abre, {
        includeComments: true,
      });
      const ultimo = sourceCode.getTokenBefore(fecha, {
        includeComments: true,
      });
      const quebraAntes = abre.loc.end.line === primeiro.loc.start.line;
      const quebraDepois = ultimo.loc.end.line === fecha.loc.start.line;
      if (!quebraAntes && !quebraDepois) {
        return;
      }
      const indent =
        sourceCode.lines[ifNode.loc.start.line - 1].match(/^\s*/)[0];
      context.report({
        node: bloco,
        messageId: "mesmaLinha",
        *fix(fixer) {
          if (quebraAntes) {
            yield fixer.replaceTextRange(
              [abre.range[1], primeiro.range[0]],
              `\n${indent}  `,
            );
          }
          if (quebraDepois) {
            yield fixer.replaceTextRange(
              [ultimo.range[1], fecha.range[0]],
              `\n${indent}`,
            );
          }
        },
      });
    }

    return {
      IfStatement(node) {
        verificar(node.consequent, node);
        verificar(node.alternate, node);
      },
    };
  },
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    plugins: { local: { rules: { "if-multilinha": ifMultilinha } } },
    rules: {
      "local/if-multilinha": "error",
      curly: ["error", "all"],
      "func-style": ["error", "declaration", { allowArrowFunctions: false }],
      "prefer-arrow-callback": ["error", { allowNamedFunctions: false }],
      semi: ["error", "always"],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
