// Generated from TDL.g4 by ANTLR 4.9.0-SNAPSHOT


import { ATN } from "antlr4ts/atn/ATN";
import { ATNDeserializer } from "antlr4ts/atn/ATNDeserializer";
import { FailedPredicateException } from "antlr4ts/FailedPredicateException";
import { NotNull } from "antlr4ts/Decorators";
import { NoViableAltException } from "antlr4ts/NoViableAltException";
import { Override } from "antlr4ts/Decorators";
import { Parser } from "antlr4ts/Parser";
import { ParserRuleContext } from "antlr4ts/ParserRuleContext";
import { ParserATNSimulator } from "antlr4ts/atn/ParserATNSimulator";
import { ParseTreeListener } from "antlr4ts/tree/ParseTreeListener";
import { ParseTreeVisitor } from "antlr4ts/tree/ParseTreeVisitor";
import { RecognitionException } from "antlr4ts/RecognitionException";
import { RuleContext } from "antlr4ts/RuleContext";
//import { RuleVersion } from "antlr4ts/RuleVersion";
import { TerminalNode } from "antlr4ts/tree/TerminalNode";
import { Token } from "antlr4ts/Token";
import { TokenStream } from "antlr4ts/TokenStream";
import { Vocabulary } from "antlr4ts/Vocabulary";
import { VocabularyImpl } from "antlr4ts/VocabularyImpl";

import * as Utils from "antlr4ts/misc/Utils";

import { TDLListener } from "./TDLListener";
import { TDLVisitor } from "./TDLVisitor";


export class TDLParser extends Parser {
	public static readonly T__0 = 1;
	public static readonly T__1 = 2;
	public static readonly T__2 = 3;
	public static readonly T__3 = 4;
	public static readonly T__4 = 5;
	public static readonly T__5 = 6;
	public static readonly T__6 = 7;
	public static readonly T__7 = 8;
	public static readonly T__8 = 9;
	public static readonly T__9 = 10;
	public static readonly T__10 = 11;
	public static readonly T__11 = 12;
	public static readonly T__12 = 13;
	public static readonly DOUBLEAT = 14;
	public static readonly NEWLINE = 15;
	public static readonly LT = 16;
	public static readonly GT = 17;
	public static readonly REPORT = 18;
	public static readonly COLLECTION = 19;
	public static readonly FORM = 20;
	public static readonly PART = 21;
	public static readonly LINE = 22;
	public static readonly FIELD = 23;
	public static readonly SYSTEM = 24;
	public static readonly MENU = 25;
	public static readonly BUTTON = 26;
	public static readonly FORMULA = 27;
	public static readonly VARIABLE = 28;
	public static readonly UDF = 29;
	public static readonly KEY = 30;
	public static readonly EVENT = 31;
	public static readonly DEFTYPE = 32;
	public static readonly INUSE = 33;
	public static readonly CAPSULIZE = 34;
	public static readonly BASEGROUP = 35;
	public static readonly TDL_FLAG = 36;
	public static readonly IF = 37;
	public static readonly THEN = 38;
	public static readonly ELSE = 39;
	public static readonly TRUE = 40;
	public static readonly FALSE = 41;
	public static readonly NULL = 42;
	public static readonly TYPE_NUMBER = 43;
	public static readonly TYPE_STRING = 44;
	public static readonly TYPE_DATE = 45;
	public static readonly TYPE_LOGICAL = 46;
	public static readonly And = 47;
	public static readonly Or = 48;
	public static readonly Plus = 49;
	public static readonly Minus = 50;
	public static readonly Mult = 51;
	public static readonly Divide = 52;
	public static readonly Percent = 53;
	public static readonly Equal = 54;
	public static readonly NotEqual = 55;
	public static readonly NotLesser = 56;
	public static readonly NotGreater = 57;
	public static readonly Lesser = 58;
	public static readonly Greater = 59;
	public static readonly Like = 60;
	public static readonly NotLike = 61;
	public static readonly Containing = 62;
	public static readonly NotContaining = 63;
	public static readonly Starting = 64;
	public static readonly NotStarting = 65;
	public static readonly Ending = 66;
	public static readonly NotEnding = 67;
	public static readonly IsNull = 68;
	public static readonly IsNotNull = 69;
	public static readonly IsBetween = 70;
	public static readonly IsNotBetween = 71;
	public static readonly IsInList = 72;
	public static readonly IsNotInList = 73;
	public static readonly StringLiteral = 74;
	public static readonly NumberLiteral = 75;
	public static readonly Identifier = 76;
	public static readonly COMMENT = 77;
	public static readonly WS = 78;
	public static readonly RULE_file = 0;
	public static readonly RULE_bracketBlock = 1;
	public static readonly RULE_identifierBlock = 2;
	public static readonly RULE_description = 3;
	public static readonly RULE_modifierList = 4;
	public static readonly RULE_modifier = 5;
	public static readonly RULE_descriptionType = 6;
	public static readonly RULE_descriptionName = 7;
	public static readonly RULE_flagList = 8;
	public static readonly RULE_systemDesc = 9;
	public static readonly RULE_systemType = 10;
	public static readonly RULE_systemBody = 11;
	public static readonly RULE_variableDecl = 12;
	public static readonly RULE_variableType = 13;
	public static readonly RULE_formulaDecl = 14;
	public static readonly RULE_attribute = 15;
	public static readonly RULE_continuation = 16;
	public static readonly RULE_attributeName = 17;
	public static readonly RULE_attributeValue = 18;
	public static readonly RULE_valueList = 19;
	public static readonly RULE_keywordValue = 20;
	public static readonly RULE_simpleValue = 21;
	public static readonly RULE_typeLiteral = 22;
	public static readonly RULE_preprocessor = 23;
	public static readonly RULE_preprocessorType = 24;
	public static readonly RULE_preprocessorValue = 25;
	public static readonly RULE_identifierList = 26;
	public static readonly RULE_expr = 27;
	public static readonly RULE_ifThenElseExpr = 28;
	public static readonly RULE_term900 = 29;
	public static readonly RULE_term700 = 30;
	public static readonly RULE_term600 = 31;
	public static readonly RULE_term500 = 32;
	public static readonly RULE_term400 = 33;
	public static readonly RULE_term200 = 34;
	public static readonly RULE_termarg = 35;
	public static readonly RULE_argument = 36;
	public static readonly RULE_variableReference = 37;
	public static readonly RULE_methodCall = 38;
	public static readonly RULE_objMethodSpec = 39;
	public static readonly RULE_objPath = 40;
	public static readonly RULE_functionCall = 41;
	// tslint:disable:no-trailing-whitespace
	public static readonly ruleNames: string[] = [
		"file", "bracketBlock", "identifierBlock", "description", "modifierList", 
		"modifier", "descriptionType", "descriptionName", "flagList", "systemDesc", 
		"systemType", "systemBody", "variableDecl", "variableType", "formulaDecl", 
		"attribute", "continuation", "attributeName", "attributeValue", "valueList", 
		"keywordValue", "simpleValue", "typeLiteral", "preprocessor", "preprocessorType", 
		"preprocessorValue", "identifierList", "expr", "ifThenElseExpr", "term900", 
		"term700", "term600", "term500", "term400", "term200", "termarg", "argument", 
		"variableReference", "methodCall", "objMethodSpec", "objPath", "functionCall",
	];

	private static readonly _LITERAL_NAMES: Array<string | undefined> = [
		undefined, "'['", "':'", "']'", "'#'", "'@'", "'!'", "'!!'", "','", "'('", 
		"')'", "'##'", "'$'", "'$$'", "'@@'", undefined, "'<'", "'>'", undefined, 
		undefined, undefined, undefined, undefined, undefined, undefined, undefined, 
		undefined, undefined, undefined, undefined, undefined, undefined, undefined, 
		undefined, undefined, undefined, undefined, undefined, undefined, undefined, 
		undefined, undefined, undefined, undefined, undefined, undefined, undefined, 
		"'&'", "'|'", "'+'", "'-'", "'*'", "'/'", "'%'", "'='", "'!='", "'<='", 
		"'>='",
	];
	private static readonly _SYMBOLIC_NAMES: Array<string | undefined> = [
		undefined, undefined, undefined, undefined, undefined, undefined, undefined, 
		undefined, undefined, undefined, undefined, undefined, undefined, undefined, 
		"DOUBLEAT", "NEWLINE", "LT", "GT", "REPORT", "COLLECTION", "FORM", "PART", 
		"LINE", "FIELD", "SYSTEM", "MENU", "BUTTON", "FORMULA", "VARIABLE", "UDF", 
		"KEY", "EVENT", "DEFTYPE", "INUSE", "CAPSULIZE", "BASEGROUP", "TDL_FLAG", 
		"IF", "THEN", "ELSE", "TRUE", "FALSE", "NULL", "TYPE_NUMBER", "TYPE_STRING", 
		"TYPE_DATE", "TYPE_LOGICAL", "And", "Or", "Plus", "Minus", "Mult", "Divide", 
		"Percent", "Equal", "NotEqual", "NotLesser", "NotGreater", "Lesser", "Greater", 
		"Like", "NotLike", "Containing", "NotContaining", "Starting", "NotStarting", 
		"Ending", "NotEnding", "IsNull", "IsNotNull", "IsBetween", "IsNotBetween", 
		"IsInList", "IsNotInList", "StringLiteral", "NumberLiteral", "Identifier", 
		"COMMENT", "WS",
	];
	public static readonly VOCABULARY: Vocabulary = new VocabularyImpl(TDLParser._LITERAL_NAMES, TDLParser._SYMBOLIC_NAMES, []);

	// @Override
	// @NotNull
	public get vocabulary(): Vocabulary {
		return TDLParser.VOCABULARY;
	}
	// tslint:enable:no-trailing-whitespace

	// @Override
	public get grammarFileName(): string { return "TDL.g4"; }

	// @Override
	public get ruleNames(): string[] { return TDLParser.ruleNames; }

	// @Override
	public get serializedATN(): string { return TDLParser._serializedATN; }

	protected createFailedPredicateException(predicate?: string, message?: string): FailedPredicateException {
		return new FailedPredicateException(this, predicate, message);
	}

