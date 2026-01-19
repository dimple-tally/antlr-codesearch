grammar TDL;

/* ================= Parser Rules ================= */

file
    : (preprocessor | description | systemDesc | attribute | bracketBlock | identifierBlock)* EOF
    ;

/* Added — replaces "ignored" safely */
bracketBlock
    : '[' (Identifier | REPORT | FORM | PART | LINE | FIELD | SYSTEM | MENU | BUTTON | COLLECTION)? (':' simpleValue+)? ']'
    ;

identifierBlock
    : (Identifier | REPORT | FORM | PART | LINE | FIELD | SYSTEM | MENU | BUTTON | COLLECTION) bracketBlock?
    ;

/* ================= Descriptions ================= */

description
    : '[' modifierList descriptionType ':' descriptionName ']' flagList?
    ;

modifierList : modifier* ;
modifier     : '#' | '@' | '!' | '*' | '@@' | '!!' ;

descriptionType
    : REPORT | COLLECTION | FORM | PART | LINE | FIELD | SYSTEM | MENU | BUTTON
    ;

descriptionName : Identifier (Identifier)* ;

flagList : LT expr GT ;

/* ================= System ================= */

systemDesc
    : '[' SYSTEM ':' systemType ']' systemBody?
    ;

systemType : FORMULA | VARIABLE | UDF | KEY | EVENT ;

systemBody
    : variableDecl+
    | formulaDecl+
    ;

variableDecl : Identifier ':' variableType (',' Identifier)* ;
variableType : TYPE_STRING | TYPE_NUMBER | TYPE_DATE | TYPE_LOGICAL ;

formulaDecl : Identifier ':' expr ;

/* ================= Attributes ================= */

attribute
    : attributeName ':' attributeValue continuation?
    | attributeName keywordValue ':' attributeValue continuation?
    ;

continuation
    : Plus NEWLINE attributeValue
    ;

attributeName
    : (Identifier | FORM | PART | LINE | FIELD | BUTTON | MENU | REPORT | COLLECTION | SYSTEM | KEY) (Identifier)*
    | methodCall
    ;

attributeValue
    : valueList (':' valueList)*
    ;

valueList
    : (simpleValue | keywordValue) (',' (simpleValue | keywordValue))*
    ;

keywordValue
    : FORM | PART | LINE | FIELD | BUTTON | MENU | REPORT | COLLECTION | SYSTEM
    ;

/* ================= Values ================= */

simpleValue
    : DOUBLEAT simpleValue
    | StringLiteral
    | expr
    | methodCall
    | functionCall
    | variableReference
    | typeLiteral
    | Identifier
    | FORM | PART | LINE | FIELD | BUTTON | MENU | REPORT | COLLECTION | SYSTEM
    ;

typeLiteral : TYPE_NUMBER | TYPE_STRING | TYPE_DATE | TYPE_LOGICAL ;

/* ================= Preprocessor ================= */

preprocessor : LT preprocessorType ':' preprocessorValue GT ;
preprocessorType : DEFTYPE | INUSE | CAPSULIZE | BASEGROUP | TDL_FLAG ;
preprocessorValue : Identifier | identifierList | expr ;
identifierList : Identifier (',' Identifier)* ;

/* ================= Expressions ================= */

expr : ifThenElseExpr | term900 ;
ifThenElseExpr : IF expr THEN expr ELSE expr ;

term900 : term700 ((Or | And) term700)* ;

term700
    : ('!')? term600
      ( IsNull
      | IsNotNull
      | Percent
      | IsBetween term500 And term500
      | IsNotBetween term500 And term500
      )*
    ;

term600
    : term500
      ( Like term500
      | NotLike term500
      | Containing term500
      | NotContaining term500
      | Starting term500
      | NotStarting term500
      | Ending term500
      | NotEnding term500
      | Lesser term500
      | Greater term500
      | NotLesser term500
      | NotGreater term500
      | Equal term500
      | NotEqual term500
      | IsInList argument
      | IsNotInList argument
      )*
    ;

term500 : term400 ((Plus | Minus) term400)* ;
term400 : term200 ((Mult | Divide) term200)* ;
term200 : termarg | Plus termarg | Minus term200 ;
termarg : argument | '(' expr ')' ;

argument
    : NumberLiteral
    | StringLiteral
    | methodCall
    | functionCall
    | variableReference
    | Identifier
    | TRUE
    | FALSE
    | NULL
    | typeLiteral
    ;

/* ================= Calls ================= */

variableReference : '##' Identifier | '#' Identifier ;

methodCall : '$' objMethodSpec ;
objMethodSpec : objPath (':' objPath)* ;
objPath : Identifier | Identifier '[' expr ']' ;

