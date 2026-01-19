// Generated from TDL.g4 by ANTLR 4.9.0-SNAPSHOT


import { ParseTreeListener } from "antlr4ts/tree/ParseTreeListener";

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
 * This interface defines a complete listener for a parse tree produced by
 * `TDLParser`.
 */
export interface TDLListener extends ParseTreeListener {
	/**
	 * Enter a parse tree produced by `TDLParser.file`.
	 * @param ctx the parse tree
	 */
	enterFile?: (ctx: FileContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.file`.
	 * @param ctx the parse tree
	 */
	exitFile?: (ctx: FileContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.bracketBlock`.
	 * @param ctx the parse tree
	 */
	enterBracketBlock?: (ctx: BracketBlockContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.bracketBlock`.
	 * @param ctx the parse tree
	 */
	exitBracketBlock?: (ctx: BracketBlockContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.identifierBlock`.
	 * @param ctx the parse tree
	 */
	enterIdentifierBlock?: (ctx: IdentifierBlockContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.identifierBlock`.
	 * @param ctx the parse tree
	 */
	exitIdentifierBlock?: (ctx: IdentifierBlockContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.description`.
	 * @param ctx the parse tree
	 */
	enterDescription?: (ctx: DescriptionContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.description`.
	 * @param ctx the parse tree
	 */
	exitDescription?: (ctx: DescriptionContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.modifierList`.
	 * @param ctx the parse tree
	 */
	enterModifierList?: (ctx: ModifierListContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.modifierList`.
	 * @param ctx the parse tree
	 */
	exitModifierList?: (ctx: ModifierListContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.modifier`.
	 * @param ctx the parse tree
	 */
	enterModifier?: (ctx: ModifierContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.modifier`.
	 * @param ctx the parse tree
	 */
	exitModifier?: (ctx: ModifierContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.descriptionType`.
	 * @param ctx the parse tree
	 */
	enterDescriptionType?: (ctx: DescriptionTypeContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.descriptionType`.
	 * @param ctx the parse tree
	 */
	exitDescriptionType?: (ctx: DescriptionTypeContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.descriptionName`.
	 * @param ctx the parse tree
	 */
	enterDescriptionName?: (ctx: DescriptionNameContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.descriptionName`.
	 * @param ctx the parse tree
	 */
	exitDescriptionName?: (ctx: DescriptionNameContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.flagList`.
	 * @param ctx the parse tree
	 */
	enterFlagList?: (ctx: FlagListContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.flagList`.
	 * @param ctx the parse tree
	 */
	exitFlagList?: (ctx: FlagListContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.systemDesc`.
	 * @param ctx the parse tree
	 */
	enterSystemDesc?: (ctx: SystemDescContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.systemDesc`.
	 * @param ctx the parse tree
	 */
	exitSystemDesc?: (ctx: SystemDescContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.systemType`.
	 * @param ctx the parse tree
	 */
	enterSystemType?: (ctx: SystemTypeContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.systemType`.
	 * @param ctx the parse tree
	 */
	exitSystemType?: (ctx: SystemTypeContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.systemBody`.
	 * @param ctx the parse tree
	 */
	enterSystemBody?: (ctx: SystemBodyContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.systemBody`.
	 * @param ctx the parse tree
	 */
	exitSystemBody?: (ctx: SystemBodyContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.variableDecl`.
	 * @param ctx the parse tree
	 */
	enterVariableDecl?: (ctx: VariableDeclContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.variableDecl`.
	 * @param ctx the parse tree
	 */
	exitVariableDecl?: (ctx: VariableDeclContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.variableType`.
	 * @param ctx the parse tree
	 */
	enterVariableType?: (ctx: VariableTypeContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.variableType`.
	 * @param ctx the parse tree
	 */
	exitVariableType?: (ctx: VariableTypeContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.formulaDecl`.
	 * @param ctx the parse tree
	 */
	enterFormulaDecl?: (ctx: FormulaDeclContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.formulaDecl`.
	 * @param ctx the parse tree
	 */
	exitFormulaDecl?: (ctx: FormulaDeclContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.attribute`.
	 * @param ctx the parse tree
	 */
	enterAttribute?: (ctx: AttributeContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.attribute`.
	 * @param ctx the parse tree
	 */
	exitAttribute?: (ctx: AttributeContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.continuation`.
	 * @param ctx the parse tree
	 */
	enterContinuation?: (ctx: ContinuationContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.continuation`.
	 * @param ctx the parse tree
	 */
	exitContinuation?: (ctx: ContinuationContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.attributeName`.
	 * @param ctx the parse tree
	 */
	enterAttributeName?: (ctx: AttributeNameContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.attributeName`.
	 * @param ctx the parse tree
	 */
	exitAttributeName?: (ctx: AttributeNameContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.attributeValue`.
	 * @param ctx the parse tree
	 */
	enterAttributeValue?: (ctx: AttributeValueContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.attributeValue`.
	 * @param ctx the parse tree
	 */
	exitAttributeValue?: (ctx: AttributeValueContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.valueList`.
	 * @param ctx the parse tree
	 */
	enterValueList?: (ctx: ValueListContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.valueList`.
	 * @param ctx the parse tree
	 */
	exitValueList?: (ctx: ValueListContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.keywordValue`.
	 * @param ctx the parse tree
	 */
	enterKeywordValue?: (ctx: KeywordValueContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.keywordValue`.
	 * @param ctx the parse tree
	 */
	exitKeywordValue?: (ctx: KeywordValueContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.simpleValue`.
	 * @param ctx the parse tree
	 */
	enterSimpleValue?: (ctx: SimpleValueContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.simpleValue`.
	 * @param ctx the parse tree
	 */
	exitSimpleValue?: (ctx: SimpleValueContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.typeLiteral`.
	 * @param ctx the parse tree
	 */
	enterTypeLiteral?: (ctx: TypeLiteralContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.typeLiteral`.
	 * @param ctx the parse tree
	 */
	exitTypeLiteral?: (ctx: TypeLiteralContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.preprocessor`.
	 * @param ctx the parse tree
	 */
	enterPreprocessor?: (ctx: PreprocessorContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.preprocessor`.
	 * @param ctx the parse tree
	 */
	exitPreprocessor?: (ctx: PreprocessorContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.preprocessorType`.
	 * @param ctx the parse tree
	 */
	enterPreprocessorType?: (ctx: PreprocessorTypeContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.preprocessorType`.
	 * @param ctx the parse tree
	 */
	exitPreprocessorType?: (ctx: PreprocessorTypeContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.preprocessorValue`.
	 * @param ctx the parse tree
	 */
	enterPreprocessorValue?: (ctx: PreprocessorValueContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.preprocessorValue`.
	 * @param ctx the parse tree
	 */
	exitPreprocessorValue?: (ctx: PreprocessorValueContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.identifierList`.
	 * @param ctx the parse tree
	 */
	enterIdentifierList?: (ctx: IdentifierListContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.identifierList`.
	 * @param ctx the parse tree
	 */
	exitIdentifierList?: (ctx: IdentifierListContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.expr`.
	 * @param ctx the parse tree
	 */
	enterExpr?: (ctx: ExprContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.expr`.
	 * @param ctx the parse tree
	 */
	exitExpr?: (ctx: ExprContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.ifThenElseExpr`.
	 * @param ctx the parse tree
	 */
	enterIfThenElseExpr?: (ctx: IfThenElseExprContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.ifThenElseExpr`.
	 * @param ctx the parse tree
	 */
	exitIfThenElseExpr?: (ctx: IfThenElseExprContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.term900`.
	 * @param ctx the parse tree
	 */
	enterTerm900?: (ctx: Term900Context) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.term900`.
	 * @param ctx the parse tree
	 */
	exitTerm900?: (ctx: Term900Context) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.term700`.
	 * @param ctx the parse tree
	 */
	enterTerm700?: (ctx: Term700Context) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.term700`.
	 * @param ctx the parse tree
	 */
	exitTerm700?: (ctx: Term700Context) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.term600`.
	 * @param ctx the parse tree
	 */
	enterTerm600?: (ctx: Term600Context) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.term600`.
	 * @param ctx the parse tree
	 */
	exitTerm600?: (ctx: Term600Context) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.term500`.
	 * @param ctx the parse tree
	 */
	enterTerm500?: (ctx: Term500Context) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.term500`.
	 * @param ctx the parse tree
	 */
	exitTerm500?: (ctx: Term500Context) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.term400`.
	 * @param ctx the parse tree
	 */
	enterTerm400?: (ctx: Term400Context) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.term400`.
	 * @param ctx the parse tree
	 */
	exitTerm400?: (ctx: Term400Context) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.term200`.
	 * @param ctx the parse tree
	 */
	enterTerm200?: (ctx: Term200Context) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.term200`.
	 * @param ctx the parse tree
	 */
	exitTerm200?: (ctx: Term200Context) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.termarg`.
	 * @param ctx the parse tree
	 */
	enterTermarg?: (ctx: TermargContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.termarg`.
	 * @param ctx the parse tree
	 */
	exitTermarg?: (ctx: TermargContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.argument`.
	 * @param ctx the parse tree
	 */
	enterArgument?: (ctx: ArgumentContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.argument`.
	 * @param ctx the parse tree
	 */
	exitArgument?: (ctx: ArgumentContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.variableReference`.
	 * @param ctx the parse tree
	 */
	enterVariableReference?: (ctx: VariableReferenceContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.variableReference`.
	 * @param ctx the parse tree
	 */
	exitVariableReference?: (ctx: VariableReferenceContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.methodCall`.
	 * @param ctx the parse tree
	 */
	enterMethodCall?: (ctx: MethodCallContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.methodCall`.
	 * @param ctx the parse tree
	 */
	exitMethodCall?: (ctx: MethodCallContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.objMethodSpec`.
	 * @param ctx the parse tree
	 */
	enterObjMethodSpec?: (ctx: ObjMethodSpecContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.objMethodSpec`.
	 * @param ctx the parse tree
	 */
	exitObjMethodSpec?: (ctx: ObjMethodSpecContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.objPath`.
	 * @param ctx the parse tree
	 */
	enterObjPath?: (ctx: ObjPathContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.objPath`.
	 * @param ctx the parse tree
	 */
	exitObjPath?: (ctx: ObjPathContext) => void;

	/**
	 * Enter a parse tree produced by `TDLParser.functionCall`.
	 * @param ctx the parse tree
	 */
	enterFunctionCall?: (ctx: FunctionCallContext) => void;
	/**
	 * Exit a parse tree produced by `TDLParser.functionCall`.
	 * @param ctx the parse tree
	 */
	exitFunctionCall?: (ctx: FunctionCallContext) => void;
}

