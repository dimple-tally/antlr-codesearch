// Generated from TDL.g4 by ANTLR 4.9.0-SNAPSHOT


import { ParseTreeVisitor } from "antlr4ts/tree/ParseTreeVisitor";

import { FileContext } from "./TDLParser";
import { BracketBlockContext } from "./TDLParser";
import { IdentifierBlockContext } from "./TDLParser";
import { DescriptionContext } from "./TDLParser";
import { ModifierListContext } from "./TDLParser";
import { ModifierContext } from "./TDLParser";
import { DescriptionTypeContext } from "./TDLParser";
import { DescriptionNameContext } from "./TDLParser";
import { FlagListContext } from "./TDLParser";
import { SystemDescContext } from "./TDLParser";
import { SystemTypeContext } from "./TDLParser";
import { SystemBodyContext } from "./TDLParser";
import { VariableDeclContext } from "./TDLParser";
import { VariableTypeContext } from "./TDLParser";
import { FormulaDeclContext } from "./TDLParser";
import { AttributeContext } from "./TDLParser";
import { ContinuationContext } from "./TDLParser";
import { AttributeNameContext } from "./TDLParser";
import { AttributeValueContext } from "./TDLParser";
import { ValueListContext } from "./TDLParser";
import { KeywordValueContext } from "./TDLParser";
import { SimpleValueContext } from "./TDLParser";
import { TypeLiteralContext } from "./TDLParser";
import { PreprocessorContext } from "./TDLParser";
import { PreprocessorTypeContext } from "./TDLParser";
import { PreprocessorValueContext } from "./TDLParser";
import { IdentifierListContext } from "./TDLParser";
import { ExprContext } from "./TDLParser";
import { IfThenElseExprContext } from "./TDLParser";
import { Term900Context } from "./TDLParser";
import { Term700Context } from "./TDLParser";
import { Term600Context } from "./TDLParser";
import { Term500Context } from "./TDLParser";
import { Term400Context } from "./TDLParser";
import { Term200Context } from "./TDLParser";
import { TermargContext } from "./TDLParser";
import { ArgumentContext } from "./TDLParser";
import { VariableReferenceContext } from "./TDLParser";
import { MethodCallContext } from "./TDLParser";
import { ObjMethodSpecContext } from "./TDLParser";
import { ObjPathContext } from "./TDLParser";
import { FunctionCallContext } from "./TDLParser";


/**
 * This interface defines a complete generic visitor for a parse tree produced
 * by `TDLParser`.
 *
 * @param <Result> The return type of the visit operation. Use `void` for
 * operations with no return type.
 */
export interface TDLVisitor<Result> extends ParseTreeVisitor<Result> {
	/**
	 * Visit a parse tree produced by `TDLParser.file`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitFile?: (ctx: FileContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.bracketBlock`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitBracketBlock?: (ctx: BracketBlockContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.identifierBlock`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitIdentifierBlock?: (ctx: IdentifierBlockContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.description`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitDescription?: (ctx: DescriptionContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.modifierList`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitModifierList?: (ctx: ModifierListContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.modifier`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitModifier?: (ctx: ModifierContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.descriptionType`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitDescriptionType?: (ctx: DescriptionTypeContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.descriptionName`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitDescriptionName?: (ctx: DescriptionNameContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.flagList`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitFlagList?: (ctx: FlagListContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.systemDesc`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitSystemDesc?: (ctx: SystemDescContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.systemType`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitSystemType?: (ctx: SystemTypeContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.systemBody`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitSystemBody?: (ctx: SystemBodyContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.variableDecl`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitVariableDecl?: (ctx: VariableDeclContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.variableType`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitVariableType?: (ctx: VariableTypeContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.formulaDecl`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitFormulaDecl?: (ctx: FormulaDeclContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.attribute`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitAttribute?: (ctx: AttributeContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.continuation`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitContinuation?: (ctx: ContinuationContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.attributeName`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitAttributeName?: (ctx: AttributeNameContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.attributeValue`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitAttributeValue?: (ctx: AttributeValueContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.valueList`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitValueList?: (ctx: ValueListContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.keywordValue`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitKeywordValue?: (ctx: KeywordValueContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.simpleValue`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitSimpleValue?: (ctx: SimpleValueContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.typeLiteral`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitTypeLiteral?: (ctx: TypeLiteralContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.preprocessor`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitPreprocessor?: (ctx: PreprocessorContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.preprocessorType`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitPreprocessorType?: (ctx: PreprocessorTypeContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.preprocessorValue`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitPreprocessorValue?: (ctx: PreprocessorValueContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.identifierList`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitIdentifierList?: (ctx: IdentifierListContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.expr`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitExpr?: (ctx: ExprContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.ifThenElseExpr`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitIfThenElseExpr?: (ctx: IfThenElseExprContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.term900`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitTerm900?: (ctx: Term900Context) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.term700`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitTerm700?: (ctx: Term700Context) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.term600`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitTerm600?: (ctx: Term600Context) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.term500`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitTerm500?: (ctx: Term500Context) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.term400`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitTerm400?: (ctx: Term400Context) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.term200`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitTerm200?: (ctx: Term200Context) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.termarg`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitTermarg?: (ctx: TermargContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.argument`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitArgument?: (ctx: ArgumentContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.variableReference`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitVariableReference?: (ctx: VariableReferenceContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.methodCall`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitMethodCall?: (ctx: MethodCallContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.objMethodSpec`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitObjMethodSpec?: (ctx: ObjMethodSpecContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.objPath`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitObjPath?: (ctx: ObjPathContext) => Result;

	/**
	 * Visit a parse tree produced by `TDLParser.functionCall`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitFunctionCall?: (ctx: FunctionCallContext) => Result;
}