functionCall : '$$' Identifier ':' StringLiteral ;

/* ================= Lexer ================= */

DOUBLEAT : '@@' ;
NEWLINE : '\r'? '\n' ;

LT : '<' ;
GT : '>' ;

REPORT : [Rr][Ee][Pp][Oo][Rr][Tt] ;
COLLECTION : [Cc][Oo][Ll][Ll][Ee][Cc][Tt][Ii][Oo][Nn] ;
FORM : [Ff][Oo][Rr][Mm] ;
PART : [Pp][Aa][Rr][Tt] ;
LINE : [Ll][Ii][Nn][Ee] ;
FIELD : [Ff][Ii][Ee][Ll][Dd] ;
SYSTEM : [Ss][Yy][Ss][Tt][Ee][Mm] ;
MENU : [Mm][Ee][Nn][Uu] ;
BUTTON : [Bb][Uu][Tt][Tt][Oo][Nn] ;

FORMULA : [Ff][Oo][Rr][Mm][Uu][Ll][Aa] ;
VARIABLE : [Vv][Aa][Rr][Ii][Aa][Bb][Ll][Ee] ;
UDF : [Uu][Dd][Ff] ;
KEY : [Kk][Ee][Yy] ;
EVENT : [Ee][Vv][Ee][Nn][Tt] ;

DEFTYPE : [Dd][Ee][Ff][Tt][Yy][Pp][Ee] ;
INUSE : [Ii][Nn][Uu][Ss][Ee] ;
CAPSULIZE : [Cc][Aa][Pp][Ss][Uu][Ll][Ii][Zz][Ee] ;
BASEGROUP : [Bb][Aa][Ss][Ee][Gg][Rr][Oo][Uu][Pp] ;
TDL_FLAG : [Tt][Dd][Ll]'_'[Ff][Ll][Aa][Gg] ;

IF : [Ii][Ff] ;
THEN : [Tt][Hh][Ee][Nn] ;
ELSE : [Ee][Ll][Ss][Ee] ;

TRUE : [Tt][Rr][Uu][Ee] ;
FALSE : [Ff][Aa][Ll][Ss][Ee] ;
NULL : [Nn][Uu][Ll][Ll] ;

TYPE_NUMBER : [Nn][Uu][Mm][Bb][Ee][Rr] ;
TYPE_STRING : [Ss][Tt][Rr][Ii][Nn][Gg] ;
TYPE_DATE   : [Dd][Aa][Tt][Ee] ;
TYPE_LOGICAL : [Ll][Oo][Gg][Ii][Cc][Aa][Ll] ;

And : '&' ;
Or : '|' ;

Plus : '+' ;
Minus : '-' ;
Mult : '*' ;
Divide : '/' ;
Percent : '%' ;

Equal : '=' ;
NotEqual : '!=' ;
NotLesser : '<=' ;
NotGreater : '>=' ;
Lesser : LT ;
Greater : GT ;

Like : [Ll][Ii][Kk][Ee] ;
NotLike : [Nn][Oo][Tt][Ll][Ii][Kk][Ee] ;
Containing : [Cc][Oo][Nn][Tt][Aa][Ii][Nn][Ii][Nn][Gg] ;
NotContaining : [Nn][Oo][Tt][Cc][Oo][Nn][Tt][Aa][Ii][Nn][Ii][Nn][Gg] ;
Starting : [Ss][Tt][Aa][Rr][Tt][Ii][Nn][Gg] ;
NotStarting : [Nn][Oo][Tt][Ss][Tt][Aa][Rr][Tt][Ii][Nn][Gg] ;
Ending : [Ee][Nn][Dd][Ii][Nn][Gg] ;
NotEnding   : [Nn][Oo][Tt][Ee][Nn][Dd][Ii][Nn][Gg] ;

IsNull : [Ii][Ss][Nn][Uu][Ll][Ll] ;
IsNotNull : [Ii][Ss][Nn][Oo][Tt][Nn][Uu][Ll][Ll] ;
IsBetween : [Bb][Ee][Tt][Ww][Ee][Ee][Nn] ;
IsNotBetween : [Nn][Oo][Tt][Bb][Ee][Tt][Ww][Ee][Ee][Nn] ;
IsInList : [Ii][Nn] ;
IsNotInList : [Nn][Oo][Tt][Ii][Nn] ;

StringLiteral : '"' (~["\r\n])* '"' ;
NumberLiteral : [0-9]+ ('.' [0-9]+)? ;
Identifier : [A-Za-z_][A-Za-z0-9_]* ;

COMMENT : ';;' ~[\r\n]* -> skip ;
WS : [ \t\r\n]+ -> skip ;
