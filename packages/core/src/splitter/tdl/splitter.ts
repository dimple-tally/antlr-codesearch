// packages/core/src/splitter/tdl/splitter.ts

import { CharStreams, CommonTokenStream } from "antlr4ts";
import { AbstractParseTreeVisitor } from "antlr4ts/tree";

import { TDLLexer } from "./TDLLexer";
import { TDLParser } from "./TDLParser";
import { TDLVisitor } from "./TDLVisitor";

export function splitTDL(
  content: string,
  filePath: string
): {
  content: string;
  metadata?: Record<string, any>;
}[] {
  const input = CharStreams.fromString(content);
  const lexer = new TDLLexer(input);
  const tokens = new CommonTokenStream(lexer);
  const parser = new TDLParser(tokens);

  const tree = parser.file();

  const visitor = new TDLIndexVisitor(filePath);
  visitor.visit(tree);

  return visitor.results;
}

class TDLIndexVisitor
  extends AbstractParseTreeVisitor<void>
  implements TDLVisitor<void> {

  results: {
    content: string;
    metadata?: Record<string, any>;
  }[] = [];

  filePath: string;

  constructor(filePath: string) {
    super();
    this.filePath = filePath;
  }

  protected defaultResult() {
    return;
  }

  visitDescription(ctx: any) {
    const type = ctx.descriptionType().text;
    const name = ctx.descriptionName().text;

    const content = [
      `TYPE: ${type}`,
      `NAME: ${name}`,
      `FILE: ${this.filePath}`,
    ].join("\n");

    this.results.push({
      content,
      metadata: {
        language: "TDL",
        type,
        name,
        file: this.filePath,
      },
    });

    return;
  }
}
