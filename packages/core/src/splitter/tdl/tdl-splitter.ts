import { Splitter, CodeChunk } from "../index";
import { CharStreams, CommonTokenStream } from "antlr4ts";
import { AbstractParseTreeVisitor } from "antlr4ts/tree";

import { TDLLexer } from "./TDLLexer";
import { TDLParser } from "./TDLParser";
import { TDLVisitor } from "./TDLVisitor";

export class TDLSplitter implements Splitter {
    private chunkSize = 1000;
    private chunkOverlap = 0;

    async split(
        code: string,
        language: string,
        filePath?: string
    ): Promise<CodeChunk[]> {

        const input = CharStreams.fromString(code);
        const lexer = new TDLLexer(input);
        const tokens = new CommonTokenStream(lexer);
        const parser = new TDLParser(tokens);

        const tree = parser.file();

        const visitor = new TDLIndexVisitor(filePath);
        visitor.visit(tree);

        return visitor.results;
    }

    setChunkSize(chunkSize: number): void {
        this.chunkSize = chunkSize;
    }

    setChunkOverlap(chunkOverlap: number): void {
        this.chunkOverlap = chunkOverlap;
    }
}

class TDLIndexVisitor
    extends AbstractParseTreeVisitor<void>
    implements TDLVisitor<void> {

    results: CodeChunk[] = [];
    filePath?: string;

    constructor(filePath?: string) {
        super();
        this.filePath = filePath;
    }

    protected defaultResult() {
        return;
    }

    visitDescription(ctx: any) {
        const type = ctx.descriptionType().text;
        const name = ctx.descriptionName().text;

        this.results.push({
            content: `TYPE: ${type}\nNAME: ${name}`,
            metadata: {
                startLine: ctx.start.line,
                endLine: ctx.stop.line,
                language: "TDL",
                filePath: this.filePath,
            },
        });

        return;
    }
}