	constructor(input: TokenStream) {
		super(input);
		this._interp = new ParserATNSimulator(TDLParser._ATN, this);
	}
	// @RuleVersion(0)
	public file(): FileContext {
		let _localctx: FileContext = new FileContext(this._ctx, this.state);
		this.enterRule(_localctx, 0, TDLParser.RULE_file);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 92;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TDLParser.T__0) | (1 << TDLParser.T__11) | (1 << TDLParser.LT) | (1 << TDLParser.REPORT) | (1 << TDLParser.COLLECTION) | (1 << TDLParser.FORM) | (1 << TDLParser.PART) | (1 << TDLParser.LINE) | (1 << TDLParser.FIELD) | (1 << TDLParser.SYSTEM) | (1 << TDLParser.MENU) | (1 << TDLParser.BUTTON) | (1 << TDLParser.KEY))) !== 0) || _la === TDLParser.Identifier) {
				{
				this.state = 90;
				this._errHandler.sync(this);
				switch ( this.interpreter.adaptivePredict(this._input, 0, this._ctx) ) {
				case 1:
					{
					this.state = 84;
					this.preprocessor();
					}
					break;

				case 2:
					{
					this.state = 85;
					this.description();
					}
					break;

				case 3:
					{
					this.state = 86;
					this.systemDesc();
					}
					break;

				case 4:
					{
					this.state = 87;
					this.attribute();
					}
					break;

				case 5:
					{
					this.state = 88;
					this.bracketBlock();
					}
					break;

				case 6:
					{
					this.state = 89;
					this.identifierBlock();
					}
					break;
				}
				}
				this.state = 94;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 95;
			this.match(TDLParser.EOF);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public bracketBlock(): BracketBlockContext {
		let _localctx: BracketBlockContext = new BracketBlockContext(this._ctx, this.state);
		this.enterRule(_localctx, 2, TDLParser.RULE_bracketBlock);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 97;
			this.match(TDLParser.T__0);
			this.state = 99;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if ((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TDLParser.REPORT) | (1 << TDLParser.COLLECTION) | (1 << TDLParser.FORM) | (1 << TDLParser.PART) | (1 << TDLParser.LINE) | (1 << TDLParser.FIELD) | (1 << TDLParser.SYSTEM) | (1 << TDLParser.MENU) | (1 << TDLParser.BUTTON))) !== 0) || _la === TDLParser.Identifier) {
				{
				this.state = 98;
				_la = this._input.LA(1);
				if (!((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TDLParser.REPORT) | (1 << TDLParser.COLLECTION) | (1 << TDLParser.FORM) | (1 << TDLParser.PART) | (1 << TDLParser.LINE) | (1 << TDLParser.FIELD) | (1 << TDLParser.SYSTEM) | (1 << TDLParser.MENU) | (1 << TDLParser.BUTTON))) !== 0) || _la === TDLParser.Identifier)) {
				this._errHandler.recoverInline(this);
				} else {
					if (this._input.LA(1) === Token.EOF) {
						this.matchedEOF = true;
					}

					this._errHandler.reportMatch(this);
					this.consume();
				}
				}
			}

			this.state = 107;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === TDLParser.T__1) {
				{
				this.state = 101;
				this.match(TDLParser.T__1);
				this.state = 103;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
				do {
					{
					{
					this.state = 102;
					this.simpleValue();
					}
					}
					this.state = 105;
					this._errHandler.sync(this);
					_la = this._input.LA(1);
				} while ((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TDLParser.T__3) | (1 << TDLParser.T__5) | (1 << TDLParser.T__8) | (1 << TDLParser.T__10) | (1 << TDLParser.T__11) | (1 << TDLParser.T__12) | (1 << TDLParser.DOUBLEAT) | (1 << TDLParser.REPORT) | (1 << TDLParser.COLLECTION) | (1 << TDLParser.FORM) | (1 << TDLParser.PART) | (1 << TDLParser.LINE) | (1 << TDLParser.FIELD) | (1 << TDLParser.SYSTEM) | (1 << TDLParser.MENU) | (1 << TDLParser.BUTTON))) !== 0) || ((((_la - 37)) & ~0x1F) === 0 && ((1 << (_la - 37)) & ((1 << (TDLParser.IF - 37)) | (1 << (TDLParser.TRUE - 37)) | (1 << (TDLParser.FALSE - 37)) | (1 << (TDLParser.NULL - 37)) | (1 << (TDLParser.TYPE_NUMBER - 37)) | (1 << (TDLParser.TYPE_STRING - 37)) | (1 << (TDLParser.TYPE_DATE - 37)) | (1 << (TDLParser.TYPE_LOGICAL - 37)) | (1 << (TDLParser.Plus - 37)) | (1 << (TDLParser.Minus - 37)))) !== 0) || ((((_la - 74)) & ~0x1F) === 0 && ((1 << (_la - 74)) & ((1 << (TDLParser.StringLiteral - 74)) | (1 << (TDLParser.NumberLiteral - 74)) | (1 << (TDLParser.Identifier - 74)))) !== 0));
				}
			}

			this.state = 109;
			this.match(TDLParser.T__2);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public identifierBlock(): IdentifierBlockContext {
		let _localctx: IdentifierBlockContext = new IdentifierBlockContext(this._ctx, this.state);
		this.enterRule(_localctx, 4, TDLParser.RULE_identifierBlock);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 111;
			_la = this._input.LA(1);
			if (!((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TDLParser.REPORT) | (1 << TDLParser.COLLECTION) | (1 << TDLParser.FORM) | (1 << TDLParser.PART) | (1 << TDLParser.LINE) | (1 << TDLParser.FIELD) | (1 << TDLParser.SYSTEM) | (1 << TDLParser.MENU) | (1 << TDLParser.BUTTON))) !== 0) || _la === TDLParser.Identifier)) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			this.state = 113;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 5, this._ctx) ) {
			case 1:
				{
				this.state = 112;
				this.bracketBlock();
				}
				break;
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public description(): DescriptionContext {
		let _localctx: DescriptionContext = new DescriptionContext(this._ctx, this.state);
		this.enterRule(_localctx, 6, TDLParser.RULE_description);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 115;
			this.match(TDLParser.T__0);
			this.state = 116;
			this.modifierList();
			this.state = 117;
			this.descriptionType();
			this.state = 118;
			this.match(TDLParser.T__1);
			this.state = 119;
			this.descriptionName();
			this.state = 120;
			this.match(TDLParser.T__2);
			this.state = 122;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 6, this._ctx) ) {
			case 1:
				{
				this.state = 121;
				this.flagList();
				}
				break;
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public modifierList(): ModifierListContext {
		let _localctx: ModifierListContext = new ModifierListContext(this._ctx, this.state);
		this.enterRule(_localctx, 8, TDLParser.RULE_modifierList);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 127;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TDLParser.T__3) | (1 << TDLParser.T__4) | (1 << TDLParser.T__5) | (1 << TDLParser.T__6) | (1 << TDLParser.DOUBLEAT))) !== 0) || _la === TDLParser.Mult) {
				{
				{
				this.state = 124;
				this.modifier();
				}
				}
				this.state = 129;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public modifier(): ModifierContext {
		let _localctx: ModifierContext = new ModifierContext(this._ctx, this.state);
		this.enterRule(_localctx, 10, TDLParser.RULE_modifier);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 130;
			_la = this._input.LA(1);
			if (!((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TDLParser.T__3) | (1 << TDLParser.T__4) | (1 << TDLParser.T__5) | (1 << TDLParser.T__6) | (1 << TDLParser.DOUBLEAT))) !== 0) || _la === TDLParser.Mult)) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public descriptionType(): DescriptionTypeContext {
		let _localctx: DescriptionTypeContext = new DescriptionTypeContext(this._ctx, this.state);
		this.enterRule(_localctx, 12, TDLParser.RULE_descriptionType);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 132;
			_la = this._input.LA(1);
			if (!((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TDLParser.REPORT) | (1 << TDLParser.COLLECTION) | (1 << TDLParser.FORM) | (1 << TDLParser.PART) | (1 << TDLParser.LINE) | (1 << TDLParser.FIELD) | (1 << TDLParser.SYSTEM) | (1 << TDLParser.MENU) | (1 << TDLParser.BUTTON))) !== 0))) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public descriptionName(): DescriptionNameContext {
		let _localctx: DescriptionNameContext = new DescriptionNameContext(this._ctx, this.state);
		this.enterRule(_localctx, 14, TDLParser.RULE_descriptionName);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 134;
			this.match(TDLParser.Identifier);
			this.state = 138;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TDLParser.Identifier) {
				{
				{
				this.state = 135;
				this.match(TDLParser.Identifier);
				}
				}
				this.state = 140;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public flagList(): FlagListContext {
		let _localctx: FlagListContext = new FlagListContext(this._ctx, this.state);
		this.enterRule(_localctx, 16, TDLParser.RULE_flagList);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 141;
			this.match(TDLParser.LT);
			this.state = 142;
			this.expr();
			this.state = 143;
			this.match(TDLParser.GT);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public systemDesc(): SystemDescContext {
		let _localctx: SystemDescContext = new SystemDescContext(this._ctx, this.state);
		this.enterRule(_localctx, 18, TDLParser.RULE_systemDesc);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 145;
			this.match(TDLParser.T__0);
			this.state = 146;
			this.match(TDLParser.SYSTEM);
			this.state = 147;
			this.match(TDLParser.T__1);
			this.state = 148;
			this.systemType();
			this.state = 149;
			this.match(TDLParser.T__2);
			this.state = 151;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 9, this._ctx) ) {
			case 1:
				{
				this.state = 150;
				this.systemBody();
				}
				break;
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public systemType(): SystemTypeContext {
		let _localctx: SystemTypeContext = new SystemTypeContext(this._ctx, this.state);
		this.enterRule(_localctx, 20, TDLParser.RULE_systemType);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 153;
			_la = this._input.LA(1);
			if (!((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TDLParser.FORMULA) | (1 << TDLParser.VARIABLE) | (1 << TDLParser.UDF) | (1 << TDLParser.KEY) | (1 << TDLParser.EVENT))) !== 0))) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public systemBody(): SystemBodyContext {
		let _localctx: SystemBodyContext = new SystemBodyContext(this._ctx, this.state);
		this.enterRule(_localctx, 22, TDLParser.RULE_systemBody);
		try {
			let _alt: number;
			this.state = 165;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 12, this._ctx) ) {
			case 1:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 156;
				this._errHandler.sync(this);
				_alt = 1;
				do {
					switch (_alt) {
					case 1:
						{
						{
						this.state = 155;
						this.variableDecl();
						}
						}
						break;
					default:
						throw new NoViableAltException(this);
					}
					this.state = 158;
					this._errHandler.sync(this);
					_alt = this.interpreter.adaptivePredict(this._input, 10, this._ctx);
				} while (_alt !== 2 && _alt !== ATN.INVALID_ALT_NUMBER);
				}
				break;

			case 2:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 161;
				this._errHandler.sync(this);
				_alt = 1;
				do {
					switch (_alt) {
					case 1:
						{
						{
						this.state = 160;
						this.formulaDecl();
						}
						}
						break;
					default:
						throw new NoViableAltException(this);
					}
					this.state = 163;
					this._errHandler.sync(this);
					_alt = this.interpreter.adaptivePredict(this._input, 11, this._ctx);
				} while (_alt !== 2 && _alt !== ATN.INVALID_ALT_NUMBER);
				}
				break;
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public variableDecl(): VariableDeclContext {
		let _localctx: VariableDeclContext = new VariableDeclContext(this._ctx, this.state);
		this.enterRule(_localctx, 24, TDLParser.RULE_variableDecl);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 167;
			this.match(TDLParser.Identifier);
			this.state = 168;
			this.match(TDLParser.T__1);
			this.state = 169;
			this.variableType();
			this.state = 174;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TDLParser.T__7) {
				{
				{
				this.state = 170;
				this.match(TDLParser.T__7);
				this.state = 171;
				this.match(TDLParser.Identifier);
				}
				}
				this.state = 176;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public variableType(): VariableTypeContext {
		let _localctx: VariableTypeContext = new VariableTypeContext(this._ctx, this.state);
		this.enterRule(_localctx, 26, TDLParser.RULE_variableType);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 177;
			_la = this._input.LA(1);
			if (!(((((_la - 43)) & ~0x1F) === 0 && ((1 << (_la - 43)) & ((1 << (TDLParser.TYPE_NUMBER - 43)) | (1 << (TDLParser.TYPE_STRING - 43)) | (1 << (TDLParser.TYPE_DATE - 43)) | (1 << (TDLParser.TYPE_LOGICAL - 43)))) !== 0))) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public formulaDecl(): FormulaDeclContext {
		let _localctx: FormulaDeclContext = new FormulaDeclContext(this._ctx, this.state);
		this.enterRule(_localctx, 28, TDLParser.RULE_formulaDecl);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 179;
			this.match(TDLParser.Identifier);
			this.state = 180;
			this.match(TDLParser.T__1);
			this.state = 181;
			this.expr();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public attribute(): AttributeContext {
		let _localctx: AttributeContext = new AttributeContext(this._ctx, this.state);
		this.enterRule(_localctx, 30, TDLParser.RULE_attribute);
		let _la: number;
		try {
			this.state = 196;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 16, this._ctx) ) {
			case 1:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 183;
				this.attributeName();
				this.state = 184;
				this.match(TDLParser.T__1);
				this.state = 185;
				this.attributeValue();
				this.state = 187;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
				if (_la === TDLParser.Plus) {
					{
					this.state = 186;
					this.continuation();
					}
				}

				}
				break;

			case 2:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 189;
				this.attributeName();
				this.state = 190;
				this.keywordValue();
				this.state = 191;
				this.match(TDLParser.T__1);
				this.state = 192;
				this.attributeValue();
				this.state = 194;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
				if (_la === TDLParser.Plus) {
					{
					this.state = 193;
					this.continuation();
					}
				}

				}
				break;
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public continuation(): ContinuationContext {
		let _localctx: ContinuationContext = new ContinuationContext(this._ctx, this.state);
		this.enterRule(_localctx, 32, TDLParser.RULE_continuation);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 198;
			this.match(TDLParser.Plus);
			this.state = 199;
			this.match(TDLParser.NEWLINE);
			this.state = 200;
			this.attributeValue();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public attributeName(): AttributeNameContext {
		let _localctx: AttributeNameContext = new AttributeNameContext(this._ctx, this.state);
		this.enterRule(_localctx, 34, TDLParser.RULE_attributeName);
		let _la: number;
		try {
			this.state = 210;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TDLParser.REPORT:
			case TDLParser.COLLECTION:
			case TDLParser.FORM:
			case TDLParser.PART:
			case TDLParser.LINE:
			case TDLParser.FIELD:
			case TDLParser.SYSTEM:
			case TDLParser.MENU:
			case TDLParser.BUTTON:
			case TDLParser.KEY:
			case TDLParser.Identifier:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 202;
				_la = this._input.LA(1);
				if (!((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TDLParser.REPORT) | (1 << TDLParser.COLLECTION) | (1 << TDLParser.FORM) | (1 << TDLParser.PART) | (1 << TDLParser.LINE) | (1 << TDLParser.FIELD) | (1 << TDLParser.SYSTEM) | (1 << TDLParser.MENU) | (1 << TDLParser.BUTTON) | (1 << TDLParser.KEY))) !== 0) || _la === TDLParser.Identifier)) {
				this._errHandler.recoverInline(this);
				} else {
					if (this._input.LA(1) === Token.EOF) {
						this.matchedEOF = true;
					}

					this._errHandler.reportMatch(this);
					this.consume();
				}
				this.state = 206;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
				while (_la === TDLParser.Identifier) {
					{
					{
					this.state = 203;
					this.match(TDLParser.Identifier);
					}
					}
					this.state = 208;
					this._errHandler.sync(this);
					_la = this._input.LA(1);
				}
				}
				break;
			case TDLParser.T__11:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 209;
				this.methodCall();
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public attributeValue(): AttributeValueContext {
		let _localctx: AttributeValueContext = new AttributeValueContext(this._ctx, this.state);
		this.enterRule(_localctx, 36, TDLParser.RULE_attributeValue);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 212;
			this.valueList();
			this.state = 217;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TDLParser.T__1) {
				{
				{
				this.state = 213;
				this.match(TDLParser.T__1);
				this.state = 214;
				this.valueList();
				}
				}
				this.state = 219;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public valueList(): ValueListContext {
		let _localctx: ValueListContext = new ValueListContext(this._ctx, this.state);
		this.enterRule(_localctx, 38, TDLParser.RULE_valueList);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 222;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 20, this._ctx) ) {
			case 1:
				{
				this.state = 220;
				this.simpleValue();
				}
				break;

			case 2:
				{
				this.state = 221;
				this.keywordValue();
				}
				break;
			}
			this.state = 231;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TDLParser.T__7) {
				{
				{
				this.state = 224;
				this.match(TDLParser.T__7);
				this.state = 227;
				this._errHandler.sync(this);
				switch ( this.interpreter.adaptivePredict(this._input, 21, this._ctx) ) {
				case 1:
					{
					this.state = 225;
					this.simpleValue();
					}
					break;

				case 2:
					{
					this.state = 226;
					this.keywordValue();
					}
					break;
				}
				}
				}
				this.state = 233;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public keywordValue(): KeywordValueContext {
		let _localctx: KeywordValueContext = new KeywordValueContext(this._ctx, this.state);
		this.enterRule(_localctx, 40, TDLParser.RULE_keywordValue);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 234;
			_la = this._input.LA(1);
			if (!((((_la) & ~0x1F) === 0 && ((1 << _la) & ((1 << TDLParser.REPORT) | (1 << TDLParser.COLLECTION) | (1 << TDLParser.FORM) | (1 << TDLParser.PART) | (1 << TDLParser.LINE) | (1 << TDLParser.FIELD) | (1 << TDLParser.SYSTEM) | (1 << TDLParser.MENU) | (1 << TDLParser.BUTTON))) !== 0))) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public simpleValue(): SimpleValueContext {
		let _localctx: SimpleValueContext = new SimpleValueContext(this._ctx, this.state);
		this.enterRule(_localctx, 42, TDLParser.RULE_simpleValue);
		try {
			this.state = 254;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 23, this._ctx) ) {
			case 1:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 236;
				this.match(TDLParser.DOUBLEAT);
				this.state = 237;
				this.simpleValue();
				}
				break;

			case 2:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 238;
				this.match(TDLParser.StringLiteral);
				}
				break;

			case 3:
				this.enterOuterAlt(_localctx, 3);
				{
				this.state = 239;
				this.expr();
				}
				break;

			case 4:
				this.enterOuterAlt(_localctx, 4);
				{
				this.state = 240;
				this.methodCall();
				}
				break;

			case 5:
				this.enterOuterAlt(_localctx, 5);
				{
				this.state = 241;
				this.functionCall();
				}
				break;

			case 6:
				this.enterOuterAlt(_localctx, 6);
				{
				this.state = 242;
				this.variableReference();
				}
				break;

			case 7:
				this.enterOuterAlt(_localctx, 7);
				{
				this.state = 243;
				this.typeLiteral();
				}
				break;

			case 8:
				this.enterOuterAlt(_localctx, 8);
				{
				this.state = 244;
				this.match(TDLParser.Identifier);
				}
				break;

			case 9:
				this.enterOuterAlt(_localctx, 9);
				{
				this.state = 245;
				this.match(TDLParser.FORM);
				}
				break;

			case 10:
				this.enterOuterAlt(_localctx, 10);
				{
				this.state = 246;
				this.match(TDLParser.PART);
				}
				break;

			case 11:
				this.enterOuterAlt(_localctx, 11);
				{
				this.state = 247;
				this.match(TDLParser.LINE);
				}
				break;

			case 12:
				this.enterOuterAlt(_localctx, 12);
				{
				this.state = 248;
				this.match(TDLParser.FIELD);
				}
				break;

			case 13:
				this.enterOuterAlt(_localctx, 13);
				{
				this.state = 249;
				this.match(TDLParser.BUTTON);
				}
				break;

			case 14:
				this.enterOuterAlt(_localctx, 14);
				{
				this.state = 250;
				this.match(TDLParser.MENU);
				}
				break;

			case 15:
				this.enterOuterAlt(_localctx, 15);
				{
				this.state = 251;
				this.match(TDLParser.REPORT);
				}
				break;

			case 16:
				this.enterOuterAlt(_localctx, 16);
				{
				this.state = 252;
				this.match(TDLParser.COLLECTION);
				}
				break;

			case 17:
				this.enterOuterAlt(_localctx, 17);
				{
				this.state = 253;
				this.match(TDLParser.SYSTEM);
				}
				break;
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public typeLiteral(): TypeLiteralContext {
		let _localctx: TypeLiteralContext = new TypeLiteralContext(this._ctx, this.state);
		this.enterRule(_localctx, 44, TDLParser.RULE_typeLiteral);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 256;
			_la = this._input.LA(1);
			if (!(((((_la - 43)) & ~0x1F) === 0 && ((1 << (_la - 43)) & ((1 << (TDLParser.TYPE_NUMBER - 43)) | (1 << (TDLParser.TYPE_STRING - 43)) | (1 << (TDLParser.TYPE_DATE - 43)) | (1 << (TDLParser.TYPE_LOGICAL - 43)))) !== 0))) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public preprocessor(): PreprocessorContext {
		let _localctx: PreprocessorContext = new PreprocessorContext(this._ctx, this.state);
		this.enterRule(_localctx, 46, TDLParser.RULE_preprocessor);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 258;
			this.match(TDLParser.LT);
			this.state = 259;
			this.preprocessorType();
			this.state = 260;
			this.match(TDLParser.T__1);
			this.state = 261;
			this.preprocessorValue();
			this.state = 262;
			this.match(TDLParser.GT);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public preprocessorType(): PreprocessorTypeContext {
		let _localctx: PreprocessorTypeContext = new PreprocessorTypeContext(this._ctx, this.state);
		this.enterRule(_localctx, 48, TDLParser.RULE_preprocessorType);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 264;
			_la = this._input.LA(1);
			if (!(((((_la - 32)) & ~0x1F) === 0 && ((1 << (_la - 32)) & ((1 << (TDLParser.DEFTYPE - 32)) | (1 << (TDLParser.INUSE - 32)) | (1 << (TDLParser.CAPSULIZE - 32)) | (1 << (TDLParser.BASEGROUP - 32)) | (1 << (TDLParser.TDL_FLAG - 32)))) !== 0))) {
			this._errHandler.recoverInline(this);
			} else {
				if (this._input.LA(1) === Token.EOF) {
					this.matchedEOF = true;
				}

				this._errHandler.reportMatch(this);
				this.consume();
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public preprocessorValue(): PreprocessorValueContext {
		let _localctx: PreprocessorValueContext = new PreprocessorValueContext(this._ctx, this.state);
		this.enterRule(_localctx, 50, TDLParser.RULE_preprocessorValue);
		try {
			this.state = 269;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 24, this._ctx) ) {
			case 1:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 266;
				this.match(TDLParser.Identifier);
				}
				break;

			case 2:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 267;
				this.identifierList();
				}
				break;

			case 3:
				this.enterOuterAlt(_localctx, 3);
				{
				this.state = 268;
				this.expr();
				}
				break;
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public identifierList(): IdentifierListContext {
		let _localctx: IdentifierListContext = new IdentifierListContext(this._ctx, this.state);
		this.enterRule(_localctx, 52, TDLParser.RULE_identifierList);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 271;
			this.match(TDLParser.Identifier);
			this.state = 276;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TDLParser.T__7) {
				{
				{
				this.state = 272;
				this.match(TDLParser.T__7);
				this.state = 273;
				this.match(TDLParser.Identifier);
				}
				}
				this.state = 278;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public expr(): ExprContext {
		let _localctx: ExprContext = new ExprContext(this._ctx, this.state);
		this.enterRule(_localctx, 54, TDLParser.RULE_expr);
		try {
			this.state = 281;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TDLParser.IF:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 279;
				this.ifThenElseExpr();
				}
				break;
			case TDLParser.T__3:
			case TDLParser.T__5:
			case TDLParser.T__8:
			case TDLParser.T__10:
			case TDLParser.T__11:
			case TDLParser.T__12:
			case TDLParser.TRUE:
			case TDLParser.FALSE:
			case TDLParser.NULL:
			case TDLParser.TYPE_NUMBER:
			case TDLParser.TYPE_STRING:
			case TDLParser.TYPE_DATE:
			case TDLParser.TYPE_LOGICAL:
			case TDLParser.Plus:
			case TDLParser.Minus:
			case TDLParser.StringLiteral:
			case TDLParser.NumberLiteral:
			case TDLParser.Identifier:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 280;
				this.term900();
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public ifThenElseExpr(): IfThenElseExprContext {
		let _localctx: IfThenElseExprContext = new IfThenElseExprContext(this._ctx, this.state);
		this.enterRule(_localctx, 56, TDLParser.RULE_ifThenElseExpr);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 283;
			this.match(TDLParser.IF);
			this.state = 284;
			this.expr();
			this.state = 285;
			this.match(TDLParser.THEN);
			this.state = 286;
			this.expr();
			this.state = 287;
			this.match(TDLParser.ELSE);
			this.state = 288;
			this.expr();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public term900(): Term900Context {
		let _localctx: Term900Context = new Term900Context(this._ctx, this.state);
		this.enterRule(_localctx, 58, TDLParser.RULE_term900);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 290;
			this.term700();
			this.state = 295;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TDLParser.And || _la === TDLParser.Or) {
				{
				{
				this.state = 291;
				_la = this._input.LA(1);
				if (!(_la === TDLParser.And || _la === TDLParser.Or)) {
				this._errHandler.recoverInline(this);
				} else {
					if (this._input.LA(1) === Token.EOF) {
						this.matchedEOF = true;
					}

					this._errHandler.reportMatch(this);
					this.consume();
				}
				this.state = 292;
				this.term700();
				}
				}
				this.state = 297;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public term700(): Term700Context {
		let _localctx: Term700Context = new Term700Context(this._ctx, this.state);
		this.enterRule(_localctx, 60, TDLParser.RULE_term700);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 299;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la === TDLParser.T__5) {
				{
				this.state = 298;
				this.match(TDLParser.T__5);
				}
			}

			this.state = 301;
			this.term600();
			this.state = 317;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (((((_la - 53)) & ~0x1F) === 0 && ((1 << (_la - 53)) & ((1 << (TDLParser.Percent - 53)) | (1 << (TDLParser.IsNull - 53)) | (1 << (TDLParser.IsNotNull - 53)) | (1 << (TDLParser.IsBetween - 53)) | (1 << (TDLParser.IsNotBetween - 53)))) !== 0)) {
				{
				this.state = 315;
				this._errHandler.sync(this);
				switch (this._input.LA(1)) {
				case TDLParser.IsNull:
					{
					this.state = 302;
					this.match(TDLParser.IsNull);
					}
					break;
				case TDLParser.IsNotNull:
					{
					this.state = 303;
					this.match(TDLParser.IsNotNull);
					}
					break;
				case TDLParser.Percent:
					{
					this.state = 304;
					this.match(TDLParser.Percent);
					}
					break;
				case TDLParser.IsBetween:
					{
					this.state = 305;
					this.match(TDLParser.IsBetween);
					this.state = 306;
					this.term500();
					this.state = 307;
					this.match(TDLParser.And);
					this.state = 308;
					this.term500();
					}
					break;
				case TDLParser.IsNotBetween:
					{
					this.state = 310;
					this.match(TDLParser.IsNotBetween);
					this.state = 311;
					this.term500();
					this.state = 312;
					this.match(TDLParser.And);
					this.state = 313;
					this.term500();
					}
					break;
				default:
					throw new NoViableAltException(this);
				}
				}
				this.state = 319;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public term600(): Term600Context {
		let _localctx: Term600Context = new Term600Context(this._ctx, this.state);
		this.enterRule(_localctx, 62, TDLParser.RULE_term600);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 320;
			this.term500();
			this.state = 355;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (((((_la - 54)) & ~0x1F) === 0 && ((1 << (_la - 54)) & ((1 << (TDLParser.Equal - 54)) | (1 << (TDLParser.NotEqual - 54)) | (1 << (TDLParser.NotLesser - 54)) | (1 << (TDLParser.NotGreater - 54)) | (1 << (TDLParser.Lesser - 54)) | (1 << (TDLParser.Greater - 54)) | (1 << (TDLParser.Like - 54)) | (1 << (TDLParser.NotLike - 54)) | (1 << (TDLParser.Containing - 54)) | (1 << (TDLParser.NotContaining - 54)) | (1 << (TDLParser.Starting - 54)) | (1 << (TDLParser.NotStarting - 54)) | (1 << (TDLParser.Ending - 54)) | (1 << (TDLParser.NotEnding - 54)) | (1 << (TDLParser.IsInList - 54)) | (1 << (TDLParser.IsNotInList - 54)))) !== 0)) {
				{
				this.state = 353;
				this._errHandler.sync(this);
				switch (this._input.LA(1)) {
				case TDLParser.Like:
					{
					this.state = 321;
					this.match(TDLParser.Like);
					this.state = 322;
					this.term500();
					}
					break;
				case TDLParser.NotLike:
					{
					this.state = 323;
					this.match(TDLParser.NotLike);
					this.state = 324;
					this.term500();
					}
					break;
				case TDLParser.Containing:
					{
					this.state = 325;
					this.match(TDLParser.Containing);
					this.state = 326;
					this.term500();
					}
					break;
				case TDLParser.NotContaining:
					{
					this.state = 327;
					this.match(TDLParser.NotContaining);
					this.state = 328;
					this.term500();
					}
					break;
				case TDLParser.Starting:
					{
					this.state = 329;
					this.match(TDLParser.Starting);
					this.state = 330;
					this.term500();
					}
					break;
				case TDLParser.NotStarting:
					{
					this.state = 331;
					this.match(TDLParser.NotStarting);
					this.state = 332;
					this.term500();
					}
					break;
				case TDLParser.Ending:
					{
					this.state = 333;
					this.match(TDLParser.Ending);
					this.state = 334;
					this.term500();
					}
					break;
				case TDLParser.NotEnding:
					{
					this.state = 335;
					this.match(TDLParser.NotEnding);
					this.state = 336;
					this.term500();
					}
					break;
				case TDLParser.Lesser:
					{
					this.state = 337;
					this.match(TDLParser.Lesser);
					this.state = 338;
					this.term500();
					}
					break;
				case TDLParser.Greater:
					{
					this.state = 339;
					this.match(TDLParser.Greater);
					this.state = 340;
					this.term500();
					}
					break;
				case TDLParser.NotLesser:
					{
					this.state = 341;
					this.match(TDLParser.NotLesser);
					this.state = 342;
					this.term500();
					}
					break;
				case TDLParser.NotGreater:
					{
					this.state = 343;
					this.match(TDLParser.NotGreater);
					this.state = 344;
					this.term500();
					}
					break;
				case TDLParser.Equal:
					{
					this.state = 345;
					this.match(TDLParser.Equal);
					this.state = 346;
					this.term500();
					}
					break;
				case TDLParser.NotEqual:
					{
					this.state = 347;
					this.match(TDLParser.NotEqual);
					this.state = 348;
					this.term500();
					}
					break;
				case TDLParser.IsInList:
					{
					this.state = 349;
					this.match(TDLParser.IsInList);
					this.state = 350;
					this.argument();
					}
					break;
				case TDLParser.IsNotInList:
					{
					this.state = 351;
					this.match(TDLParser.IsNotInList);
					this.state = 352;
					this.argument();
					}
					break;
				default:
					throw new NoViableAltException(this);
				}
				}
				this.state = 357;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public term500(): Term500Context {
		let _localctx: Term500Context = new Term500Context(this._ctx, this.state);
		this.enterRule(_localctx, 64, TDLParser.RULE_term500);
		let _la: number;
		try {
			let _alt: number;
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 358;
			this.term400();
			this.state = 363;
			this._errHandler.sync(this);
			_alt = this.interpreter.adaptivePredict(this._input, 33, this._ctx);
			while (_alt !== 2 && _alt !== ATN.INVALID_ALT_NUMBER) {
				if (_alt === 1) {
					{
					{
					this.state = 359;
					_la = this._input.LA(1);
					if (!(_la === TDLParser.Plus || _la === TDLParser.Minus)) {
					this._errHandler.recoverInline(this);
					} else {
						if (this._input.LA(1) === Token.EOF) {
							this.matchedEOF = true;
						}

						this._errHandler.reportMatch(this);
						this.consume();
					}
					this.state = 360;
					this.term400();
					}
					}
				}
				this.state = 365;
				this._errHandler.sync(this);
				_alt = this.interpreter.adaptivePredict(this._input, 33, this._ctx);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public term400(): Term400Context {
		let _localctx: Term400Context = new Term400Context(this._ctx, this.state);
		this.enterRule(_localctx, 66, TDLParser.RULE_term400);
		let _la: number;
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 366;
			this.term200();
			this.state = 371;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la === TDLParser.Mult || _la === TDLParser.Divide) {
				{
				{
				this.state = 367;
				_la = this._input.LA(1);
				if (!(_la === TDLParser.Mult || _la === TDLParser.Divide)) {
				this._errHandler.recoverInline(this);
				} else {
					if (this._input.LA(1) === Token.EOF) {
						this.matchedEOF = true;
					}

					this._errHandler.reportMatch(this);
					this.consume();
				}
				this.state = 368;
				this.term200();
				}
				}
				this.state = 373;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public term200(): Term200Context {
		let _localctx: Term200Context = new Term200Context(this._ctx, this.state);
		this.enterRule(_localctx, 68, TDLParser.RULE_term200);
		try {
			this.state = 379;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TDLParser.T__3:
			case TDLParser.T__8:
			case TDLParser.T__10:
			case TDLParser.T__11:
			case TDLParser.T__12:
			case TDLParser.TRUE:
			case TDLParser.FALSE:
			case TDLParser.NULL:
			case TDLParser.TYPE_NUMBER:
			case TDLParser.TYPE_STRING:
			case TDLParser.TYPE_DATE:
			case TDLParser.TYPE_LOGICAL:
			case TDLParser.StringLiteral:
			case TDLParser.NumberLiteral:
			case TDLParser.Identifier:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 374;
				this.termarg();
				}
				break;
			case TDLParser.Plus:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 375;
				this.match(TDLParser.Plus);
				this.state = 376;
				this.termarg();
				}
				break;
			case TDLParser.Minus:
				this.enterOuterAlt(_localctx, 3);
				{
				this.state = 377;
				this.match(TDLParser.Minus);
				this.state = 378;
				this.term200();
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public termarg(): TermargContext {
		let _localctx: TermargContext = new TermargContext(this._ctx, this.state);
		this.enterRule(_localctx, 70, TDLParser.RULE_termarg);
		try {
			this.state = 386;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TDLParser.T__3:
			case TDLParser.T__10:
			case TDLParser.T__11:
			case TDLParser.T__12:
			case TDLParser.TRUE:
			case TDLParser.FALSE:
			case TDLParser.NULL:
			case TDLParser.TYPE_NUMBER:
			case TDLParser.TYPE_STRING:
			case TDLParser.TYPE_DATE:
			case TDLParser.TYPE_LOGICAL:
			case TDLParser.StringLiteral:
			case TDLParser.NumberLiteral:
			case TDLParser.Identifier:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 381;
				this.argument();
				}
				break;
			case TDLParser.T__8:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 382;
				this.match(TDLParser.T__8);
				this.state = 383;
				this.expr();
				this.state = 384;
				this.match(TDLParser.T__9);
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public argument(): ArgumentContext {
		let _localctx: ArgumentContext = new ArgumentContext(this._ctx, this.state);
		this.enterRule(_localctx, 72, TDLParser.RULE_argument);
		try {
			this.state = 398;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TDLParser.NumberLiteral:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 388;
				this.match(TDLParser.NumberLiteral);
				}
				break;
			case TDLParser.StringLiteral:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 389;
				this.match(TDLParser.StringLiteral);
				}
				break;
			case TDLParser.T__11:
				this.enterOuterAlt(_localctx, 3);
				{
				this.state = 390;
				this.methodCall();
				}
				break;
			case TDLParser.T__12:
				this.enterOuterAlt(_localctx, 4);
				{
				this.state = 391;
				this.functionCall();
				}
				break;
			case TDLParser.T__3:
			case TDLParser.T__10:
				this.enterOuterAlt(_localctx, 5);
				{
				this.state = 392;
				this.variableReference();
				}
				break;
			case TDLParser.Identifier:
				this.enterOuterAlt(_localctx, 6);
				{
				this.state = 393;
				this.match(TDLParser.Identifier);
				}
				break;
			case TDLParser.TRUE:
				this.enterOuterAlt(_localctx, 7);
				{
				this.state = 394;
				this.match(TDLParser.TRUE);
				}
				break;
			case TDLParser.FALSE:
				this.enterOuterAlt(_localctx, 8);
				{
				this.state = 395;
				this.match(TDLParser.FALSE);
				}
				break;
			case TDLParser.NULL:
				this.enterOuterAlt(_localctx, 9);
				{
				this.state = 396;
				this.match(TDLParser.NULL);
				}
				break;
			case TDLParser.TYPE_NUMBER:
			case TDLParser.TYPE_STRING:
			case TDLParser.TYPE_DATE:
			case TDLParser.TYPE_LOGICAL:
				this.enterOuterAlt(_localctx, 10);
				{
				this.state = 397;
				this.typeLiteral();
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public variableReference(): VariableReferenceContext {
		let _localctx: VariableReferenceContext = new VariableReferenceContext(this._ctx, this.state);
		this.enterRule(_localctx, 74, TDLParser.RULE_variableReference);
		try {
			this.state = 404;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case TDLParser.T__10:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 400;
				this.match(TDLParser.T__10);
				this.state = 401;
				this.match(TDLParser.Identifier);
				}
				break;
			case TDLParser.T__3:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 402;
				this.match(TDLParser.T__3);
				this.state = 403;
				this.match(TDLParser.Identifier);
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public methodCall(): MethodCallContext {
		let _localctx: MethodCallContext = new MethodCallContext(this._ctx, this.state);
		this.enterRule(_localctx, 76, TDLParser.RULE_methodCall);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 406;
			this.match(TDLParser.T__11);
			this.state = 407;
			this.objMethodSpec();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public objMethodSpec(): ObjMethodSpecContext {
		let _localctx: ObjMethodSpecContext = new ObjMethodSpecContext(this._ctx, this.state);
		this.enterRule(_localctx, 78, TDLParser.RULE_objMethodSpec);
		try {
			let _alt: number;
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 409;
			this.objPath();
			this.state = 414;
			this._errHandler.sync(this);
			_alt = this.interpreter.adaptivePredict(this._input, 39, this._ctx);
			while (_alt !== 2 && _alt !== ATN.INVALID_ALT_NUMBER) {
				if (_alt === 1) {
					{
					{
					this.state = 410;
					this.match(TDLParser.T__1);
					this.state = 411;
					this.objPath();
					}
					}
				}
				this.state = 416;
				this._errHandler.sync(this);
				_alt = this.interpreter.adaptivePredict(this._input, 39, this._ctx);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public objPath(): ObjPathContext {
		let _localctx: ObjPathContext = new ObjPathContext(this._ctx, this.state);
		this.enterRule(_localctx, 80, TDLParser.RULE_objPath);
		try {
			this.state = 423;
			this._errHandler.sync(this);
			switch ( this.interpreter.adaptivePredict(this._input, 40, this._ctx) ) {
			case 1:
				this.enterOuterAlt(_localctx, 1);
				{
				this.state = 417;
				this.match(TDLParser.Identifier);
				}
				break;

			case 2:
				this.enterOuterAlt(_localctx, 2);
				{
				this.state = 418;
				this.match(TDLParser.Identifier);
				this.state = 419;
				this.match(TDLParser.T__0);
				this.state = 420;
				this.expr();
				this.state = 421;
				this.match(TDLParser.T__2);
				}
				break;
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}
	// @RuleVersion(0)
	public functionCall(): FunctionCallContext {
		let _localctx: FunctionCallContext = new FunctionCallContext(this._ctx, this.state);
		this.enterRule(_localctx, 82, TDLParser.RULE_functionCall);
		try {
			this.enterOuterAlt(_localctx, 1);
			{
			this.state = 425;
			this.match(TDLParser.T__12);
			this.state = 426;
			this.match(TDLParser.Identifier);
			this.state = 427;
			this.match(TDLParser.T__1);
			this.state = 428;
			this.match(TDLParser.StringLiteral);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				_localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return _localctx;
	}

	public static readonly _serializedATN: string =
		"\x03\uC91D\uCABA\u058D\uAFBA\u4F53\u0607\uEA8B\uC241\x03P\u01B1\x04\x02" +
		"\t\x02\x04\x03\t\x03\x04\x04\t\x04\x04\x05\t\x05\x04\x06\t\x06\x04\x07" +
		"\t\x07\x04\b\t\b\x04\t\t\t\x04\n\t\n\x04\v\t\v\x04\f\t\f\x04\r\t\r\x04" +
		"\x0E\t\x0E\x04\x0F\t\x0F\x04\x10\t\x10\x04\x11\t\x11\x04\x12\t\x12\x04" +
		"\x13\t\x13\x04\x14\t\x14\x04\x15\t\x15\x04\x16\t\x16\x04\x17\t\x17\x04" +
		"\x18\t\x18\x04\x19\t\x19\x04\x1A\t\x1A\x04\x1B\t\x1B\x04\x1C\t\x1C\x04" +
		"\x1D\t\x1D\x04\x1E\t\x1E\x04\x1F\t\x1F\x04 \t \x04!\t!\x04\"\t\"\x04#" +
		"\t#\x04$\t$\x04%\t%\x04&\t&\x04\'\t\'\x04(\t(\x04)\t)\x04*\t*\x04+\t+" +
		"\x03\x02\x03\x02\x03\x02\x03\x02\x03\x02\x03\x02\x07\x02]\n\x02\f\x02" +
		"\x0E\x02`\v\x02\x03\x02\x03\x02\x03\x03\x03\x03\x05\x03f\n\x03\x03\x03" +
		"\x03\x03\x06\x03j\n\x03\r\x03\x0E\x03k\x05\x03n\n\x03\x03\x03\x03\x03" +
		"\x03\x04\x03\x04\x05\x04t\n\x04\x03\x05\x03\x05\x03\x05\x03\x05\x03\x05" +
		"\x03\x05\x03\x05\x05\x05}\n\x05\x03\x06\x07\x06\x80\n\x06\f\x06\x0E\x06" +
		"\x83\v\x06\x03\x07\x03\x07\x03\b\x03\b\x03\t\x03\t\x07\t\x8B\n\t\f\t\x0E" +
		"\t\x8E\v\t\x03\n\x03\n\x03\n\x03\n\x03\v\x03\v\x03\v\x03\v\x03\v\x03\v" +
		"\x05\v\x9A\n\v\x03\f\x03\f\x03\r\x06\r\x9F\n\r\r\r\x0E\r\xA0\x03\r\x06" +
		"\r\xA4\n\r\r\r\x0E\r\xA5\x05\r\xA8\n\r\x03\x0E\x03\x0E\x03\x0E\x03\x0E" +
		"\x03\x0E\x07\x0E\xAF\n\x0E\f\x0E\x0E\x0E\xB2\v\x0E\x03\x0F\x03\x0F\x03" +
		"\x10\x03\x10\x03\x10\x03\x10\x03\x11\x03\x11\x03\x11\x03\x11\x05\x11\xBE" +
		"\n\x11\x03\x11\x03\x11\x03\x11\x03\x11\x03\x11\x05\x11\xC5\n\x11\x05\x11" +
		"\xC7\n\x11\x03\x12\x03\x12\x03\x12\x03\x12\x03\x13\x03\x13\x07\x13\xCF" +
		"\n\x13\f\x13\x0E\x13\xD2\v\x13\x03\x13\x05\x13\xD5\n\x13\x03\x14\x03\x14" +
		"\x03\x14\x07\x14\xDA\n\x14\f\x14\x0E\x14\xDD\v\x14\x03\x15\x03\x15\x05" +
		"\x15\xE1\n\x15\x03\x15\x03\x15\x03\x15\x05\x15\xE6\n\x15\x07\x15\xE8\n" +
		"\x15\f\x15\x0E\x15\xEB\v\x15\x03\x16\x03\x16\x03\x17\x03\x17\x03\x17\x03" +
		"\x17\x03\x17\x03\x17\x03\x17\x03\x17\x03\x17\x03\x17\x03\x17\x03\x17\x03" +
		"\x17\x03\x17\x03\x17\x03\x17\x03\x17\x03\x17\x05\x17\u0101\n\x17\x03\x18" +
		"\x03\x18\x03\x19\x03\x19\x03\x19\x03\x19\x03\x19\x03\x19\x03\x1A\x03\x1A" +
		"\x03\x1B\x03\x1B\x03\x1B\x05\x1B\u0110\n\x1B\x03\x1C\x03\x1C\x03\x1C\x07" +
		"\x1C\u0115\n\x1C\f\x1C\x0E\x1C\u0118\v\x1C\x03\x1D\x03\x1D\x05\x1D\u011C" +
		"\n\x1D\x03\x1E\x03\x1E\x03\x1E\x03\x1E\x03\x1E\x03\x1E\x03\x1E\x03\x1F" +
		"\x03\x1F\x03\x1F\x07\x1F\u0128\n\x1F\f\x1F\x0E\x1F\u012B\v\x1F\x03 \x05" +
		" \u012E\n \x03 \x03 \x03 \x03 \x03 \x03 \x03 \x03 \x03 \x03 \x03 \x03" +
		" \x03 \x03 \x07 \u013E\n \f \x0E \u0141\v \x03!\x03!\x03!\x03!\x03!\x03" +
		"!\x03!\x03!\x03!\x03!\x03!\x03!\x03!\x03!\x03!\x03!\x03!\x03!\x03!\x03" +
		"!\x03!\x03!\x03!\x03!\x03!\x03!\x03!\x03!\x03!\x03!\x03!\x03!\x03!\x07" +
		"!\u0164\n!\f!\x0E!\u0167\v!\x03\"\x03\"\x03\"\x07\"\u016C\n\"\f\"\x0E" +
		"\"\u016F\v\"\x03#\x03#\x03#\x07#\u0174\n#\f#\x0E#\u0177\v#\x03$\x03$\x03" +
		"$\x03$\x03$\x05$\u017E\n$\x03%\x03%\x03%\x03%\x03%\x05%\u0185\n%\x03&" +
		"\x03&\x03&\x03&\x03&\x03&\x03&\x03&\x03&\x03&\x05&\u0191\n&\x03\'\x03" +
		"\'\x03\'\x03\'\x05\'\u0197\n\'\x03(\x03(\x03(\x03)\x03)\x03)\x07)\u019F" +
		"\n)\f)\x0E)\u01A2\v)\x03*\x03*\x03*\x03*\x03*\x03*\x05*\u01AA\n*\x03+" +
		"\x03+\x03+\x03+\x03+\x03+\x02\x02\x02,\x02\x02\x04\x02\x06\x02\b\x02\n" +
		"\x02\f\x02\x0E\x02\x10\x02\x12\x02\x14\x02\x16\x02\x18\x02\x1A\x02\x1C" +
		"\x02\x1E\x02 \x02\"\x02$\x02&\x02(\x02*\x02,\x02.\x020\x022\x024\x026" +
		"\x028\x02:\x02<\x02>\x02@\x02B\x02D\x02F\x02H\x02J\x02L\x02N\x02P\x02" +
		"R\x02T\x02\x02\f\x04\x02\x14\x1CNN\x05\x02\x06\t\x10\x1055\x03\x02\x14" +
		"\x1C\x03\x02\x1D!\x03\x02-0\x05\x02\x14\x1C  NN\x03\x02\"&\x03\x0212\x03" +
		"\x0234\x03\x0256\x02\u01DD\x02^\x03\x02\x02\x02\x04c\x03\x02\x02\x02\x06" +
		"q\x03\x02\x02\x02\bu\x03\x02\x02\x02\n\x81\x03\x02\x02\x02\f\x84\x03\x02" +
		"\x02\x02\x0E\x86\x03\x02\x02\x02\x10\x88\x03\x02\x02\x02\x12\x8F\x03\x02" +
		"\x02\x02\x14\x93\x03\x02\x02\x02\x16\x9B\x03\x02\x02\x02\x18\xA7\x03\x02" +
		"\x02\x02\x1A\xA9\x03\x02\x02\x02\x1C\xB3\x03\x02\x02\x02\x1E\xB5\x03\x02" +
		"\x02\x02 \xC6\x03\x02\x02\x02\"\xC8\x03\x02\x02\x02$\xD4\x03\x02\x02\x02" +
		"&\xD6\x03\x02\x02\x02(\xE0\x03\x02\x02\x02*\xEC\x03\x02\x02\x02,\u0100" +
		"\x03\x02\x02\x02.\u0102\x03\x02\x02\x020\u0104\x03\x02\x02\x022\u010A" +
		"\x03\x02\x02\x024\u010F\x03\x02\x02\x026\u0111\x03\x02\x02\x028\u011B" +
		"\x03\x02\x02\x02:\u011D\x03\x02\x02\x02<\u0124\x03\x02\x02\x02>\u012D" +
		"\x03\x02\x02\x02@\u0142\x03\x02\x02\x02B\u0168\x03\x02\x02\x02D\u0170" +
		"\x03\x02\x02\x02F\u017D\x03\x02\x02\x02H\u0184\x03\x02\x02\x02J\u0190" +
		"\x03\x02\x02\x02L\u0196\x03\x02\x02\x02N\u0198\x03\x02\x02\x02P\u019B" +
		"\x03\x02\x02\x02R\u01A9\x03\x02\x02\x02T\u01AB\x03\x02\x02\x02V]\x050" +
		"\x19\x02W]\x05\b\x05\x02X]\x05\x14\v\x02Y]\x05 \x11\x02Z]\x05\x04\x03" +
		"\x02[]\x05\x06\x04\x02\\V\x03\x02\x02\x02\\W\x03\x02\x02\x02\\X\x03\x02" +
		"\x02\x02\\Y\x03\x02\x02\x02\\Z\x03\x02\x02\x02\\[\x03\x02\x02\x02]`\x03" +
		"\x02\x02\x02^\\\x03\x02\x02\x02^_\x03\x02\x02\x02_a\x03\x02\x02\x02`^" +
		"\x03\x02\x02\x02ab\x07\x02\x02\x03b\x03\x03\x02\x02\x02ce\x07\x03\x02" +
		"\x02df\t\x02\x02\x02ed\x03\x02\x02\x02ef\x03\x02\x02\x02fm\x03\x02\x02" +
		"\x02gi\x07\x04\x02\x02hj\x05,\x17\x02ih\x03\x02\x02\x02jk\x03\x02\x02" +
		"\x02ki\x03\x02\x02\x02kl\x03\x02\x02\x02ln\x03\x02\x02\x02mg\x03\x02\x02" +
		"\x02mn\x03\x02\x02\x02no\x03\x02\x02\x02op\x07\x05\x02\x02p\x05\x03\x02" +
		"\x02\x02qs\t\x02\x02\x02rt\x05\x04\x03\x02sr\x03\x02\x02\x02st\x03\x02" +
		"\x02\x02t\x07\x03\x02\x02\x02uv\x07\x03\x02\x02vw\x05\n\x06\x02wx\x05" +
		"\x0E\b\x02xy\x07\x04\x02\x02yz\x05\x10\t\x02z|\x07\x05\x02\x02{}\x05\x12" +
		"\n\x02|{\x03\x02\x02\x02|}\x03\x02\x02\x02}\t\x03\x02\x02\x02~\x80\x05" +
		"\f\x07\x02\x7F~\x03\x02\x02\x02\x80\x83\x03\x02\x02\x02\x81\x7F\x03\x02" +
		"\x02\x02\x81\x82\x03\x02\x02\x02\x82\v\x03\x02\x02\x02\x83\x81\x03\x02" +
		"\x02\x02\x84\x85\t\x03\x02\x02\x85\r\x03\x02\x02\x02\x86\x87\t\x04\x02" +
		"\x02\x87\x0F\x03\x02\x02\x02\x88\x8C\x07N\x02\x02\x89\x8B\x07N\x02\x02" +
		"\x8A\x89\x03\x02\x02\x02\x8B\x8E\x03\x02\x02\x02\x8C\x8A\x03\x02\x02\x02" +
		"\x8C\x8D\x03\x02\x02\x02\x8D\x11\x03\x02\x02\x02\x8E\x8C\x03\x02\x02\x02" +
		"\x8F\x90\x07\x12\x02\x02\x90\x91\x058\x1D\x02\x91\x92\x07\x13\x02\x02" +
		"\x92\x13\x03\x02\x02\x02\x93\x94\x07\x03\x02\x02\x94\x95\x07\x1A\x02\x02" +
		"\x95\x96\x07\x04\x02\x02\x96\x97\x05\x16\f\x02\x97\x99\x07\x05\x02\x02" +
		"\x98\x9A\x05\x18\r\x02\x99\x98\x03\x02\x02\x02\x99\x9A\x03\x02\x02\x02" +
		"\x9A\x15\x03\x02\x02\x02\x9B\x9C\t\x05\x02\x02\x9C\x17\x03\x02\x02\x02" +
		"\x9D\x9F\x05\x1A\x0E\x02\x9E\x9D\x03\x02\x02\x02\x9F\xA0\x03\x02\x02\x02" +
		"\xA0\x9E\x03\x02\x02\x02\xA0\xA1\x03\x02\x02\x02\xA1\xA8\x03\x02\x02\x02" +
		"\xA2\xA4\x05\x1E\x10\x02\xA3\xA2\x03\x02\x02\x02\xA4\xA5\x03\x02\x02\x02" +
		"\xA5\xA3\x03\x02\x02\x02\xA5\xA6\x03\x02\x02\x02\xA6\xA8\x03\x02\x02\x02" +
		"\xA7\x9E\x03\x02\x02\x02\xA7\xA3\x03\x02\x02\x02\xA8\x19\x03\x02\x02\x02" +
		"\xA9\xAA\x07N\x02\x02\xAA\xAB\x07\x04\x02\x02\xAB\xB0\x05\x1C\x0F\x02" +
		"\xAC\xAD\x07\n\x02\x02\xAD\xAF\x07N\x02\x02\xAE\xAC\x03\x02\x02\x02\xAF" +
		"\xB2\x03\x02\x02\x02\xB0\xAE\x03\x02\x02\x02\xB0\xB1\x03\x02\x02\x02\xB1" +
		"\x1B\x03\x02\x02\x02\xB2\xB0\x03\x02\x02\x02\xB3\xB4\t\x06\x02\x02\xB4" +
		"\x1D\x03\x02\x02\x02\xB5\xB6\x07N\x02\x02\xB6\xB7\x07\x04\x02\x02\xB7" +
		"\xB8\x058\x1D\x02\xB8\x1F\x03\x02\x02\x02\xB9\xBA\x05$\x13\x02\xBA\xBB" +
		"\x07\x04\x02\x02\xBB\xBD\x05&\x14\x02\xBC\xBE\x05\"\x12\x02\xBD\xBC\x03" +
		"\x02\x02\x02\xBD\xBE\x03\x02\x02\x02\xBE\xC7\x03\x02\x02\x02\xBF\xC0\x05" +
		"$\x13\x02\xC0\xC1\x05*\x16\x02\xC1\xC2\x07\x04\x02\x02\xC2\xC4\x05&\x14" +
		"\x02\xC3\xC5\x05\"\x12\x02\xC4\xC3\x03\x02\x02\x02\xC4\xC5\x03\x02\x02" +
		"\x02\xC5\xC7\x03\x02\x02\x02\xC6\xB9\x03\x02\x02\x02\xC6\xBF\x03\x02\x02" +
		"\x02\xC7!\x03\x02\x02\x02\xC8\xC9\x073\x02\x02\xC9\xCA\x07\x11\x02\x02" +
		"\xCA\xCB\x05&\x14\x02\xCB#\x03\x02\x02\x02\xCC\xD0\t\x07\x02\x02\xCD\xCF" +
		"\x07N\x02\x02\xCE\xCD\x03\x02\x02\x02\xCF\xD2\x03\x02\x02\x02\xD0\xCE" +
		"\x03\x02\x02\x02\xD0\xD1\x03\x02\x02\x02\xD1\xD5\x03\x02\x02\x02\xD2\xD0" +
		"\x03\x02\x02\x02\xD3\xD5\x05N(\x02\xD4\xCC\x03\x02\x02\x02\xD4\xD3\x03" +
		"\x02\x02\x02\xD5%\x03\x02\x02\x02\xD6\xDB\x05(\x15\x02\xD7\xD8\x07\x04" +
		"\x02\x02\xD8\xDA\x05(\x15\x02\xD9\xD7\x03\x02\x02\x02\xDA\xDD\x03\x02" +
		"\x02\x02\xDB\xD9\x03\x02\x02\x02\xDB\xDC\x03\x02\x02\x02\xDC\'\x03\x02" +
		"\x02\x02\xDD\xDB\x03\x02\x02\x02\xDE\xE1\x05,\x17\x02\xDF\xE1\x05*\x16" +
		"\x02\xE0\xDE\x03\x02\x02\x02\xE0\xDF\x03\x02\x02\x02\xE1\xE9\x03\x02\x02" +
		"\x02\xE2\xE5\x07\n\x02\x02\xE3\xE6\x05,\x17\x02\xE4\xE6\x05*\x16\x02\xE5" +
		"\xE3\x03\x02\x02\x02\xE5\xE4\x03\x02\x02\x02\xE6\xE8\x03\x02\x02\x02\xE7" +
		"\xE2\x03\x02\x02\x02\xE8\xEB\x03\x02\x02\x02\xE9\xE7\x03\x02\x02\x02\xE9" +
		"\xEA\x03\x02\x02\x02\xEA)\x03\x02\x02\x02\xEB\xE9\x03\x02\x02\x02\xEC" +
		"\xED\t\x04\x02\x02\xED+\x03\x02\x02\x02\xEE\xEF\x07\x10\x02\x02\xEF\u0101" +
		"\x05,\x17\x02\xF0\u0101\x07L\x02\x02\xF1\u0101\x058\x1D\x02\xF2\u0101" +
		"\x05N(\x02\xF3\u0101\x05T+\x02\xF4\u0101\x05L\'\x02\xF5\u0101\x05.\x18" +
		"\x02\xF6\u0101\x07N\x02\x02\xF7\u0101\x07\x16\x02\x02\xF8\u0101\x07\x17" +
		"\x02\x02\xF9\u0101\x07\x18\x02\x02\xFA\u0101\x07\x19\x02\x02\xFB\u0101" +
		"\x07\x1C\x02\x02\xFC\u0101\x07\x1B\x02\x02\xFD\u0101\x07\x14\x02\x02\xFE" +
		"\u0101\x07\x15\x02\x02\xFF\u0101\x07\x1A\x02\x02\u0100\xEE\x03\x02\x02" +
		"\x02\u0100\xF0\x03\x02\x02\x02\u0100\xF1\x03\x02\x02\x02\u0100\xF2\x03" +
		"\x02\x02\x02\u0100\xF3\x03\x02\x02\x02\u0100\xF4\x03\x02\x02\x02\u0100" +
		"\xF5\x03\x02\x02\x02\u0100\xF6\x03\x02\x02\x02\u0100\xF7\x03\x02\x02\x02" +
		"\u0100\xF8\x03\x02\x02\x02\u0100\xF9\x03\x02\x02\x02\u0100\xFA\x03\x02" +
		"\x02\x02\u0100\xFB\x03\x02\x02\x02\u0100\xFC\x03\x02\x02\x02\u0100\xFD" +
		"\x03\x02\x02\x02\u0100\xFE\x03\x02\x02\x02\u0100\xFF\x03\x02\x02\x02\u0101" +
		"-\x03\x02\x02\x02\u0102\u0103\t\x06\x02\x02\u0103/\x03\x02\x02\x02\u0104" +
		"\u0105\x07\x12\x02\x02\u0105\u0106\x052\x1A\x02\u0106\u0107\x07\x04\x02" +
		"\x02\u0107\u0108\x054\x1B\x02\u0108\u0109\x07\x13\x02\x02\u01091\x03\x02" +
		"\x02\x02\u010A\u010B\t\b\x02\x02\u010B3\x03\x02\x02\x02\u010C\u0110\x07" +
		"N\x02\x02\u010D\u0110\x056\x1C\x02\u010E\u0110\x058\x1D\x02\u010F\u010C" +
		"\x03\x02\x02\x02\u010F\u010D\x03\x02\x02\x02\u010F\u010E\x03\x02\x02\x02" +
		"\u01105\x03\x02\x02\x02\u0111\u0116\x07N\x02\x02\u0112\u0113\x07\n\x02" +
		"\x02\u0113\u0115\x07N\x02\x02\u0114\u0112\x03\x02\x02\x02\u0115\u0118" +
		"\x03\x02\x02\x02\u0116\u0114\x03\x02\x02\x02\u0116\u0117\x03\x02\x02\x02" +
		"\u01177\x03\x02\x02\x02\u0118\u0116\x03\x02\x02\x02\u0119\u011C\x05:\x1E" +
		"\x02\u011A\u011C\x05<\x1F\x02\u011B\u0119\x03\x02\x02\x02\u011B\u011A" +
		"\x03\x02\x02\x02\u011C9\x03\x02\x02\x02\u011D\u011E\x07\'\x02\x02\u011E" +
		"\u011F\x058\x1D\x02\u011F\u0120\x07(\x02\x02\u0120\u0121\x058\x1D\x02" +
		"\u0121\u0122\x07)\x02\x02\u0122\u0123\x058\x1D\x02\u0123;\x03\x02\x02" +
		"\x02\u0124\u0129\x05> \x02\u0125\u0126\t\t\x02\x02\u0126\u0128\x05> \x02" +
		"\u0127\u0125\x03\x02\x02\x02\u0128\u012B\x03\x02\x02\x02\u0129\u0127\x03" +
		"\x02\x02\x02\u0129\u012A\x03\x02\x02\x02\u012A=\x03\x02\x02\x02\u012B" +
		"\u0129\x03\x02\x02\x02\u012C\u012E\x07\b\x02\x02\u012D\u012C\x03\x02\x02" +
		"\x02\u012D\u012E\x03\x02\x02\x02\u012E\u012F\x03\x02\x02\x02\u012F\u013F" +
		"\x05@!\x02\u0130\u013E\x07F\x02\x02\u0131\u013E\x07G\x02\x02\u0132\u013E" +
		"\x077\x02\x02\u0133\u0134\x07H\x02\x02\u0134\u0135\x05B\"\x02\u0135\u0136" +
		"\x071\x02\x02\u0136\u0137\x05B\"\x02\u0137\u013E\x03\x02\x02\x02\u0138" +
		"\u0139\x07I\x02\x02\u0139\u013A\x05B\"\x02\u013A\u013B\x071\x02\x02\u013B" +
		"\u013C\x05B\"\x02\u013C\u013E\x03\x02\x02\x02\u013D\u0130\x03\x02\x02" +
		"\x02\u013D\u0131\x03\x02\x02\x02\u013D\u0132\x03\x02\x02\x02\u013D\u0133" +
		"\x03\x02\x02\x02\u013D\u0138\x03\x02\x02\x02\u013E\u0141\x03\x02\x02\x02" +
		"\u013F\u013D\x03\x02\x02\x02\u013F\u0140\x03\x02\x02\x02\u0140?\x03\x02" +
		"\x02\x02\u0141\u013F\x03\x02\x02\x02\u0142\u0165\x05B\"\x02\u0143\u0144" +
		"\x07>\x02\x02\u0144\u0164\x05B\"\x02\u0145\u0146\x07?\x02\x02\u0146\u0164" +
		"\x05B\"\x02\u0147\u0148\x07@\x02\x02\u0148\u0164\x05B\"\x02\u0149\u014A" +
		"\x07A\x02\x02\u014A\u0164\x05B\"\x02\u014B\u014C\x07B\x02\x02\u014C\u0164" +
		"\x05B\"\x02\u014D\u014E\x07C\x02\x02\u014E\u0164\x05B\"\x02\u014F\u0150" +
		"\x07D\x02\x02\u0150\u0164\x05B\"\x02\u0151\u0152\x07E\x02\x02\u0152\u0164" +
		"\x05B\"\x02\u0153\u0154\x07<\x02\x02\u0154\u0164\x05B\"\x02\u0155\u0156" +
		"\x07=\x02\x02\u0156\u0164\x05B\"\x02\u0157\u0158\x07:\x02\x02\u0158\u0164" +
		"\x05B\"\x02\u0159\u015A\x07;\x02\x02\u015A\u0164\x05B\"\x02\u015B\u015C" +
		"\x078\x02\x02\u015C\u0164\x05B\"\x02\u015D\u015E\x079\x02\x02\u015E\u0164" +
		"\x05B\"\x02\u015F\u0160\x07J\x02\x02\u0160\u0164\x05J&\x02\u0161\u0162" +
		"\x07K\x02\x02\u0162\u0164\x05J&\x02\u0163\u0143\x03\x02\x02\x02\u0163" +
		"\u0145\x03\x02\x02\x02\u0163\u0147\x03\x02\x02\x02\u0163\u0149\x03\x02" +
		"\x02\x02\u0163\u014B\x03\x02\x02\x02\u0163\u014D\x03\x02\x02\x02\u0163" +
		"\u014F\x03\x02\x02\x02\u0163\u0151\x03\x02\x02\x02\u0163\u0153\x03\x02" +
		"\x02\x02\u0163\u0155\x03\x02\x02\x02\u0163\u0157\x03\x02\x02\x02\u0163" +
		"\u0159\x03\x02\x02\x02\u0163\u015B\x03\x02\x02\x02\u0163\u015D\x03\x02" +
		"\x02\x02\u0163\u015F\x03\x02\x02\x02\u0163\u0161\x03\x02\x02\x02\u0164" +
		"\u0167\x03\x02\x02\x02\u0165\u0163\x03\x02\x02\x02\u0165\u0166\x03\x02" +
		"\x02\x02\u0166A\x03\x02\x02\x02\u0167\u0165\x03\x02\x02\x02\u0168\u016D" +
		"\x05D#\x02\u0169\u016A\t\n\x02\x02\u016A\u016C\x05D#\x02\u016B\u0169\x03" +
		"\x02\x02\x02\u016C\u016F\x03\x02\x02\x02\u016D\u016B\x03\x02\x02\x02\u016D" +
		"\u016E\x03\x02\x02\x02\u016EC\x03\x02\x02\x02\u016F\u016D\x03\x02\x02" +
		"\x02\u0170\u0175\x05F$\x02\u0171\u0172\t\v\x02\x02\u0172\u0174\x05F$\x02" +
		"\u0173\u0171\x03\x02\x02\x02\u0174\u0177\x03\x02\x02\x02\u0175\u0173\x03" +
		"\x02\x02\x02\u0175\u0176\x03\x02\x02\x02\u0176E\x03\x02\x02\x02\u0177" +
		"\u0175\x03\x02\x02\x02\u0178\u017E\x05H%\x02\u0179\u017A\x073\x02\x02" +
		"\u017A\u017E\x05H%\x02\u017B\u017C\x074\x02\x02\u017C\u017E\x05F$\x02" +
		"\u017D\u0178\x03\x02\x02\x02\u017D\u0179\x03\x02\x02\x02\u017D\u017B\x03" +
		"\x02\x02\x02\u017EG\x03\x02\x02\x02\u017F\u0185\x05J&\x02\u0180\u0181" +
		"\x07\v\x02\x02\u0181\u0182\x058\x1D\x02\u0182\u0183\x07\f\x02\x02\u0183" +
		"\u0185\x03\x02\x02\x02\u0184\u017F\x03\x02\x02\x02\u0184\u0180\x03\x02" +
		"\x02\x02\u0185I\x03\x02\x02\x02\u0186\u0191\x07M\x02\x02\u0187\u0191\x07" +
		"L\x02\x02\u0188\u0191\x05N(\x02\u0189\u0191\x05T+\x02\u018A\u0191\x05" +
		"L\'\x02\u018B\u0191\x07N\x02\x02\u018C\u0191\x07*\x02\x02\u018D\u0191" +
		"\x07+\x02\x02\u018E\u0191\x07,\x02\x02\u018F\u0191\x05.\x18\x02\u0190" +
		"\u0186\x03\x02\x02\x02\u0190\u0187\x03\x02\x02\x02\u0190\u0188\x03\x02" +
		"\x02\x02\u0190\u0189\x03\x02\x02\x02\u0190\u018A\x03\x02\x02\x02\u0190" +
		"\u018B\x03\x02\x02\x02\u0190\u018C\x03\x02\x02\x02\u0190\u018D\x03\x02" +
		"\x02\x02\u0190\u018E\x03\x02\x02\x02\u0190\u018F\x03\x02\x02\x02\u0191" +
		"K\x03\x02\x02\x02\u0192\u0193\x07\r\x02\x02\u0193\u0197\x07N\x02\x02\u0194" +
		"\u0195\x07\x06\x02\x02\u0195\u0197\x07N\x02\x02\u0196\u0192\x03\x02\x02" +
		"\x02\u0196\u0194\x03\x02\x02\x02\u0197M\x03\x02\x02\x02\u0198\u0199\x07" +
		"\x0E\x02\x02\u0199\u019A\x05P)\x02\u019AO\x03\x02\x02\x02\u019B\u01A0" +
		"\x05R*\x02\u019C\u019D\x07\x04\x02\x02\u019D\u019F\x05R*\x02\u019E\u019C" +
		"\x03\x02\x02\x02\u019F\u01A2\x03\x02\x02\x02\u01A0\u019E\x03\x02\x02\x02" +
		"\u01A0\u01A1\x03\x02\x02\x02\u01A1Q\x03\x02\x02\x02\u01A2\u01A0\x03\x02" +
		"\x02\x02\u01A3\u01AA\x07N\x02\x02\u01A4\u01A5\x07N\x02\x02\u01A5\u01A6" +
		"\x07\x03\x02\x02\u01A6\u01A7\x058\x1D\x02\u01A7\u01A8\x07\x05\x02\x02" +
		"\u01A8\u01AA\x03\x02\x02\x02\u01A9\u01A3\x03\x02\x02\x02\u01A9\u01A4\x03" +
		"\x02\x02\x02\u01AAS\x03\x02\x02\x02\u01AB\u01AC\x07\x0F\x02\x02\u01AC" +
		"\u01AD\x07N\x02\x02\u01AD\u01AE\x07\x04\x02\x02\u01AE\u01AF\x07L\x02\x02" +
		"\u01AFU\x03\x02\x02\x02+\\^ekms|\x81\x8C\x99\xA0\xA5\xA7\xB0\xBD\xC4\xC6" +
		"\xD0\xD4\xDB\xE0\xE5\xE9\u0100\u010F\u0116\u011B\u0129\u012D\u013D\u013F" +
		"\u0163\u0165\u016D\u0175\u017D\u0184\u0190\u0196\u01A0\u01A9";
	public static __ATN: ATN;
	public static get _ATN(): ATN {
		if (!TDLParser.__ATN) {
			TDLParser.__ATN = new ATNDeserializer().deserialize(Utils.toCharArray(TDLParser._serializedATN));
		}

		return TDLParser.__ATN;
	}

}

export class FileContext extends ParserRuleContext {
	public EOF(): TerminalNode { return this.getToken(TDLParser.EOF, 0); }
	public preprocessor(): PreprocessorContext[];
	public preprocessor(i: number): PreprocessorContext;
	public preprocessor(i?: number): PreprocessorContext | PreprocessorContext[] {
		if (i === undefined) {
			return this.getRuleContexts(PreprocessorContext);
		} else {
			return this.getRuleContext(i, PreprocessorContext);
		}
	}
	public description(): DescriptionContext[];
	public description(i: number): DescriptionContext;
	public description(i?: number): DescriptionContext | DescriptionContext[] {
		if (i === undefined) {
			return this.getRuleContexts(DescriptionContext);
		} else {
			return this.getRuleContext(i, DescriptionContext);
		}
	}
	public systemDesc(): SystemDescContext[];
	public systemDesc(i: number): SystemDescContext;
	public systemDesc(i?: number): SystemDescContext | SystemDescContext[] {
		if (i === undefined) {
			return this.getRuleContexts(SystemDescContext);
		} else {
			return this.getRuleContext(i, SystemDescContext);
		}
	}
	public attribute(): AttributeContext[];
	public attribute(i: number): AttributeContext;
	public attribute(i?: number): AttributeContext | AttributeContext[] {
		if (i === undefined) {
			return this.getRuleContexts(AttributeContext);
		} else {
			return this.getRuleContext(i, AttributeContext);
		}
	}
	public bracketBlock(): BracketBlockContext[];
	public bracketBlock(i: number): BracketBlockContext;
	public bracketBlock(i?: number): BracketBlockContext | BracketBlockContext[] {
		if (i === undefined) {
			return this.getRuleContexts(BracketBlockContext);
		} else {
			return this.getRuleContext(i, BracketBlockContext);
		}
	}
	public identifierBlock(): IdentifierBlockContext[];
	public identifierBlock(i: number): IdentifierBlockContext;
	public identifierBlock(i?: number): IdentifierBlockContext | IdentifierBlockContext[] {
		if (i === undefined) {
			return this.getRuleContexts(IdentifierBlockContext);
		} else {
			return this.getRuleContext(i, IdentifierBlockContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_file; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterFile) {
			listener.enterFile(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitFile) {
			listener.exitFile(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitFile) {
			return visitor.visitFile(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class BracketBlockContext extends ParserRuleContext {
	public Identifier(): TerminalNode | undefined { return this.tryGetToken(TDLParser.Identifier, 0); }
	public REPORT(): TerminalNode | undefined { return this.tryGetToken(TDLParser.REPORT, 0); }
	public FORM(): TerminalNode | undefined { return this.tryGetToken(TDLParser.FORM, 0); }
	public PART(): TerminalNode | undefined { return this.tryGetToken(TDLParser.PART, 0); }
	public LINE(): TerminalNode | undefined { return this.tryGetToken(TDLParser.LINE, 0); }
	public FIELD(): TerminalNode | undefined { return this.tryGetToken(TDLParser.FIELD, 0); }
	public SYSTEM(): TerminalNode | undefined { return this.tryGetToken(TDLParser.SYSTEM, 0); }
	public MENU(): TerminalNode | undefined { return this.tryGetToken(TDLParser.MENU, 0); }
	public BUTTON(): TerminalNode | undefined { return this.tryGetToken(TDLParser.BUTTON, 0); }
	public COLLECTION(): TerminalNode | undefined { return this.tryGetToken(TDLParser.COLLECTION, 0); }
	public simpleValue(): SimpleValueContext[];
	public simpleValue(i: number): SimpleValueContext;
	public simpleValue(i?: number): SimpleValueContext | SimpleValueContext[] {
		if (i === undefined) {
			return this.getRuleContexts(SimpleValueContext);
		} else {
			return this.getRuleContext(i, SimpleValueContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_bracketBlock; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterBracketBlock) {
			listener.enterBracketBlock(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitBracketBlock) {
			listener.exitBracketBlock(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitBracketBlock) {
			return visitor.visitBracketBlock(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class IdentifierBlockContext extends ParserRuleContext {
	public Identifier(): TerminalNode | undefined { return this.tryGetToken(TDLParser.Identifier, 0); }
	public REPORT(): TerminalNode | undefined { return this.tryGetToken(TDLParser.REPORT, 0); }
	public FORM(): TerminalNode | undefined { return this.tryGetToken(TDLParser.FORM, 0); }
	public PART(): TerminalNode | undefined { return this.tryGetToken(TDLParser.PART, 0); }
	public LINE(): TerminalNode | undefined { return this.tryGetToken(TDLParser.LINE, 0); }
	public FIELD(): TerminalNode | undefined { return this.tryGetToken(TDLParser.FIELD, 0); }
	public SYSTEM(): TerminalNode | undefined { return this.tryGetToken(TDLParser.SYSTEM, 0); }
	public MENU(): TerminalNode | undefined { return this.tryGetToken(TDLParser.MENU, 0); }
	public BUTTON(): TerminalNode | undefined { return this.tryGetToken(TDLParser.BUTTON, 0); }
	public COLLECTION(): TerminalNode | undefined { return this.tryGetToken(TDLParser.COLLECTION, 0); }
	public bracketBlock(): BracketBlockContext | undefined {
		return this.tryGetRuleContext(0, BracketBlockContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_identifierBlock; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterIdentifierBlock) {
			listener.enterIdentifierBlock(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitIdentifierBlock) {
			listener.exitIdentifierBlock(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitIdentifierBlock) {
			return visitor.visitIdentifierBlock(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class DescriptionContext extends ParserRuleContext {
	public modifierList(): ModifierListContext {
		return this.getRuleContext(0, ModifierListContext);
	}
	public descriptionType(): DescriptionTypeContext {
		return this.getRuleContext(0, DescriptionTypeContext);
	}
	public descriptionName(): DescriptionNameContext {
		return this.getRuleContext(0, DescriptionNameContext);
	}
	public flagList(): FlagListContext | undefined {
		return this.tryGetRuleContext(0, FlagListContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_description; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterDescription) {
			listener.enterDescription(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitDescription) {
			listener.exitDescription(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitDescription) {
			return visitor.visitDescription(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ModifierListContext extends ParserRuleContext {
	public modifier(): ModifierContext[];
	public modifier(i: number): ModifierContext;
	public modifier(i?: number): ModifierContext | ModifierContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ModifierContext);
		} else {
			return this.getRuleContext(i, ModifierContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_modifierList; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterModifierList) {
			listener.enterModifierList(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitModifierList) {
			listener.exitModifierList(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitModifierList) {
			return visitor.visitModifierList(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ModifierContext extends ParserRuleContext {
	public Mult(): TerminalNode | undefined { return this.tryGetToken(TDLParser.Mult, 0); }
	public DOUBLEAT(): TerminalNode | undefined { return this.tryGetToken(TDLParser.DOUBLEAT, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_modifier; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterModifier) {
			listener.enterModifier(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitModifier) {
			listener.exitModifier(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitModifier) {
			return visitor.visitModifier(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class DescriptionTypeContext extends ParserRuleContext {
	public REPORT(): TerminalNode | undefined { return this.tryGetToken(TDLParser.REPORT, 0); }
	public COLLECTION(): TerminalNode | undefined { return this.tryGetToken(TDLParser.COLLECTION, 0); }
	public FORM(): TerminalNode | undefined { return this.tryGetToken(TDLParser.FORM, 0); }
	public PART(): TerminalNode | undefined { return this.tryGetToken(TDLParser.PART, 0); }
	public LINE(): TerminalNode | undefined { return this.tryGetToken(TDLParser.LINE, 0); }
	public FIELD(): TerminalNode | undefined { return this.tryGetToken(TDLParser.FIELD, 0); }
	public SYSTEM(): TerminalNode | undefined { return this.tryGetToken(TDLParser.SYSTEM, 0); }
	public MENU(): TerminalNode | undefined { return this.tryGetToken(TDLParser.MENU, 0); }
	public BUTTON(): TerminalNode | undefined { return this.tryGetToken(TDLParser.BUTTON, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_descriptionType; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterDescriptionType) {
			listener.enterDescriptionType(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitDescriptionType) {
			listener.exitDescriptionType(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitDescriptionType) {
			return visitor.visitDescriptionType(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class DescriptionNameContext extends ParserRuleContext {
	public Identifier(): TerminalNode[];
	public Identifier(i: number): TerminalNode;
	public Identifier(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.Identifier);
		} else {
			return this.getToken(TDLParser.Identifier, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_descriptionName; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterDescriptionName) {
			listener.enterDescriptionName(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitDescriptionName) {
			listener.exitDescriptionName(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitDescriptionName) {
			return visitor.visitDescriptionName(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class FlagListContext extends ParserRuleContext {
	public LT(): TerminalNode { return this.getToken(TDLParser.LT, 0); }
	public expr(): ExprContext {
		return this.getRuleContext(0, ExprContext);
	}
	public GT(): TerminalNode { return this.getToken(TDLParser.GT, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_flagList; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterFlagList) {
			listener.enterFlagList(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitFlagList) {
			listener.exitFlagList(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitFlagList) {
			return visitor.visitFlagList(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class SystemDescContext extends ParserRuleContext {
	public SYSTEM(): TerminalNode { return this.getToken(TDLParser.SYSTEM, 0); }
	public systemType(): SystemTypeContext {
		return this.getRuleContext(0, SystemTypeContext);
	}
	public systemBody(): SystemBodyContext | undefined {
		return this.tryGetRuleContext(0, SystemBodyContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_systemDesc; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterSystemDesc) {
			listener.enterSystemDesc(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitSystemDesc) {
			listener.exitSystemDesc(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitSystemDesc) {
			return visitor.visitSystemDesc(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class SystemTypeContext extends ParserRuleContext {
	public FORMULA(): TerminalNode | undefined { return this.tryGetToken(TDLParser.FORMULA, 0); }
	public VARIABLE(): TerminalNode | undefined { return this.tryGetToken(TDLParser.VARIABLE, 0); }
	public UDF(): TerminalNode | undefined { return this.tryGetToken(TDLParser.UDF, 0); }
	public KEY(): TerminalNode | undefined { return this.tryGetToken(TDLParser.KEY, 0); }
	public EVENT(): TerminalNode | undefined { return this.tryGetToken(TDLParser.EVENT, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_systemType; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterSystemType) {
			listener.enterSystemType(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitSystemType) {
			listener.exitSystemType(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitSystemType) {
			return visitor.visitSystemType(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class SystemBodyContext extends ParserRuleContext {
	public variableDecl(): VariableDeclContext[];
	public variableDecl(i: number): VariableDeclContext;
	public variableDecl(i?: number): VariableDeclContext | VariableDeclContext[] {
		if (i === undefined) {
			return this.getRuleContexts(VariableDeclContext);
		} else {
			return this.getRuleContext(i, VariableDeclContext);
		}
	}
	public formulaDecl(): FormulaDeclContext[];
	public formulaDecl(i: number): FormulaDeclContext;
	public formulaDecl(i?: number): FormulaDeclContext | FormulaDeclContext[] {
		if (i === undefined) {
			return this.getRuleContexts(FormulaDeclContext);
		} else {
			return this.getRuleContext(i, FormulaDeclContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_systemBody; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterSystemBody) {
			listener.enterSystemBody(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitSystemBody) {
			listener.exitSystemBody(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitSystemBody) {
			return visitor.visitSystemBody(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class VariableDeclContext extends ParserRuleContext {
	public Identifier(): TerminalNode[];
	public Identifier(i: number): TerminalNode;
	public Identifier(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.Identifier);
		} else {
			return this.getToken(TDLParser.Identifier, i);
		}
	}
	public variableType(): VariableTypeContext {
		return this.getRuleContext(0, VariableTypeContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_variableDecl; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterVariableDecl) {
			listener.enterVariableDecl(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitVariableDecl) {
			listener.exitVariableDecl(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitVariableDecl) {
			return visitor.visitVariableDecl(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class VariableTypeContext extends ParserRuleContext {
	public TYPE_STRING(): TerminalNode | undefined { return this.tryGetToken(TDLParser.TYPE_STRING, 0); }
	public TYPE_NUMBER(): TerminalNode | undefined { return this.tryGetToken(TDLParser.TYPE_NUMBER, 0); }
	public TYPE_DATE(): TerminalNode | undefined { return this.tryGetToken(TDLParser.TYPE_DATE, 0); }
	public TYPE_LOGICAL(): TerminalNode | undefined { return this.tryGetToken(TDLParser.TYPE_LOGICAL, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_variableType; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterVariableType) {
			listener.enterVariableType(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitVariableType) {
			listener.exitVariableType(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitVariableType) {
			return visitor.visitVariableType(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class FormulaDeclContext extends ParserRuleContext {
	public Identifier(): TerminalNode { return this.getToken(TDLParser.Identifier, 0); }
	public expr(): ExprContext {
		return this.getRuleContext(0, ExprContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_formulaDecl; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterFormulaDecl) {
			listener.enterFormulaDecl(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitFormulaDecl) {
			listener.exitFormulaDecl(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitFormulaDecl) {
			return visitor.visitFormulaDecl(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class AttributeContext extends ParserRuleContext {
	public attributeName(): AttributeNameContext {
		return this.getRuleContext(0, AttributeNameContext);
	}
	public attributeValue(): AttributeValueContext {
		return this.getRuleContext(0, AttributeValueContext);
	}
	public continuation(): ContinuationContext | undefined {
		return this.tryGetRuleContext(0, ContinuationContext);
	}
	public keywordValue(): KeywordValueContext | undefined {
		return this.tryGetRuleContext(0, KeywordValueContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_attribute; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterAttribute) {
			listener.enterAttribute(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitAttribute) {
			listener.exitAttribute(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitAttribute) {
			return visitor.visitAttribute(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ContinuationContext extends ParserRuleContext {
	public Plus(): TerminalNode { return this.getToken(TDLParser.Plus, 0); }
	public NEWLINE(): TerminalNode { return this.getToken(TDLParser.NEWLINE, 0); }
	public attributeValue(): AttributeValueContext {
		return this.getRuleContext(0, AttributeValueContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_continuation; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterContinuation) {
			listener.enterContinuation(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitContinuation) {
			listener.exitContinuation(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitContinuation) {
			return visitor.visitContinuation(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class AttributeNameContext extends ParserRuleContext {
	public Identifier(): TerminalNode[];
	public Identifier(i: number): TerminalNode;
	public Identifier(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.Identifier);
		} else {
			return this.getToken(TDLParser.Identifier, i);
		}
	}
	public FORM(): TerminalNode | undefined { return this.tryGetToken(TDLParser.FORM, 0); }
	public PART(): TerminalNode | undefined { return this.tryGetToken(TDLParser.PART, 0); }
	public LINE(): TerminalNode | undefined { return this.tryGetToken(TDLParser.LINE, 0); }
	public FIELD(): TerminalNode | undefined { return this.tryGetToken(TDLParser.FIELD, 0); }
	public BUTTON(): TerminalNode | undefined { return this.tryGetToken(TDLParser.BUTTON, 0); }
	public MENU(): TerminalNode | undefined { return this.tryGetToken(TDLParser.MENU, 0); }
	public REPORT(): TerminalNode | undefined { return this.tryGetToken(TDLParser.REPORT, 0); }
	public COLLECTION(): TerminalNode | undefined { return this.tryGetToken(TDLParser.COLLECTION, 0); }
	public SYSTEM(): TerminalNode | undefined { return this.tryGetToken(TDLParser.SYSTEM, 0); }
	public KEY(): TerminalNode | undefined { return this.tryGetToken(TDLParser.KEY, 0); }
	public methodCall(): MethodCallContext | undefined {
		return this.tryGetRuleContext(0, MethodCallContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_attributeName; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterAttributeName) {
			listener.enterAttributeName(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitAttributeName) {
			listener.exitAttributeName(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitAttributeName) {
			return visitor.visitAttributeName(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class AttributeValueContext extends ParserRuleContext {
	public valueList(): ValueListContext[];
	public valueList(i: number): ValueListContext;
	public valueList(i?: number): ValueListContext | ValueListContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ValueListContext);
		} else {
			return this.getRuleContext(i, ValueListContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_attributeValue; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterAttributeValue) {
			listener.enterAttributeValue(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitAttributeValue) {
			listener.exitAttributeValue(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitAttributeValue) {
			return visitor.visitAttributeValue(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ValueListContext extends ParserRuleContext {
	public simpleValue(): SimpleValueContext[];
	public simpleValue(i: number): SimpleValueContext;
	public simpleValue(i?: number): SimpleValueContext | SimpleValueContext[] {
		if (i === undefined) {
			return this.getRuleContexts(SimpleValueContext);
		} else {
			return this.getRuleContext(i, SimpleValueContext);
		}
	}
	public keywordValue(): KeywordValueContext[];
	public keywordValue(i: number): KeywordValueContext;
	public keywordValue(i?: number): KeywordValueContext | KeywordValueContext[] {
		if (i === undefined) {
			return this.getRuleContexts(KeywordValueContext);
		} else {
			return this.getRuleContext(i, KeywordValueContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_valueList; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterValueList) {
			listener.enterValueList(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitValueList) {
			listener.exitValueList(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitValueList) {
			return visitor.visitValueList(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class KeywordValueContext extends ParserRuleContext {
	public FORM(): TerminalNode | undefined { return this.tryGetToken(TDLParser.FORM, 0); }
	public PART(): TerminalNode | undefined { return this.tryGetToken(TDLParser.PART, 0); }
	public LINE(): TerminalNode | undefined { return this.tryGetToken(TDLParser.LINE, 0); }
	public FIELD(): TerminalNode | undefined { return this.tryGetToken(TDLParser.FIELD, 0); }
	public BUTTON(): TerminalNode | undefined { return this.tryGetToken(TDLParser.BUTTON, 0); }
	public MENU(): TerminalNode | undefined { return this.tryGetToken(TDLParser.MENU, 0); }
	public REPORT(): TerminalNode | undefined { return this.tryGetToken(TDLParser.REPORT, 0); }
	public COLLECTION(): TerminalNode | undefined { return this.tryGetToken(TDLParser.COLLECTION, 0); }
	public SYSTEM(): TerminalNode | undefined { return this.tryGetToken(TDLParser.SYSTEM, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_keywordValue; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterKeywordValue) {
			listener.enterKeywordValue(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitKeywordValue) {
			listener.exitKeywordValue(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitKeywordValue) {
			return visitor.visitKeywordValue(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class SimpleValueContext extends ParserRuleContext {
	public DOUBLEAT(): TerminalNode | undefined { return this.tryGetToken(TDLParser.DOUBLEAT, 0); }
	public simpleValue(): SimpleValueContext | undefined {
		return this.tryGetRuleContext(0, SimpleValueContext);
	}
	public StringLiteral(): TerminalNode | undefined { return this.tryGetToken(TDLParser.StringLiteral, 0); }
	public expr(): ExprContext | undefined {
		return this.tryGetRuleContext(0, ExprContext);
	}
	public methodCall(): MethodCallContext | undefined {
		return this.tryGetRuleContext(0, MethodCallContext);
	}
	public functionCall(): FunctionCallContext | undefined {
		return this.tryGetRuleContext(0, FunctionCallContext);
	}
	public variableReference(): VariableReferenceContext | undefined {
		return this.tryGetRuleContext(0, VariableReferenceContext);
	}
	public typeLiteral(): TypeLiteralContext | undefined {
		return this.tryGetRuleContext(0, TypeLiteralContext);
	}
	public Identifier(): TerminalNode | undefined { return this.tryGetToken(TDLParser.Identifier, 0); }
	public FORM(): TerminalNode | undefined { return this.tryGetToken(TDLParser.FORM, 0); }
	public PART(): TerminalNode | undefined { return this.tryGetToken(TDLParser.PART, 0); }
	public LINE(): TerminalNode | undefined { return this.tryGetToken(TDLParser.LINE, 0); }
	public FIELD(): TerminalNode | undefined { return this.tryGetToken(TDLParser.FIELD, 0); }
	public BUTTON(): TerminalNode | undefined { return this.tryGetToken(TDLParser.BUTTON, 0); }
	public MENU(): TerminalNode | undefined { return this.tryGetToken(TDLParser.MENU, 0); }
	public REPORT(): TerminalNode | undefined { return this.tryGetToken(TDLParser.REPORT, 0); }
	public COLLECTION(): TerminalNode | undefined { return this.tryGetToken(TDLParser.COLLECTION, 0); }
	public SYSTEM(): TerminalNode | undefined { return this.tryGetToken(TDLParser.SYSTEM, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_simpleValue; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterSimpleValue) {
			listener.enterSimpleValue(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitSimpleValue) {
			listener.exitSimpleValue(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitSimpleValue) {
			return visitor.visitSimpleValue(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class TypeLiteralContext extends ParserRuleContext {
	public TYPE_NUMBER(): TerminalNode | undefined { return this.tryGetToken(TDLParser.TYPE_NUMBER, 0); }
	public TYPE_STRING(): TerminalNode | undefined { return this.tryGetToken(TDLParser.TYPE_STRING, 0); }
	public TYPE_DATE(): TerminalNode | undefined { return this.tryGetToken(TDLParser.TYPE_DATE, 0); }
	public TYPE_LOGICAL(): TerminalNode | undefined { return this.tryGetToken(TDLParser.TYPE_LOGICAL, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_typeLiteral; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterTypeLiteral) {
			listener.enterTypeLiteral(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitTypeLiteral) {
			listener.exitTypeLiteral(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitTypeLiteral) {
			return visitor.visitTypeLiteral(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class PreprocessorContext extends ParserRuleContext {
	public LT(): TerminalNode { return this.getToken(TDLParser.LT, 0); }
	public preprocessorType(): PreprocessorTypeContext {
		return this.getRuleContext(0, PreprocessorTypeContext);
	}
	public preprocessorValue(): PreprocessorValueContext {
		return this.getRuleContext(0, PreprocessorValueContext);
	}
	public GT(): TerminalNode { return this.getToken(TDLParser.GT, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_preprocessor; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterPreprocessor) {
			listener.enterPreprocessor(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitPreprocessor) {
			listener.exitPreprocessor(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitPreprocessor) {
			return visitor.visitPreprocessor(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class PreprocessorTypeContext extends ParserRuleContext {
	public DEFTYPE(): TerminalNode | undefined { return this.tryGetToken(TDLParser.DEFTYPE, 0); }
	public INUSE(): TerminalNode | undefined { return this.tryGetToken(TDLParser.INUSE, 0); }
	public CAPSULIZE(): TerminalNode | undefined { return this.tryGetToken(TDLParser.CAPSULIZE, 0); }
	public BASEGROUP(): TerminalNode | undefined { return this.tryGetToken(TDLParser.BASEGROUP, 0); }
	public TDL_FLAG(): TerminalNode | undefined { return this.tryGetToken(TDLParser.TDL_FLAG, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_preprocessorType; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterPreprocessorType) {
			listener.enterPreprocessorType(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitPreprocessorType) {
			listener.exitPreprocessorType(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitPreprocessorType) {
			return visitor.visitPreprocessorType(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class PreprocessorValueContext extends ParserRuleContext {
	public Identifier(): TerminalNode | undefined { return this.tryGetToken(TDLParser.Identifier, 0); }
	public identifierList(): IdentifierListContext | undefined {
		return this.tryGetRuleContext(0, IdentifierListContext);
	}
	public expr(): ExprContext | undefined {
		return this.tryGetRuleContext(0, ExprContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_preprocessorValue; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterPreprocessorValue) {
			listener.enterPreprocessorValue(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitPreprocessorValue) {
			listener.exitPreprocessorValue(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitPreprocessorValue) {
			return visitor.visitPreprocessorValue(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class IdentifierListContext extends ParserRuleContext {
	public Identifier(): TerminalNode[];
	public Identifier(i: number): TerminalNode;
	public Identifier(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.Identifier);
		} else {
			return this.getToken(TDLParser.Identifier, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_identifierList; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterIdentifierList) {
			listener.enterIdentifierList(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitIdentifierList) {
			listener.exitIdentifierList(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitIdentifierList) {
			return visitor.visitIdentifierList(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ExprContext extends ParserRuleContext {
	public ifThenElseExpr(): IfThenElseExprContext | undefined {
		return this.tryGetRuleContext(0, IfThenElseExprContext);
	}
	public term900(): Term900Context | undefined {
		return this.tryGetRuleContext(0, Term900Context);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_expr; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterExpr) {
			listener.enterExpr(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitExpr) {
			listener.exitExpr(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitExpr) {
			return visitor.visitExpr(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class IfThenElseExprContext extends ParserRuleContext {
	public IF(): TerminalNode { return this.getToken(TDLParser.IF, 0); }
	public expr(): ExprContext[];
	public expr(i: number): ExprContext;
	public expr(i?: number): ExprContext | ExprContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ExprContext);
		} else {
			return this.getRuleContext(i, ExprContext);
		}
	}
	public THEN(): TerminalNode { return this.getToken(TDLParser.THEN, 0); }
	public ELSE(): TerminalNode { return this.getToken(TDLParser.ELSE, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_ifThenElseExpr; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterIfThenElseExpr) {
			listener.enterIfThenElseExpr(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitIfThenElseExpr) {
			listener.exitIfThenElseExpr(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitIfThenElseExpr) {
			return visitor.visitIfThenElseExpr(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Term900Context extends ParserRuleContext {
	public term700(): Term700Context[];
	public term700(i: number): Term700Context;
	public term700(i?: number): Term700Context | Term700Context[] {
		if (i === undefined) {
			return this.getRuleContexts(Term700Context);
		} else {
			return this.getRuleContext(i, Term700Context);
		}
	}
	public Or(): TerminalNode[];
	public Or(i: number): TerminalNode;
	public Or(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.Or);
		} else {
			return this.getToken(TDLParser.Or, i);
		}
	}
	public And(): TerminalNode[];
	public And(i: number): TerminalNode;
	public And(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.And);
		} else {
			return this.getToken(TDLParser.And, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_term900; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterTerm900) {
			listener.enterTerm900(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitTerm900) {
			listener.exitTerm900(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitTerm900) {
			return visitor.visitTerm900(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Term700Context extends ParserRuleContext {
	public term600(): Term600Context {
		return this.getRuleContext(0, Term600Context);
	}
	public IsNull(): TerminalNode[];
	public IsNull(i: number): TerminalNode;
	public IsNull(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.IsNull);
		} else {
			return this.getToken(TDLParser.IsNull, i);
		}
	}
	public IsNotNull(): TerminalNode[];
	public IsNotNull(i: number): TerminalNode;
	public IsNotNull(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.IsNotNull);
		} else {
			return this.getToken(TDLParser.IsNotNull, i);
		}
	}
	public Percent(): TerminalNode[];
	public Percent(i: number): TerminalNode;
	public Percent(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.Percent);
		} else {
			return this.getToken(TDLParser.Percent, i);
		}
	}
	public IsBetween(): TerminalNode[];
	public IsBetween(i: number): TerminalNode;
	public IsBetween(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.IsBetween);
		} else {
			return this.getToken(TDLParser.IsBetween, i);
		}
	}
	public term500(): Term500Context[];
	public term500(i: number): Term500Context;
	public term500(i?: number): Term500Context | Term500Context[] {
		if (i === undefined) {
			return this.getRuleContexts(Term500Context);
		} else {
			return this.getRuleContext(i, Term500Context);
		}
	}
	public And(): TerminalNode[];
	public And(i: number): TerminalNode;
	public And(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.And);
		} else {
			return this.getToken(TDLParser.And, i);
		}
	}
	public IsNotBetween(): TerminalNode[];
	public IsNotBetween(i: number): TerminalNode;
	public IsNotBetween(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.IsNotBetween);
		} else {
			return this.getToken(TDLParser.IsNotBetween, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_term700; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterTerm700) {
			listener.enterTerm700(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitTerm700) {
			listener.exitTerm700(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitTerm700) {
			return visitor.visitTerm700(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Term600Context extends ParserRuleContext {
	public term500(): Term500Context[];
	public term500(i: number): Term500Context;
	public term500(i?: number): Term500Context | Term500Context[] {
		if (i === undefined) {
			return this.getRuleContexts(Term500Context);
		} else {
			return this.getRuleContext(i, Term500Context);
		}
	}
	public Like(): TerminalNode[];
	public Like(i: number): TerminalNode;
	public Like(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.Like);
		} else {
			return this.getToken(TDLParser.Like, i);
		}
	}
	public NotLike(): TerminalNode[];
	public NotLike(i: number): TerminalNode;
	public NotLike(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.NotLike);
		} else {
			return this.getToken(TDLParser.NotLike, i);
		}
	}
	public Containing(): TerminalNode[];
	public Containing(i: number): TerminalNode;
	public Containing(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.Containing);
		} else {
			return this.getToken(TDLParser.Containing, i);
		}
	}
	public NotContaining(): TerminalNode[];
	public NotContaining(i: number): TerminalNode;
	public NotContaining(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.NotContaining);
		} else {
			return this.getToken(TDLParser.NotContaining, i);
		}
	}
	public Starting(): TerminalNode[];
	public Starting(i: number): TerminalNode;
	public Starting(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.Starting);
		} else {
			return this.getToken(TDLParser.Starting, i);
		}
	}
	public NotStarting(): TerminalNode[];
	public NotStarting(i: number): TerminalNode;
	public NotStarting(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.NotStarting);
		} else {
			return this.getToken(TDLParser.NotStarting, i);
		}
	}
	public Ending(): TerminalNode[];
	public Ending(i: number): TerminalNode;
	public Ending(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.Ending);
		} else {
			return this.getToken(TDLParser.Ending, i);
		}
	}
	public NotEnding(): TerminalNode[];
	public NotEnding(i: number): TerminalNode;
	public NotEnding(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.NotEnding);
		} else {
			return this.getToken(TDLParser.NotEnding, i);
		}
	}
	public Lesser(): TerminalNode[];
	public Lesser(i: number): TerminalNode;
	public Lesser(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.Lesser);
		} else {
			return this.getToken(TDLParser.Lesser, i);
		}
	}
	public Greater(): TerminalNode[];
	public Greater(i: number): TerminalNode;
	public Greater(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.Greater);
		} else {
			return this.getToken(TDLParser.Greater, i);
		}
	}
	public NotLesser(): TerminalNode[];
	public NotLesser(i: number): TerminalNode;
	public NotLesser(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.NotLesser);
		} else {
			return this.getToken(TDLParser.NotLesser, i);
		}
	}
	public NotGreater(): TerminalNode[];
	public NotGreater(i: number): TerminalNode;
	public NotGreater(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.NotGreater);
		} else {
			return this.getToken(TDLParser.NotGreater, i);
		}
	}
	public Equal(): TerminalNode[];
	public Equal(i: number): TerminalNode;
	public Equal(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.Equal);
		} else {
			return this.getToken(TDLParser.Equal, i);
		}
	}
	public NotEqual(): TerminalNode[];
	public NotEqual(i: number): TerminalNode;
	public NotEqual(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.NotEqual);
		} else {
			return this.getToken(TDLParser.NotEqual, i);
		}
	}
	public IsInList(): TerminalNode[];
	public IsInList(i: number): TerminalNode;
	public IsInList(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.IsInList);
		} else {
			return this.getToken(TDLParser.IsInList, i);
		}
	}
	public argument(): ArgumentContext[];
	public argument(i: number): ArgumentContext;
	public argument(i?: number): ArgumentContext | ArgumentContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ArgumentContext);
		} else {
			return this.getRuleContext(i, ArgumentContext);
		}
	}
	public IsNotInList(): TerminalNode[];
	public IsNotInList(i: number): TerminalNode;
	public IsNotInList(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.IsNotInList);
		} else {
			return this.getToken(TDLParser.IsNotInList, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_term600; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterTerm600) {
			listener.enterTerm600(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitTerm600) {
			listener.exitTerm600(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitTerm600) {
			return visitor.visitTerm600(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Term500Context extends ParserRuleContext {
	public term400(): Term400Context[];
	public term400(i: number): Term400Context;
	public term400(i?: number): Term400Context | Term400Context[] {
		if (i === undefined) {
			return this.getRuleContexts(Term400Context);
		} else {
			return this.getRuleContext(i, Term400Context);
		}
	}
	public Plus(): TerminalNode[];
	public Plus(i: number): TerminalNode;
	public Plus(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.Plus);
		} else {
			return this.getToken(TDLParser.Plus, i);
		}
	}
	public Minus(): TerminalNode[];
	public Minus(i: number): TerminalNode;
	public Minus(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.Minus);
		} else {
			return this.getToken(TDLParser.Minus, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_term500; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterTerm500) {
			listener.enterTerm500(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitTerm500) {
			listener.exitTerm500(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitTerm500) {
			return visitor.visitTerm500(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Term400Context extends ParserRuleContext {
	public term200(): Term200Context[];
	public term200(i: number): Term200Context;
	public term200(i?: number): Term200Context | Term200Context[] {
		if (i === undefined) {
			return this.getRuleContexts(Term200Context);
		} else {
			return this.getRuleContext(i, Term200Context);
		}
	}
	public Mult(): TerminalNode[];
	public Mult(i: number): TerminalNode;
	public Mult(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.Mult);
		} else {
			return this.getToken(TDLParser.Mult, i);
		}
	}
	public Divide(): TerminalNode[];
	public Divide(i: number): TerminalNode;
	public Divide(i?: number): TerminalNode | TerminalNode[] {
		if (i === undefined) {
			return this.getTokens(TDLParser.Divide);
		} else {
			return this.getToken(TDLParser.Divide, i);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_term400; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterTerm400) {
			listener.enterTerm400(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitTerm400) {
			listener.exitTerm400(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitTerm400) {
			return visitor.visitTerm400(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class Term200Context extends ParserRuleContext {
	public termarg(): TermargContext | undefined {
		return this.tryGetRuleContext(0, TermargContext);
	}
	public Plus(): TerminalNode | undefined { return this.tryGetToken(TDLParser.Plus, 0); }
	public Minus(): TerminalNode | undefined { return this.tryGetToken(TDLParser.Minus, 0); }
	public term200(): Term200Context | undefined {
		return this.tryGetRuleContext(0, Term200Context);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_term200; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterTerm200) {
			listener.enterTerm200(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitTerm200) {
			listener.exitTerm200(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitTerm200) {
			return visitor.visitTerm200(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class TermargContext extends ParserRuleContext {
	public argument(): ArgumentContext | undefined {
		return this.tryGetRuleContext(0, ArgumentContext);
	}
	public expr(): ExprContext | undefined {
		return this.tryGetRuleContext(0, ExprContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_termarg; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterTermarg) {
			listener.enterTermarg(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitTermarg) {
			listener.exitTermarg(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitTermarg) {
			return visitor.visitTermarg(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ArgumentContext extends ParserRuleContext {
	public NumberLiteral(): TerminalNode | undefined { return this.tryGetToken(TDLParser.NumberLiteral, 0); }
	public StringLiteral(): TerminalNode | undefined { return this.tryGetToken(TDLParser.StringLiteral, 0); }
	public methodCall(): MethodCallContext | undefined {
		return this.tryGetRuleContext(0, MethodCallContext);
	}
	public functionCall(): FunctionCallContext | undefined {
		return this.tryGetRuleContext(0, FunctionCallContext);
	}
	public variableReference(): VariableReferenceContext | undefined {
		return this.tryGetRuleContext(0, VariableReferenceContext);
	}
	public Identifier(): TerminalNode | undefined { return this.tryGetToken(TDLParser.Identifier, 0); }
	public TRUE(): TerminalNode | undefined { return this.tryGetToken(TDLParser.TRUE, 0); }
	public FALSE(): TerminalNode | undefined { return this.tryGetToken(TDLParser.FALSE, 0); }
	public NULL(): TerminalNode | undefined { return this.tryGetToken(TDLParser.NULL, 0); }
	public typeLiteral(): TypeLiteralContext | undefined {
		return this.tryGetRuleContext(0, TypeLiteralContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_argument; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterArgument) {
			listener.enterArgument(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitArgument) {
			listener.exitArgument(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitArgument) {
			return visitor.visitArgument(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class VariableReferenceContext extends ParserRuleContext {
	public Identifier(): TerminalNode { return this.getToken(TDLParser.Identifier, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_variableReference; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterVariableReference) {
			listener.enterVariableReference(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitVariableReference) {
			listener.exitVariableReference(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitVariableReference) {
			return visitor.visitVariableReference(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class MethodCallContext extends ParserRuleContext {
	public objMethodSpec(): ObjMethodSpecContext {
		return this.getRuleContext(0, ObjMethodSpecContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_methodCall; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterMethodCall) {
			listener.enterMethodCall(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitMethodCall) {
			listener.exitMethodCall(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitMethodCall) {
			return visitor.visitMethodCall(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ObjMethodSpecContext extends ParserRuleContext {
	public objPath(): ObjPathContext[];
	public objPath(i: number): ObjPathContext;
	public objPath(i?: number): ObjPathContext | ObjPathContext[] {
		if (i === undefined) {
			return this.getRuleContexts(ObjPathContext);
		} else {
			return this.getRuleContext(i, ObjPathContext);
		}
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_objMethodSpec; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterObjMethodSpec) {
			listener.enterObjMethodSpec(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitObjMethodSpec) {
			listener.exitObjMethodSpec(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitObjMethodSpec) {
			return visitor.visitObjMethodSpec(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ObjPathContext extends ParserRuleContext {
	public Identifier(): TerminalNode { return this.getToken(TDLParser.Identifier, 0); }
	public expr(): ExprContext | undefined {
		return this.tryGetRuleContext(0, ExprContext);
	}
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_objPath; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterObjPath) {
			listener.enterObjPath(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitObjPath) {
			listener.exitObjPath(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitObjPath) {
			return visitor.visitObjPath(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class FunctionCallContext extends ParserRuleContext {
	public Identifier(): TerminalNode { return this.getToken(TDLParser.Identifier, 0); }
	public StringLiteral(): TerminalNode { return this.getToken(TDLParser.StringLiteral, 0); }
	constructor(parent: ParserRuleContext | undefined, invokingState: number) {
		super(parent, invokingState);
	}
	// @Override
	public get ruleIndex(): number { return TDLParser.RULE_functionCall; }
	// @Override
	public enterRule(listener: TDLListener): void {
		if (listener.enterFunctionCall) {
			listener.enterFunctionCall(this);
		}
	}
	// @Override
	public exitRule(listener: TDLListener): void {
		if (listener.exitFunctionCall) {
			listener.exitFunctionCall(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TDLVisitor<Result>): Result {
		if (visitor.visitFunctionCall) {
			return visitor.visitFunctionCall(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


