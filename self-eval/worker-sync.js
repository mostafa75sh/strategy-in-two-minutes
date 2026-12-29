var __defProp = Object.defineProperty;
var __returnValue = (v) => v;
function __exportSetter(name, newValue) {
  this[name] = __returnValue.bind(null, newValue);
}
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, {
      get: all[name],
      enumerable: true,
      configurable: true,
      set: __exportSetter.bind(all, name)
    });
};

// src/platform/schema.ts
var exports_schema = {};
__export(exports_schema, {
  accessKeys: () => accessKeys,
  contentBackups: () => contentBackups,
  domainPayloads: () => domainPayloads,
  domainState: () => domainState,
  entries: () => entries,
  keyVault: () => keyVault,
  libraryBackups: () => libraryBackups,
  loginEvents: () => loginEvents,
  settings: () => settings,
  syncMeta: () => syncMeta,
  wrappedKeys: () => wrappedKeys
});

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/entity.js
var entityKind = Symbol.for("drizzle:entityKind");
var hasOwnEntityKind = Symbol.for("drizzle:hasOwnEntityKind");
function is(value, type) {
  if (!value || typeof value !== "object") {
    return false;
  }
  if (value instanceof type) {
    return true;
  }
  if (!Object.prototype.hasOwnProperty.call(type, entityKind)) {
    throw new Error(`Class "${type.name ?? "<unknown>"}" doesn't look like a Drizzle entity. If this is incorrect and the class is provided by Drizzle, please report this as a bug.`);
  }
  let cls = Object.getPrototypeOf(value).constructor;
  if (cls) {
    while (cls) {
      if (entityKind in cls && cls[entityKind] === type[entityKind]) {
        return true;
      }
      cls = Object.getPrototypeOf(cls);
    }
  }
  return false;
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/logger.js
class ConsoleLogWriter {
  static [entityKind] = "ConsoleLogWriter";
  write(message) {
    console.log(message);
  }
}

class DefaultLogger {
  static [entityKind] = "DefaultLogger";
  writer;
  constructor(config) {
    this.writer = config?.writer ?? new ConsoleLogWriter;
  }
  logQuery(query, params) {
    const stringifiedParams = params.map((p) => {
      try {
        return JSON.stringify(p);
      } catch {
        return String(p);
      }
    });
    const paramsStr = stringifiedParams.length ? ` -- params: [${stringifiedParams.join(", ")}]` : "";
    this.writer.write(`Query: ${query}${paramsStr}`);
  }
}

class NoopLogger {
  static [entityKind] = "NoopLogger";
  logQuery() {}
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/table.utils.js
var TableName = Symbol.for("drizzle:Name");

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/table.js
var Schema = Symbol.for("drizzle:Schema");
var Columns = Symbol.for("drizzle:Columns");
var ExtraConfigColumns = Symbol.for("drizzle:ExtraConfigColumns");
var OriginalName = Symbol.for("drizzle:OriginalName");
var BaseName = Symbol.for("drizzle:BaseName");
var IsAlias = Symbol.for("drizzle:IsAlias");
var ExtraConfigBuilder = Symbol.for("drizzle:ExtraConfigBuilder");
var IsDrizzleTable = Symbol.for("drizzle:IsDrizzleTable");

class Table {
  static [entityKind] = "Table";
  static Symbol = {
    Name: TableName,
    Schema,
    OriginalName,
    Columns,
    ExtraConfigColumns,
    BaseName,
    IsAlias,
    ExtraConfigBuilder
  };
  [TableName];
  [OriginalName];
  [Schema];
  [Columns];
  [ExtraConfigColumns];
  [BaseName];
  [IsAlias] = false;
  [IsDrizzleTable] = true;
  [ExtraConfigBuilder] = undefined;
  constructor(name, schema, baseName) {
    this[TableName] = this[OriginalName] = name;
    this[Schema] = schema;
    this[BaseName] = baseName;
  }
}
function getTableName(table) {
  return table[TableName];
}
function getTableUniqueName(table) {
  return `${table[Schema] ?? "public"}.${table[TableName]}`;
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/column.js
class Column {
  constructor(table, config) {
    this.table = table;
    this.config = config;
    this.name = config.name;
    this.keyAsName = config.keyAsName;
    this.notNull = config.notNull;
    this.default = config.default;
    this.defaultFn = config.defaultFn;
    this.onUpdateFn = config.onUpdateFn;
    this.hasDefault = config.hasDefault;
    this.primary = config.primaryKey;
    this.isUnique = config.isUnique;
    this.uniqueName = config.uniqueName;
    this.uniqueType = config.uniqueType;
    this.dataType = config.dataType;
    this.columnType = config.columnType;
    this.generated = config.generated;
    this.generatedIdentity = config.generatedIdentity;
  }
  static [entityKind] = "Column";
  name;
  keyAsName;
  primary;
  notNull;
  default;
  defaultFn;
  onUpdateFn;
  hasDefault;
  isUnique;
  uniqueName;
  uniqueType;
  dataType;
  columnType;
  enumValues = undefined;
  generated = undefined;
  generatedIdentity = undefined;
  config;
  mapFromDriverValue(value) {
    return value;
  }
  mapToDriverValue(value) {
    return value;
  }
  shouldDisableInsert() {
    return this.config.generated !== undefined && this.config.generated.type !== "byDefault";
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/column-builder.js
class ColumnBuilder {
  static [entityKind] = "ColumnBuilder";
  config;
  constructor(name, dataType, columnType) {
    this.config = {
      name,
      keyAsName: name === "",
      notNull: false,
      default: undefined,
      hasDefault: false,
      primaryKey: false,
      isUnique: false,
      uniqueName: undefined,
      uniqueType: undefined,
      dataType,
      columnType,
      generated: undefined
    };
  }
  $type() {
    return this;
  }
  notNull() {
    this.config.notNull = true;
    return this;
  }
  default(value) {
    this.config.default = value;
    this.config.hasDefault = true;
    return this;
  }
  $defaultFn(fn) {
    this.config.defaultFn = fn;
    this.config.hasDefault = true;
    return this;
  }
  $default = this.$defaultFn;
  $onUpdateFn(fn) {
    this.config.onUpdateFn = fn;
    this.config.hasDefault = true;
    return this;
  }
  $onUpdate = this.$onUpdateFn;
  primaryKey() {
    this.config.primaryKey = true;
    this.config.notNull = true;
    return this;
  }
  setName(name) {
    if (this.config.name !== "")
      return;
    this.config.name = name;
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/tracing-utils.js
function iife(fn, ...args) {
  return fn(...args);
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/pg-core/columns/enum.js
var isPgEnumSym = Symbol.for("drizzle:isPgEnum");
function isPgEnum(obj) {
  return !!obj && typeof obj === "function" && isPgEnumSym in obj && obj[isPgEnumSym] === true;
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/subquery.js
class Subquery {
  static [entityKind] = "Subquery";
  constructor(sql, fields, alias, isWith = false, usedTables = []) {
    this._ = {
      brand: "Subquery",
      sql,
      selectedFields: fields,
      alias,
      isWith,
      usedTables
    };
  }
}

class WithSubquery extends Subquery {
  static [entityKind] = "WithSubquery";
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/version.js
var version = "0.45.2";

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/tracing.js
var otel;
var rawTracer;
var tracer = {
  startActiveSpan(name, fn) {
    if (!otel) {
      return fn();
    }
    if (!rawTracer) {
      rawTracer = otel.trace.getTracer("drizzle-orm", version);
    }
    return iife((otel2, rawTracer2) => rawTracer2.startActiveSpan(name, (span) => {
      try {
        return fn(span);
      } catch (e) {
        span.setStatus({
          code: otel2.SpanStatusCode.ERROR,
          message: e instanceof Error ? e.message : "Unknown error"
        });
        throw e;
      } finally {
        span.end();
      }
    }), otel, rawTracer);
  }
};

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/view-common.js
var ViewBaseConfig = Symbol.for("drizzle:ViewBaseConfig");

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sql/sql.js
function isSQLWrapper(value) {
  return value !== null && value !== undefined && typeof value.getSQL === "function";
}
function mergeQueries(queries) {
  const result = { sql: "", params: [] };
  for (const query of queries) {
    result.sql += query.sql;
    result.params.push(...query.params);
    if (query.typings?.length) {
      if (!result.typings) {
        result.typings = [];
      }
      result.typings.push(...query.typings);
    }
  }
  return result;
}

class StringChunk {
  static [entityKind] = "StringChunk";
  value;
  constructor(value) {
    this.value = Array.isArray(value) ? value : [value];
  }
  getSQL() {
    return new SQL([this]);
  }
}

class SQL {
  constructor(queryChunks) {
    this.queryChunks = queryChunks;
    for (const chunk of queryChunks) {
      if (is(chunk, Table)) {
        const schemaName = chunk[Table.Symbol.Schema];
        this.usedTables.push(schemaName === undefined ? chunk[Table.Symbol.Name] : schemaName + "." + chunk[Table.Symbol.Name]);
      }
    }
  }
  static [entityKind] = "SQL";
  decoder = noopDecoder;
  shouldInlineParams = false;
  usedTables = [];
  append(query) {
    this.queryChunks.push(...query.queryChunks);
    return this;
  }
  toQuery(config) {
    return tracer.startActiveSpan("drizzle.buildSQL", (span) => {
      const query = this.buildQueryFromSourceParams(this.queryChunks, config);
      span?.setAttributes({
        "drizzle.query.text": query.sql,
        "drizzle.query.params": JSON.stringify(query.params)
      });
      return query;
    });
  }
  buildQueryFromSourceParams(chunks, _config) {
    const config = Object.assign({}, _config, {
      inlineParams: _config.inlineParams || this.shouldInlineParams,
      paramStartIndex: _config.paramStartIndex || { value: 0 }
    });
    const {
      casing,
      escapeName,
      escapeParam,
      prepareTyping,
      inlineParams,
      paramStartIndex
    } = config;
    return mergeQueries(chunks.map((chunk) => {
      if (is(chunk, StringChunk)) {
        return { sql: chunk.value.join(""), params: [] };
      }
      if (is(chunk, Name)) {
        return { sql: escapeName(chunk.value), params: [] };
      }
      if (chunk === undefined) {
        return { sql: "", params: [] };
      }
      if (Array.isArray(chunk)) {
        const result = [new StringChunk("(")];
        for (const [i, p] of chunk.entries()) {
          result.push(p);
          if (i < chunk.length - 1) {
            result.push(new StringChunk(", "));
          }
        }
        result.push(new StringChunk(")"));
        return this.buildQueryFromSourceParams(result, config);
      }
      if (is(chunk, SQL)) {
        return this.buildQueryFromSourceParams(chunk.queryChunks, {
          ...config,
          inlineParams: inlineParams || chunk.shouldInlineParams
        });
      }
      if (is(chunk, Table)) {
        const schemaName = chunk[Table.Symbol.Schema];
        const tableName = chunk[Table.Symbol.Name];
        return {
          sql: schemaName === undefined || chunk[IsAlias] ? escapeName(tableName) : escapeName(schemaName) + "." + escapeName(tableName),
          params: []
        };
      }
      if (is(chunk, Column)) {
        const columnName = casing.getColumnCasing(chunk);
        if (_config.invokeSource === "indexes") {
          return { sql: escapeName(columnName), params: [] };
        }
        const schemaName = chunk.table[Table.Symbol.Schema];
        return {
          sql: chunk.table[IsAlias] || schemaName === undefined ? escapeName(chunk.table[Table.Symbol.Name]) + "." + escapeName(columnName) : escapeName(schemaName) + "." + escapeName(chunk.table[Table.Symbol.Name]) + "." + escapeName(columnName),
          params: []
        };
      }
      if (is(chunk, View)) {
        const schemaName = chunk[ViewBaseConfig].schema;
        const viewName = chunk[ViewBaseConfig].name;
        return {
          sql: schemaName === undefined || chunk[ViewBaseConfig].isAlias ? escapeName(viewName) : escapeName(schemaName) + "." + escapeName(viewName),
          params: []
        };
      }
      if (is(chunk, Param)) {
        if (is(chunk.value, Placeholder)) {
          return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
        }
        const mappedValue = chunk.value === null ? null : chunk.encoder.mapToDriverValue(chunk.value);
        if (is(mappedValue, SQL)) {
          return this.buildQueryFromSourceParams([mappedValue], config);
        }
        if (inlineParams) {
          return { sql: this.mapInlineParam(mappedValue, config), params: [] };
        }
        let typings = ["none"];
        if (prepareTyping) {
          typings = [prepareTyping(chunk.encoder)];
        }
        return { sql: escapeParam(paramStartIndex.value++, mappedValue), params: [mappedValue], typings };
      }
      if (is(chunk, Placeholder)) {
        return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
      }
      if (is(chunk, SQL.Aliased) && chunk.fieldAlias !== undefined) {
        return { sql: escapeName(chunk.fieldAlias), params: [] };
      }
      if (is(chunk, Subquery)) {
        if (chunk._.isWith) {
          return { sql: escapeName(chunk._.alias), params: [] };
        }
        return this.buildQueryFromSourceParams([
          new StringChunk("("),
          chunk._.sql,
          new StringChunk(") "),
          new Name(chunk._.alias)
        ], config);
      }
      if (isPgEnum(chunk)) {
        if (chunk.schema) {
          return { sql: escapeName(chunk.schema) + "." + escapeName(chunk.enumName), params: [] };
        }
        return { sql: escapeName(chunk.enumName), params: [] };
      }
      if (isSQLWrapper(chunk)) {
        if (chunk.shouldOmitSQLParens?.()) {
          return this.buildQueryFromSourceParams([chunk.getSQL()], config);
        }
        return this.buildQueryFromSourceParams([
          new StringChunk("("),
          chunk.getSQL(),
          new StringChunk(")")
        ], config);
      }
      if (inlineParams) {
        return { sql: this.mapInlineParam(chunk, config), params: [] };
      }
      return { sql: escapeParam(paramStartIndex.value++, chunk), params: [chunk], typings: ["none"] };
    }));
  }
  mapInlineParam(chunk, { escapeString }) {
    if (chunk === null) {
      return "null";
    }
    if (typeof chunk === "number" || typeof chunk === "boolean") {
      return chunk.toString();
    }
    if (typeof chunk === "string") {
      return escapeString(chunk);
    }
    if (typeof chunk === "object") {
      const mappedValueAsString = chunk.toString();
      if (mappedValueAsString === "[object Object]") {
        return escapeString(JSON.stringify(chunk));
      }
      return escapeString(mappedValueAsString);
    }
    throw new Error("Unexpected param value: " + chunk);
  }
  getSQL() {
    return this;
  }
  as(alias) {
    if (alias === undefined) {
      return this;
    }
    return new SQL.Aliased(this, alias);
  }
  mapWith(decoder) {
    this.decoder = typeof decoder === "function" ? { mapFromDriverValue: decoder } : decoder;
    return this;
  }
  inlineParams() {
    this.shouldInlineParams = true;
    return this;
  }
  if(condition) {
    return condition ? this : undefined;
  }
}

class Name {
  constructor(value) {
    this.value = value;
  }
  static [entityKind] = "Name";
  brand;
  getSQL() {
    return new SQL([this]);
  }
}
function isDriverValueEncoder(value) {
  return typeof value === "object" && value !== null && "mapToDriverValue" in value && typeof value.mapToDriverValue === "function";
}
var noopDecoder = {
  mapFromDriverValue: (value) => value
};
var noopEncoder = {
  mapToDriverValue: (value) => value
};
var noopMapper = {
  ...noopDecoder,
  ...noopEncoder
};

class Param {
  constructor(value, encoder = noopEncoder) {
    this.value = value;
    this.encoder = encoder;
  }
  static [entityKind] = "Param";
  brand;
  getSQL() {
    return new SQL([this]);
  }
}
function sql(strings, ...params) {
  const queryChunks = [];
  if (params.length > 0 || strings.length > 0 && strings[0] !== "") {
    queryChunks.push(new StringChunk(strings[0]));
  }
  for (const [paramIndex, param2] of params.entries()) {
    queryChunks.push(param2, new StringChunk(strings[paramIndex + 1]));
  }
  return new SQL(queryChunks);
}
((sql2) => {
  function empty() {
    return new SQL([]);
  }
  sql2.empty = empty;
  function fromList(list) {
    return new SQL(list);
  }
  sql2.fromList = fromList;
  function raw(str) {
    return new SQL([new StringChunk(str)]);
  }
  sql2.raw = raw;
  function join(chunks, separator) {
    const result = [];
    for (const [i, chunk] of chunks.entries()) {
      if (i > 0 && separator !== undefined) {
        result.push(separator);
      }
      result.push(chunk);
    }
    return new SQL(result);
  }
  sql2.join = join;
  function identifier(value) {
    return new Name(value);
  }
  sql2.identifier = identifier;
  function placeholder2(name2) {
    return new Placeholder(name2);
  }
  sql2.placeholder = placeholder2;
  function param2(value, encoder) {
    return new Param(value, encoder);
  }
  sql2.param = param2;
})(sql || (sql = {}));
((SQL2) => {

  class Aliased {
    constructor(sql2, fieldAlias) {
      this.sql = sql2;
      this.fieldAlias = fieldAlias;
    }
    static [entityKind] = "SQL.Aliased";
    isSelectionField = false;
    getSQL() {
      return this.sql;
    }
    clone() {
      return new Aliased(this.sql, this.fieldAlias);
    }
  }
  SQL2.Aliased = Aliased;
})(SQL || (SQL = {}));

class Placeholder {
  constructor(name2) {
    this.name = name2;
  }
  static [entityKind] = "Placeholder";
  getSQL() {
    return new SQL([this]);
  }
}
function fillPlaceholders(params, values) {
  return params.map((p) => {
    if (is(p, Placeholder)) {
      if (!(p.name in values)) {
        throw new Error(`No value for placeholder "${p.name}" was provided`);
      }
      return values[p.name];
    }
    if (is(p, Param) && is(p.value, Placeholder)) {
      if (!(p.value.name in values)) {
        throw new Error(`No value for placeholder "${p.value.name}" was provided`);
      }
      return p.encoder.mapToDriverValue(values[p.value.name]);
    }
    return p;
  });
}
var IsDrizzleView = Symbol.for("drizzle:IsDrizzleView");

class View {
  static [entityKind] = "View";
  [ViewBaseConfig];
  [IsDrizzleView] = true;
  constructor({ name: name2, schema, selectedFields, query }) {
    this[ViewBaseConfig] = {
      name: name2,
      originalName: name2,
      schema,
      selectedFields,
      query,
      isExisting: !query,
      isAlias: false
    };
  }
  getSQL() {
    return new SQL([this]);
  }
}
Column.prototype.getSQL = function() {
  return new SQL([this]);
};
Table.prototype.getSQL = function() {
  return new SQL([this]);
};
Subquery.prototype.getSQL = function() {
  return new SQL([this]);
};

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/utils.js
function mapResultRow(columns, row, joinsNotNullableMap) {
  const nullifyMap = {};
  const result = columns.reduce((result2, { path, field }, columnIndex) => {
    let decoder;
    if (is(field, Column)) {
      decoder = field;
    } else if (is(field, SQL)) {
      decoder = field.decoder;
    } else if (is(field, Subquery)) {
      decoder = field._.sql.decoder;
    } else {
      decoder = field.sql.decoder;
    }
    let node = result2;
    for (const [pathChunkIndex, pathChunk] of path.entries()) {
      if (pathChunkIndex < path.length - 1) {
        if (!(pathChunk in node)) {
          node[pathChunk] = {};
        }
        node = node[pathChunk];
      } else {
        const rawValue = row[columnIndex];
        const value = node[pathChunk] = rawValue === null ? null : decoder.mapFromDriverValue(rawValue);
        if (joinsNotNullableMap && is(field, Column) && path.length === 2) {
          const objectName = path[0];
          if (!(objectName in nullifyMap)) {
            nullifyMap[objectName] = value === null ? getTableName(field.table) : false;
          } else if (typeof nullifyMap[objectName] === "string" && nullifyMap[objectName] !== getTableName(field.table)) {
            nullifyMap[objectName] = false;
          }
        }
      }
    }
    return result2;
  }, {});
  if (joinsNotNullableMap && Object.keys(nullifyMap).length > 0) {
    for (const [objectName, tableName] of Object.entries(nullifyMap)) {
      if (typeof tableName === "string" && !joinsNotNullableMap[tableName]) {
        result[objectName] = null;
      }
    }
  }
  return result;
}
function orderSelectedFields(fields, pathPrefix) {
  return Object.entries(fields).reduce((result, [name, field]) => {
    if (typeof name !== "string") {
      return result;
    }
    const newPath = pathPrefix ? [...pathPrefix, name] : [name];
    if (is(field, Column) || is(field, SQL) || is(field, SQL.Aliased) || is(field, Subquery)) {
      result.push({ path: newPath, field });
    } else if (is(field, Table)) {
      result.push(...orderSelectedFields(field[Table.Symbol.Columns], newPath));
    } else {
      result.push(...orderSelectedFields(field, newPath));
    }
    return result;
  }, []);
}
function haveSameKeys(left, right) {
  const leftKeys = Object.keys(left);
  const rightKeys = Object.keys(right);
  if (leftKeys.length !== rightKeys.length) {
    return false;
  }
  for (const [index, key] of leftKeys.entries()) {
    if (key !== rightKeys[index]) {
      return false;
    }
  }
  return true;
}
function mapUpdateSet(table, values) {
  const entries = Object.entries(values).filter(([, value]) => value !== undefined).map(([key, value]) => {
    if (is(value, SQL) || is(value, Column)) {
      return [key, value];
    } else {
      return [key, new Param(value, table[Table.Symbol.Columns][key])];
    }
  });
  if (entries.length === 0) {
    throw new Error("No values to set");
  }
  return Object.fromEntries(entries);
}
function applyMixins(baseClass, extendedClasses) {
  for (const extendedClass of extendedClasses) {
    for (const name of Object.getOwnPropertyNames(extendedClass.prototype)) {
      if (name === "constructor")
        continue;
      Object.defineProperty(baseClass.prototype, name, Object.getOwnPropertyDescriptor(extendedClass.prototype, name) || /* @__PURE__ */ Object.create(null));
    }
  }
}
function getTableColumns(table) {
  return table[Table.Symbol.Columns];
}
function getTableLikeName(table) {
  return is(table, Subquery) ? table._.alias : is(table, View) ? table[ViewBaseConfig].name : is(table, SQL) ? undefined : table[Table.Symbol.IsAlias] ? table[Table.Symbol.Name] : table[Table.Symbol.BaseName];
}
function getColumnNameAndConfig(a, b) {
  return {
    name: typeof a === "string" && a.length > 0 ? a : "",
    config: typeof a === "object" ? a : b
  };
}
var textDecoder = typeof TextDecoder === "undefined" ? null : new TextDecoder;

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/pg-core/table.js
var InlineForeignKeys = Symbol.for("drizzle:PgInlineForeignKeys");
var EnableRLS = Symbol.for("drizzle:EnableRLS");

class PgTable extends Table {
  static [entityKind] = "PgTable";
  static Symbol = Object.assign({}, Table.Symbol, {
    InlineForeignKeys,
    EnableRLS
  });
  [InlineForeignKeys] = [];
  [EnableRLS] = false;
  [Table.Symbol.ExtraConfigBuilder] = undefined;
  [Table.Symbol.ExtraConfigColumns] = {};
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/pg-core/primary-keys.js
class PrimaryKeyBuilder {
  static [entityKind] = "PgPrimaryKeyBuilder";
  columns;
  name;
  constructor(columns, name) {
    this.columns = columns;
    this.name = name;
  }
  build(table) {
    return new PrimaryKey(table, this.columns, this.name);
  }
}

class PrimaryKey {
  constructor(table, columns, name) {
    this.table = table;
    this.columns = columns;
    this.name = name;
  }
  static [entityKind] = "PgPrimaryKey";
  columns;
  name;
  getName() {
    return this.name ?? `${this.table[PgTable.Symbol.Name]}_${this.columns.map((column) => column.name).join("_")}_pk`;
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sql/expressions/conditions.js
function bindIfParam(value, column) {
  if (isDriverValueEncoder(column) && !isSQLWrapper(value) && !is(value, Param) && !is(value, Placeholder) && !is(value, Column) && !is(value, Table) && !is(value, View)) {
    return new Param(value, column);
  }
  return value;
}
var eq = (left, right) => {
  return sql`${left} = ${bindIfParam(right, left)}`;
};
var ne = (left, right) => {
  return sql`${left} <> ${bindIfParam(right, left)}`;
};
function and(...unfilteredConditions) {
  const conditions = unfilteredConditions.filter((c) => c !== undefined);
  if (conditions.length === 0) {
    return;
  }
  if (conditions.length === 1) {
    return new SQL(conditions);
  }
  return new SQL([
    new StringChunk("("),
    sql.join(conditions, new StringChunk(" and ")),
    new StringChunk(")")
  ]);
}
function or(...unfilteredConditions) {
  const conditions = unfilteredConditions.filter((c) => c !== undefined);
  if (conditions.length === 0) {
    return;
  }
  if (conditions.length === 1) {
    return new SQL(conditions);
  }
  return new SQL([
    new StringChunk("("),
    sql.join(conditions, new StringChunk(" or ")),
    new StringChunk(")")
  ]);
}
function not(condition) {
  return sql`not ${condition}`;
}
var gt = (left, right) => {
  return sql`${left} > ${bindIfParam(right, left)}`;
};
var gte = (left, right) => {
  return sql`${left} >= ${bindIfParam(right, left)}`;
};
var lt = (left, right) => {
  return sql`${left} < ${bindIfParam(right, left)}`;
};
var lte = (left, right) => {
  return sql`${left} <= ${bindIfParam(right, left)}`;
};
function inArray(column, values) {
  if (Array.isArray(values)) {
    if (values.length === 0) {
      return sql`false`;
    }
    return sql`${column} in ${values.map((v) => bindIfParam(v, column))}`;
  }
  return sql`${column} in ${bindIfParam(values, column)}`;
}
function notInArray(column, values) {
  if (Array.isArray(values)) {
    if (values.length === 0) {
      return sql`true`;
    }
    return sql`${column} not in ${values.map((v) => bindIfParam(v, column))}`;
  }
  return sql`${column} not in ${bindIfParam(values, column)}`;
}
function isNull(value) {
  return sql`${value} is null`;
}
function isNotNull(value) {
  return sql`${value} is not null`;
}
function exists(subquery) {
  return sql`exists ${subquery}`;
}
function notExists(subquery) {
  return sql`not exists ${subquery}`;
}
function between(column, min, max) {
  return sql`${column} between ${bindIfParam(min, column)} and ${bindIfParam(max, column)}`;
}
function notBetween(column, min, max) {
  return sql`${column} not between ${bindIfParam(min, column)} and ${bindIfParam(max, column)}`;
}
function like(column, value) {
  return sql`${column} like ${value}`;
}
function notLike(column, value) {
  return sql`${column} not like ${value}`;
}
function ilike(column, value) {
  return sql`${column} ilike ${value}`;
}
function notIlike(column, value) {
  return sql`${column} not ilike ${value}`;
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sql/expressions/select.js
function asc(column) {
  return sql`${column} asc`;
}
function desc(column) {
  return sql`${column} desc`;
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/relations.js
class Relation {
  constructor(sourceTable, referencedTable, relationName) {
    this.sourceTable = sourceTable;
    this.referencedTable = referencedTable;
    this.relationName = relationName;
    this.referencedTableName = referencedTable[Table.Symbol.Name];
  }
  static [entityKind] = "Relation";
  referencedTableName;
  fieldName;
}

class Relations {
  constructor(table, config) {
    this.table = table;
    this.config = config;
  }
  static [entityKind] = "Relations";
}

class One extends Relation {
  constructor(sourceTable, referencedTable, config, isNullable) {
    super(sourceTable, referencedTable, config?.relationName);
    this.config = config;
    this.isNullable = isNullable;
  }
  static [entityKind] = "One";
  withFieldName(fieldName) {
    const relation = new One(this.sourceTable, this.referencedTable, this.config, this.isNullable);
    relation.fieldName = fieldName;
    return relation;
  }
}

class Many extends Relation {
  constructor(sourceTable, referencedTable, config) {
    super(sourceTable, referencedTable, config?.relationName);
    this.config = config;
  }
  static [entityKind] = "Many";
  withFieldName(fieldName) {
    const relation = new Many(this.sourceTable, this.referencedTable, this.config);
    relation.fieldName = fieldName;
    return relation;
  }
}
function getOperators() {
  return {
    and,
    between,
    eq,
    exists,
    gt,
    gte,
    ilike,
    inArray,
    isNull,
    isNotNull,
    like,
    lt,
    lte,
    ne,
    not,
    notBetween,
    notExists,
    notLike,
    notIlike,
    notInArray,
    or,
    sql
  };
}
function getOrderByOperators() {
  return {
    sql,
    asc,
    desc
  };
}
function extractTablesRelationalConfig(schema, configHelpers) {
  if (Object.keys(schema).length === 1 && "default" in schema && !is(schema["default"], Table)) {
    schema = schema["default"];
  }
  const tableNamesMap = {};
  const relationsBuffer = {};
  const tablesConfig = {};
  for (const [key, value] of Object.entries(schema)) {
    if (is(value, Table)) {
      const dbName = getTableUniqueName(value);
      const bufferedRelations = relationsBuffer[dbName];
      tableNamesMap[dbName] = key;
      tablesConfig[key] = {
        tsName: key,
        dbName: value[Table.Symbol.Name],
        schema: value[Table.Symbol.Schema],
        columns: value[Table.Symbol.Columns],
        relations: bufferedRelations?.relations ?? {},
        primaryKey: bufferedRelations?.primaryKey ?? []
      };
      for (const column of Object.values(value[Table.Symbol.Columns])) {
        if (column.primary) {
          tablesConfig[key].primaryKey.push(column);
        }
      }
      const extraConfig = value[Table.Symbol.ExtraConfigBuilder]?.(value[Table.Symbol.ExtraConfigColumns]);
      if (extraConfig) {
        for (const configEntry of Object.values(extraConfig)) {
          if (is(configEntry, PrimaryKeyBuilder)) {
            tablesConfig[key].primaryKey.push(...configEntry.columns);
          }
        }
      }
    } else if (is(value, Relations)) {
      const dbName = getTableUniqueName(value.table);
      const tableName = tableNamesMap[dbName];
      const relations2 = value.config(configHelpers(value.table));
      let primaryKey;
      for (const [relationName, relation] of Object.entries(relations2)) {
        if (tableName) {
          const tableConfig = tablesConfig[tableName];
          tableConfig.relations[relationName] = relation;
          if (primaryKey) {
            tableConfig.primaryKey.push(...primaryKey);
          }
        } else {
          if (!(dbName in relationsBuffer)) {
            relationsBuffer[dbName] = {
              relations: {},
              primaryKey
            };
          }
          relationsBuffer[dbName].relations[relationName] = relation;
        }
      }
    }
  }
  return { tables: tablesConfig, tableNamesMap };
}
function createOne(sourceTable) {
  return function one(table, config) {
    return new One(sourceTable, table, config, config?.fields.reduce((res, f) => res && f.notNull, true) ?? false);
  };
}
function createMany(sourceTable) {
  return function many(referencedTable, config) {
    return new Many(sourceTable, referencedTable, config);
  };
}
function normalizeRelation(schema, tableNamesMap, relation) {
  if (is(relation, One) && relation.config) {
    return {
      fields: relation.config.fields,
      references: relation.config.references
    };
  }
  const referencedTableTsName = tableNamesMap[getTableUniqueName(relation.referencedTable)];
  if (!referencedTableTsName) {
    throw new Error(`Table "${relation.referencedTable[Table.Symbol.Name]}" not found in schema`);
  }
  const referencedTableConfig = schema[referencedTableTsName];
  if (!referencedTableConfig) {
    throw new Error(`Table "${referencedTableTsName}" not found in schema`);
  }
  const sourceTable = relation.sourceTable;
  const sourceTableTsName = tableNamesMap[getTableUniqueName(sourceTable)];
  if (!sourceTableTsName) {
    throw new Error(`Table "${sourceTable[Table.Symbol.Name]}" not found in schema`);
  }
  const reverseRelations = [];
  for (const referencedTableRelation of Object.values(referencedTableConfig.relations)) {
    if (relation.relationName && relation !== referencedTableRelation && referencedTableRelation.relationName === relation.relationName || !relation.relationName && referencedTableRelation.referencedTable === relation.sourceTable) {
      reverseRelations.push(referencedTableRelation);
    }
  }
  if (reverseRelations.length > 1) {
    throw relation.relationName ? new Error(`There are multiple relations with name "${relation.relationName}" in table "${referencedTableTsName}"`) : new Error(`There are multiple relations between "${referencedTableTsName}" and "${relation.sourceTable[Table.Symbol.Name]}". Please specify relation name`);
  }
  if (reverseRelations[0] && is(reverseRelations[0], One) && reverseRelations[0].config) {
    return {
      fields: reverseRelations[0].config.references,
      references: reverseRelations[0].config.fields
    };
  }
  throw new Error(`There is not enough information to infer relation "${sourceTableTsName}.${relation.fieldName}"`);
}
function createTableRelationsHelpers(sourceTable) {
  return {
    one: createOne(sourceTable),
    many: createMany(sourceTable)
  };
}
function mapRelationalRow(tablesConfig, tableConfig, row, buildQueryResultSelection, mapColumnValue = (value) => value) {
  const result = {};
  for (const [
    selectionItemIndex,
    selectionItem
  ] of buildQueryResultSelection.entries()) {
    if (selectionItem.isJson) {
      const relation = tableConfig.relations[selectionItem.tsKey];
      const rawSubRows = row[selectionItemIndex];
      const subRows = typeof rawSubRows === "string" ? JSON.parse(rawSubRows) : rawSubRows;
      result[selectionItem.tsKey] = is(relation, One) ? subRows && mapRelationalRow(tablesConfig, tablesConfig[selectionItem.relationTableTsKey], subRows, selectionItem.selection, mapColumnValue) : subRows.map((subRow) => mapRelationalRow(tablesConfig, tablesConfig[selectionItem.relationTableTsKey], subRow, selectionItem.selection, mapColumnValue));
    } else {
      const value = mapColumnValue(row[selectionItemIndex]);
      const field = selectionItem.field;
      let decoder;
      if (is(field, Column)) {
        decoder = field;
      } else if (is(field, SQL)) {
        decoder = field.decoder;
      } else {
        decoder = field.sql.decoder;
      }
      result[selectionItem.tsKey] = value === null ? null : decoder.mapFromDriverValue(value);
    }
  }
  return result;
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/alias.js
class ColumnAliasProxyHandler {
  constructor(table) {
    this.table = table;
  }
  static [entityKind] = "ColumnAliasProxyHandler";
  get(columnObj, prop) {
    if (prop === "table") {
      return this.table;
    }
    return columnObj[prop];
  }
}

class TableAliasProxyHandler {
  constructor(alias, replaceOriginalName) {
    this.alias = alias;
    this.replaceOriginalName = replaceOriginalName;
  }
  static [entityKind] = "TableAliasProxyHandler";
  get(target, prop) {
    if (prop === Table.Symbol.IsAlias) {
      return true;
    }
    if (prop === Table.Symbol.Name) {
      return this.alias;
    }
    if (this.replaceOriginalName && prop === Table.Symbol.OriginalName) {
      return this.alias;
    }
    if (prop === ViewBaseConfig) {
      return {
        ...target[ViewBaseConfig],
        name: this.alias,
        isAlias: true
      };
    }
    if (prop === Table.Symbol.Columns) {
      const columns = target[Table.Symbol.Columns];
      if (!columns) {
        return columns;
      }
      const proxiedColumns = {};
      Object.keys(columns).map((key) => {
        proxiedColumns[key] = new Proxy(columns[key], new ColumnAliasProxyHandler(new Proxy(target, this)));
      });
      return proxiedColumns;
    }
    const value = target[prop];
    if (is(value, Column)) {
      return new Proxy(value, new ColumnAliasProxyHandler(new Proxy(target, this)));
    }
    return value;
  }
}
function aliasedTable(table, tableAlias) {
  return new Proxy(table, new TableAliasProxyHandler(tableAlias, false));
}
function aliasedTableColumn(column, tableAlias) {
  return new Proxy(column, new ColumnAliasProxyHandler(new Proxy(column.table, new TableAliasProxyHandler(tableAlias, false))));
}
function mapColumnsInAliasedSQLToAlias(query, alias) {
  return new SQL.Aliased(mapColumnsInSQLToAlias(query.sql, alias), query.fieldAlias);
}
function mapColumnsInSQLToAlias(query, alias) {
  return sql.join(query.queryChunks.map((c) => {
    if (is(c, Column)) {
      return aliasedTableColumn(c, alias);
    }
    if (is(c, SQL)) {
      return mapColumnsInSQLToAlias(c, alias);
    }
    if (is(c, SQL.Aliased)) {
      return mapColumnsInAliasedSQLToAlias(c, alias);
    }
    return c;
  }));
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/selection-proxy.js
class SelectionProxyHandler {
  static [entityKind] = "SelectionProxyHandler";
  config;
  constructor(config) {
    this.config = { ...config };
  }
  get(subquery, prop) {
    if (prop === "_") {
      return {
        ...subquery["_"],
        selectedFields: new Proxy(subquery._.selectedFields, this)
      };
    }
    if (prop === ViewBaseConfig) {
      return {
        ...subquery[ViewBaseConfig],
        selectedFields: new Proxy(subquery[ViewBaseConfig].selectedFields, this)
      };
    }
    if (typeof prop === "symbol") {
      return subquery[prop];
    }
    const columns = is(subquery, Subquery) ? subquery._.selectedFields : is(subquery, View) ? subquery[ViewBaseConfig].selectedFields : subquery;
    const value = columns[prop];
    if (is(value, SQL.Aliased)) {
      if (this.config.sqlAliasedBehavior === "sql" && !value.isSelectionField) {
        return value.sql;
      }
      const newValue = value.clone();
      newValue.isSelectionField = true;
      return newValue;
    }
    if (is(value, SQL)) {
      if (this.config.sqlBehavior === "sql") {
        return value;
      }
      throw new Error(`You tried to reference "${prop}" field from a subquery, which is a raw SQL field, but it doesn't have an alias declared. Please add an alias to the field using ".as('alias')" method.`);
    }
    if (is(value, Column)) {
      if (this.config.alias) {
        return new Proxy(value, new ColumnAliasProxyHandler(new Proxy(value.table, new TableAliasProxyHandler(this.config.alias, this.config.replaceOriginalName ?? false))));
      }
      return value;
    }
    if (typeof value !== "object" || value === null) {
      return value;
    }
    return new Proxy(value, new SelectionProxyHandler(this.config));
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/query-promise.js
class QueryPromise {
  static [entityKind] = "QueryPromise";
  [Symbol.toStringTag] = "QueryPromise";
  catch(onRejected) {
    return this.then(undefined, onRejected);
  }
  finally(onFinally) {
    return this.then((value) => {
      onFinally?.();
      return value;
    }, (reason) => {
      onFinally?.();
      throw reason;
    });
  }
  then(onFulfilled, onRejected) {
    return this.execute().then(onFulfilled, onRejected);
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/foreign-keys.js
class ForeignKeyBuilder {
  static [entityKind] = "SQLiteForeignKeyBuilder";
  reference;
  _onUpdate;
  _onDelete;
  constructor(config, actions) {
    this.reference = () => {
      const { name, columns, foreignColumns } = config();
      return { name, columns, foreignTable: foreignColumns[0].table, foreignColumns };
    };
    if (actions) {
      this._onUpdate = actions.onUpdate;
      this._onDelete = actions.onDelete;
    }
  }
  onUpdate(action) {
    this._onUpdate = action;
    return this;
  }
  onDelete(action) {
    this._onDelete = action;
    return this;
  }
  build(table) {
    return new ForeignKey(table, this);
  }
}

class ForeignKey {
  constructor(table, builder) {
    this.table = table;
    this.reference = builder.reference;
    this.onUpdate = builder._onUpdate;
    this.onDelete = builder._onDelete;
  }
  static [entityKind] = "SQLiteForeignKey";
  reference;
  onUpdate;
  onDelete;
  getName() {
    const { name, columns, foreignColumns } = this.reference();
    const columnNames = columns.map((column) => column.name);
    const foreignColumnNames = foreignColumns.map((column) => column.name);
    const chunks = [
      this.table[TableName],
      ...columnNames,
      foreignColumns[0].table[TableName],
      ...foreignColumnNames
    ];
    return name ?? `${chunks.join("_")}_fk`;
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/unique-constraint.js
function uniqueKeyName(table, columns) {
  return `${table[TableName]}_${columns.join("_")}_unique`;
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/columns/common.js
class SQLiteColumnBuilder extends ColumnBuilder {
  static [entityKind] = "SQLiteColumnBuilder";
  foreignKeyConfigs = [];
  references(ref, actions = {}) {
    this.foreignKeyConfigs.push({ ref, actions });
    return this;
  }
  unique(name) {
    this.config.isUnique = true;
    this.config.uniqueName = name;
    return this;
  }
  generatedAlwaysAs(as, config) {
    this.config.generated = {
      as,
      type: "always",
      mode: config?.mode ?? "virtual"
    };
    return this;
  }
  buildForeignKeys(column, table) {
    return this.foreignKeyConfigs.map(({ ref, actions }) => {
      return ((ref2, actions2) => {
        const builder = new ForeignKeyBuilder(() => {
          const foreignColumn = ref2();
          return { columns: [column], foreignColumns: [foreignColumn] };
        });
        if (actions2.onUpdate) {
          builder.onUpdate(actions2.onUpdate);
        }
        if (actions2.onDelete) {
          builder.onDelete(actions2.onDelete);
        }
        return builder.build(table);
      })(ref, actions);
    });
  }
}

class SQLiteColumn extends Column {
  constructor(table, config) {
    if (!config.uniqueName) {
      config.uniqueName = uniqueKeyName(table, [config.name]);
    }
    super(table, config);
    this.table = table;
  }
  static [entityKind] = "SQLiteColumn";
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/columns/blob.js
class SQLiteBigIntBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBigIntBuilder";
  constructor(name) {
    super(name, "bigint", "SQLiteBigInt");
  }
  build(table) {
    return new SQLiteBigInt(table, this.config);
  }
}

class SQLiteBigInt extends SQLiteColumn {
  static [entityKind] = "SQLiteBigInt";
  getSQLType() {
    return "blob";
  }
  mapFromDriverValue(value) {
    if (typeof Buffer !== "undefined" && Buffer.from) {
      const buf = Buffer.isBuffer(value) ? value : value instanceof ArrayBuffer ? Buffer.from(value) : value.buffer ? Buffer.from(value.buffer, value.byteOffset, value.byteLength) : Buffer.from(value);
      return BigInt(buf.toString("utf8"));
    }
    return BigInt(textDecoder.decode(value));
  }
  mapToDriverValue(value) {
    return Buffer.from(value.toString());
  }
}

class SQLiteBlobJsonBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBlobJsonBuilder";
  constructor(name) {
    super(name, "json", "SQLiteBlobJson");
  }
  build(table) {
    return new SQLiteBlobJson(table, this.config);
  }
}

class SQLiteBlobJson extends SQLiteColumn {
  static [entityKind] = "SQLiteBlobJson";
  getSQLType() {
    return "blob";
  }
  mapFromDriverValue(value) {
    if (typeof Buffer !== "undefined" && Buffer.from) {
      const buf = Buffer.isBuffer(value) ? value : value instanceof ArrayBuffer ? Buffer.from(value) : value.buffer ? Buffer.from(value.buffer, value.byteOffset, value.byteLength) : Buffer.from(value);
      return JSON.parse(buf.toString("utf8"));
    }
    return JSON.parse(textDecoder.decode(value));
  }
  mapToDriverValue(value) {
    return Buffer.from(JSON.stringify(value));
  }
}

class SQLiteBlobBufferBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBlobBufferBuilder";
  constructor(name) {
    super(name, "buffer", "SQLiteBlobBuffer");
  }
  build(table) {
    return new SQLiteBlobBuffer(table, this.config);
  }
}

class SQLiteBlobBuffer extends SQLiteColumn {
  static [entityKind] = "SQLiteBlobBuffer";
  mapFromDriverValue(value) {
    if (Buffer.isBuffer(value)) {
      return value;
    }
    return Buffer.from(value);
  }
  getSQLType() {
    return "blob";
  }
}
function blob(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config?.mode === "json") {
    return new SQLiteBlobJsonBuilder(name);
  }
  if (config?.mode === "bigint") {
    return new SQLiteBigIntBuilder(name);
  }
  return new SQLiteBlobBufferBuilder(name);
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/columns/custom.js
class SQLiteCustomColumnBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteCustomColumnBuilder";
  constructor(name, fieldConfig, customTypeParams) {
    super(name, "custom", "SQLiteCustomColumn");
    this.config.fieldConfig = fieldConfig;
    this.config.customTypeParams = customTypeParams;
  }
  build(table) {
    return new SQLiteCustomColumn(table, this.config);
  }
}

class SQLiteCustomColumn extends SQLiteColumn {
  static [entityKind] = "SQLiteCustomColumn";
  sqlName;
  mapTo;
  mapFrom;
  constructor(table, config) {
    super(table, config);
    this.sqlName = config.customTypeParams.dataType(config.fieldConfig);
    this.mapTo = config.customTypeParams.toDriver;
    this.mapFrom = config.customTypeParams.fromDriver;
  }
  getSQLType() {
    return this.sqlName;
  }
  mapFromDriverValue(value) {
    return typeof this.mapFrom === "function" ? this.mapFrom(value) : value;
  }
  mapToDriverValue(value) {
    return typeof this.mapTo === "function" ? this.mapTo(value) : value;
  }
}
function customType(customTypeParams) {
  return (a, b) => {
    const { name, config } = getColumnNameAndConfig(a, b);
    return new SQLiteCustomColumnBuilder(name, config, customTypeParams);
  };
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/columns/integer.js
class SQLiteBaseIntegerBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteBaseIntegerBuilder";
  constructor(name, dataType, columnType) {
    super(name, dataType, columnType);
    this.config.autoIncrement = false;
  }
  primaryKey(config) {
    if (config?.autoIncrement) {
      this.config.autoIncrement = true;
    }
    this.config.hasDefault = true;
    return super.primaryKey();
  }
}

class SQLiteBaseInteger extends SQLiteColumn {
  static [entityKind] = "SQLiteBaseInteger";
  autoIncrement = this.config.autoIncrement;
  getSQLType() {
    return "integer";
  }
}

class SQLiteIntegerBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteIntegerBuilder";
  constructor(name) {
    super(name, "number", "SQLiteInteger");
  }
  build(table) {
    return new SQLiteInteger(table, this.config);
  }
}

class SQLiteInteger extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteInteger";
}

class SQLiteTimestampBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteTimestampBuilder";
  constructor(name, mode) {
    super(name, "date", "SQLiteTimestamp");
    this.config.mode = mode;
  }
  defaultNow() {
    return this.default(sql`(cast((julianday('now') - 2440587.5)*86400000 as integer))`);
  }
  build(table) {
    return new SQLiteTimestamp(table, this.config);
  }
}

class SQLiteTimestamp extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteTimestamp";
  mode = this.config.mode;
  mapFromDriverValue(value) {
    if (this.config.mode === "timestamp") {
      return new Date(value * 1000);
    }
    return new Date(value);
  }
  mapToDriverValue(value) {
    const unix = value.getTime();
    if (this.config.mode === "timestamp") {
      return Math.floor(unix / 1000);
    }
    return unix;
  }
}

class SQLiteBooleanBuilder extends SQLiteBaseIntegerBuilder {
  static [entityKind] = "SQLiteBooleanBuilder";
  constructor(name, mode) {
    super(name, "boolean", "SQLiteBoolean");
    this.config.mode = mode;
  }
  build(table) {
    return new SQLiteBoolean(table, this.config);
  }
}

class SQLiteBoolean extends SQLiteBaseInteger {
  static [entityKind] = "SQLiteBoolean";
  mode = this.config.mode;
  mapFromDriverValue(value) {
    return Number(value) === 1;
  }
  mapToDriverValue(value) {
    return value ? 1 : 0;
  }
}
function integer(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config?.mode === "timestamp" || config?.mode === "timestamp_ms") {
    return new SQLiteTimestampBuilder(name, config.mode);
  }
  if (config?.mode === "boolean") {
    return new SQLiteBooleanBuilder(name, config.mode);
  }
  return new SQLiteIntegerBuilder(name);
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/columns/numeric.js
class SQLiteNumericBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericBuilder";
  constructor(name) {
    super(name, "string", "SQLiteNumeric");
  }
  build(table) {
    return new SQLiteNumeric(table, this.config);
  }
}

class SQLiteNumeric extends SQLiteColumn {
  static [entityKind] = "SQLiteNumeric";
  mapFromDriverValue(value) {
    if (typeof value === "string")
      return value;
    return String(value);
  }
  getSQLType() {
    return "numeric";
  }
}

class SQLiteNumericNumberBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericNumberBuilder";
  constructor(name) {
    super(name, "number", "SQLiteNumericNumber");
  }
  build(table) {
    return new SQLiteNumericNumber(table, this.config);
  }
}

class SQLiteNumericNumber extends SQLiteColumn {
  static [entityKind] = "SQLiteNumericNumber";
  mapFromDriverValue(value) {
    if (typeof value === "number")
      return value;
    return Number(value);
  }
  mapToDriverValue = String;
  getSQLType() {
    return "numeric";
  }
}

class SQLiteNumericBigIntBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteNumericBigIntBuilder";
  constructor(name) {
    super(name, "bigint", "SQLiteNumericBigInt");
  }
  build(table) {
    return new SQLiteNumericBigInt(table, this.config);
  }
}

class SQLiteNumericBigInt extends SQLiteColumn {
  static [entityKind] = "SQLiteNumericBigInt";
  mapFromDriverValue = BigInt;
  mapToDriverValue = String;
  getSQLType() {
    return "numeric";
  }
}
function numeric(a, b) {
  const { name, config } = getColumnNameAndConfig(a, b);
  const mode = config?.mode;
  return mode === "number" ? new SQLiteNumericNumberBuilder(name) : mode === "bigint" ? new SQLiteNumericBigIntBuilder(name) : new SQLiteNumericBuilder(name);
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/columns/real.js
class SQLiteRealBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteRealBuilder";
  constructor(name) {
    super(name, "number", "SQLiteReal");
  }
  build(table) {
    return new SQLiteReal(table, this.config);
  }
}

class SQLiteReal extends SQLiteColumn {
  static [entityKind] = "SQLiteReal";
  getSQLType() {
    return "real";
  }
}
function real(name) {
  return new SQLiteRealBuilder(name ?? "");
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/columns/text.js
class SQLiteTextBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteTextBuilder";
  constructor(name, config) {
    super(name, "string", "SQLiteText");
    this.config.enumValues = config.enum;
    this.config.length = config.length;
  }
  build(table) {
    return new SQLiteText(table, this.config);
  }
}

class SQLiteText extends SQLiteColumn {
  static [entityKind] = "SQLiteText";
  enumValues = this.config.enumValues;
  length = this.config.length;
  constructor(table, config) {
    super(table, config);
  }
  getSQLType() {
    return `text${this.config.length ? `(${this.config.length})` : ""}`;
  }
}

class SQLiteTextJsonBuilder extends SQLiteColumnBuilder {
  static [entityKind] = "SQLiteTextJsonBuilder";
  constructor(name) {
    super(name, "json", "SQLiteTextJson");
  }
  build(table) {
    return new SQLiteTextJson(table, this.config);
  }
}

class SQLiteTextJson extends SQLiteColumn {
  static [entityKind] = "SQLiteTextJson";
  getSQLType() {
    return "text";
  }
  mapFromDriverValue(value) {
    return JSON.parse(value);
  }
  mapToDriverValue(value) {
    return JSON.stringify(value);
  }
}
function text(a, b = {}) {
  const { name, config } = getColumnNameAndConfig(a, b);
  if (config.mode === "json") {
    return new SQLiteTextJsonBuilder(name);
  }
  return new SQLiteTextBuilder(name, config);
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/columns/all.js
function getSQLiteColumnBuilders() {
  return {
    blob,
    customType,
    integer,
    numeric,
    real,
    text
  };
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/table.js
var InlineForeignKeys2 = Symbol.for("drizzle:SQLiteInlineForeignKeys");

class SQLiteTable extends Table {
  static [entityKind] = "SQLiteTable";
  static Symbol = Object.assign({}, Table.Symbol, {
    InlineForeignKeys: InlineForeignKeys2
  });
  [Table.Symbol.Columns];
  [InlineForeignKeys2] = [];
  [Table.Symbol.ExtraConfigBuilder] = undefined;
}
function sqliteTableBase(name, columns, extraConfig, schema, baseName = name) {
  const rawTable = new SQLiteTable(name, schema, baseName);
  const parsedColumns = typeof columns === "function" ? columns(getSQLiteColumnBuilders()) : columns;
  const builtColumns = Object.fromEntries(Object.entries(parsedColumns).map(([name2, colBuilderBase]) => {
    const colBuilder = colBuilderBase;
    colBuilder.setName(name2);
    const column = colBuilder.build(rawTable);
    rawTable[InlineForeignKeys2].push(...colBuilder.buildForeignKeys(column, rawTable));
    return [name2, column];
  }));
  const table = Object.assign(rawTable, builtColumns);
  table[Table.Symbol.Columns] = builtColumns;
  table[Table.Symbol.ExtraConfigColumns] = builtColumns;
  if (extraConfig) {
    table[SQLiteTable.Symbol.ExtraConfigBuilder] = extraConfig;
  }
  return table;
}
var sqliteTable = (name, columns, extraConfig) => {
  return sqliteTableBase(name, columns, extraConfig);
};

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/primary-keys.js
function primaryKey(...config) {
  if (config[0].columns) {
    return new PrimaryKeyBuilder2(config[0].columns, config[0].name);
  }
  return new PrimaryKeyBuilder2(config);
}

class PrimaryKeyBuilder2 {
  static [entityKind] = "SQLitePrimaryKeyBuilder";
  columns;
  name;
  constructor(columns, name) {
    this.columns = columns;
    this.name = name;
  }
  build(table) {
    return new PrimaryKey2(table, this.columns, this.name);
  }
}

class PrimaryKey2 {
  constructor(table, columns, name) {
    this.table = table;
    this.columns = columns;
    this.name = name;
  }
  static [entityKind] = "SQLitePrimaryKey";
  columns;
  name;
  getName() {
    return this.name ?? `${this.table[SQLiteTable.Symbol.Name]}_${this.columns.map((column) => column.name).join("_")}_pk`;
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/utils.js
function extractUsedTable(table) {
  if (is(table, SQLiteTable)) {
    return [`${table[Table.Symbol.BaseName]}`];
  }
  if (is(table, Subquery)) {
    return table._.usedTables ?? [];
  }
  if (is(table, SQL)) {
    return table.usedTables ?? [];
  }
  return [];
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/query-builders/delete.js
class SQLiteDeleteBase extends QueryPromise {
  constructor(table, session, dialect, withList) {
    super();
    this.table = table;
    this.session = session;
    this.dialect = dialect;
    this.config = { table, withList };
  }
  static [entityKind] = "SQLiteDelete";
  config;
  where(where) {
    this.config.where = where;
    return this;
  }
  orderBy(...columns) {
    if (typeof columns[0] === "function") {
      const orderBy = columns[0](new Proxy(this.config.table[Table.Symbol.Columns], new SelectionProxyHandler({ sqlAliasedBehavior: "alias", sqlBehavior: "sql" })));
      const orderByArray = Array.isArray(orderBy) ? orderBy : [orderBy];
      this.config.orderBy = orderByArray;
    } else {
      const orderByArray = columns;
      this.config.orderBy = orderByArray;
    }
    return this;
  }
  limit(limit) {
    this.config.limit = limit;
    return this;
  }
  returning(fields = this.table[SQLiteTable.Symbol.Columns]) {
    this.config.returning = orderSelectedFields(fields);
    return this;
  }
  getSQL() {
    return this.dialect.buildDeleteQuery(this.config);
  }
  toSQL() {
    const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
    return rest;
  }
  _prepare(isOneTimeQuery = true) {
    return this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](this.dialect.sqlToQuery(this.getSQL()), this.config.returning, this.config.returning ? "all" : "run", true, undefined, {
      type: "delete",
      tables: extractUsedTable(this.config.table)
    });
  }
  prepare() {
    return this._prepare(false);
  }
  run = (placeholderValues) => {
    return this._prepare().run(placeholderValues);
  };
  all = (placeholderValues) => {
    return this._prepare().all(placeholderValues);
  };
  get = (placeholderValues) => {
    return this._prepare().get(placeholderValues);
  };
  values = (placeholderValues) => {
    return this._prepare().values(placeholderValues);
  };
  async execute(placeholderValues) {
    return this._prepare().execute(placeholderValues);
  }
  $dynamic() {
    return this;
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/casing.js
function toSnakeCase(input) {
  const words = input.replace(/['\u2019]/g, "").match(/[\da-z]+|[A-Z]+(?![a-z])|[A-Z][\da-z]+/g) ?? [];
  return words.map((word) => word.toLowerCase()).join("_");
}
function toCamelCase(input) {
  const words = input.replace(/['\u2019]/g, "").match(/[\da-z]+|[A-Z]+(?![a-z])|[A-Z][\da-z]+/g) ?? [];
  return words.reduce((acc, word, i) => {
    const formattedWord = i === 0 ? word.toLowerCase() : `${word[0].toUpperCase()}${word.slice(1)}`;
    return acc + formattedWord;
  }, "");
}
function noopCase(input) {
  return input;
}

class CasingCache {
  static [entityKind] = "CasingCache";
  cache = {};
  cachedTables = {};
  convert;
  constructor(casing) {
    this.convert = casing === "snake_case" ? toSnakeCase : casing === "camelCase" ? toCamelCase : noopCase;
  }
  getColumnCasing(column) {
    if (!column.keyAsName)
      return column.name;
    const schema = column.table[Table.Symbol.Schema] ?? "public";
    const tableName = column.table[Table.Symbol.OriginalName];
    const key = `${schema}.${tableName}.${column.name}`;
    if (!this.cache[key]) {
      this.cacheTable(column.table);
    }
    return this.cache[key];
  }
  cacheTable(table) {
    const schema = table[Table.Symbol.Schema] ?? "public";
    const tableName = table[Table.Symbol.OriginalName];
    const tableKey = `${schema}.${tableName}`;
    if (!this.cachedTables[tableKey]) {
      for (const column of Object.values(table[Table.Symbol.Columns])) {
        const columnKey = `${tableKey}.${column.name}`;
        this.cache[columnKey] = this.convert(column.name);
      }
      this.cachedTables[tableKey] = true;
    }
  }
  clearCache() {
    this.cache = {};
    this.cachedTables = {};
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/errors.js
class DrizzleError extends Error {
  static [entityKind] = "DrizzleError";
  constructor({ message, cause }) {
    super(message);
    this.name = "DrizzleError";
    this.cause = cause;
  }
}

class DrizzleQueryError extends Error {
  constructor(query, params, cause) {
    super(`Failed query: ${query}
params: ${params}`);
    this.query = query;
    this.params = params;
    this.cause = cause;
    Error.captureStackTrace(this, DrizzleQueryError);
    if (cause)
      this.cause = cause;
  }
}

class TransactionRollbackError extends DrizzleError {
  static [entityKind] = "TransactionRollbackError";
  constructor() {
    super({ message: "Rollback" });
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sql/functions/aggregate.js
function count(expression) {
  return sql`count(${expression || sql.raw("*")})`.mapWith(Number);
}
function max(expression) {
  return sql`max(${expression})`.mapWith(is(expression, Column) ? expression : String);
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/view-base.js
class SQLiteViewBase extends View {
  static [entityKind] = "SQLiteViewBase";
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/dialect.js
class SQLiteDialect {
  static [entityKind] = "SQLiteDialect";
  casing;
  constructor(config) {
    this.casing = new CasingCache(config?.casing);
  }
  escapeName(name) {
    return `"${name.replace(/"/g, '""')}"`;
  }
  escapeParam(_num) {
    return "?";
  }
  escapeString(str) {
    return `'${str.replace(/'/g, "''")}'`;
  }
  buildWithCTE(queries) {
    if (!queries?.length)
      return;
    const withSqlChunks = [sql`with `];
    for (const [i, w] of queries.entries()) {
      withSqlChunks.push(sql`${sql.identifier(w._.alias)} as (${w._.sql})`);
      if (i < queries.length - 1) {
        withSqlChunks.push(sql`, `);
      }
    }
    withSqlChunks.push(sql` `);
    return sql.join(withSqlChunks);
  }
  buildDeleteQuery({
    table,
    where,
    returning,
    withList,
    limit,
    orderBy
  }) {
    const withSql = this.buildWithCTE(withList);
    const returningSql = returning ? sql` returning ${this.buildSelection(returning, { isSingleTable: true })}` : undefined;
    const whereSql = where ? sql` where ${where}` : undefined;
    const orderBySql = this.buildOrderBy(orderBy);
    const limitSql = this.buildLimit(limit);
    return sql`${withSql}delete from ${table}${whereSql}${returningSql}${orderBySql}${limitSql}`;
  }
  buildUpdateSet(table, set) {
    const tableColumns = table[Table.Symbol.Columns];
    const columnNames = Object.keys(tableColumns).filter((colName) => set[colName] !== undefined || tableColumns[colName]?.onUpdateFn !== undefined);
    const setSize = columnNames.length;
    return sql.join(columnNames.flatMap((colName, i) => {
      const col = tableColumns[colName];
      const onUpdateFnResult = col.onUpdateFn?.();
      const value = set[colName] ?? (is(onUpdateFnResult, SQL) ? onUpdateFnResult : sql.param(onUpdateFnResult, col));
      const res = sql`${sql.identifier(this.casing.getColumnCasing(col))} = ${value}`;
      if (i < setSize - 1) {
        return [res, sql.raw(", ")];
      }
      return [res];
    }));
  }
  buildUpdateQuery({
    table,
    set,
    where,
    returning,
    withList,
    joins,
    from,
    limit,
    orderBy
  }) {
    const withSql = this.buildWithCTE(withList);
    const setSql = this.buildUpdateSet(table, set);
    const fromSql = from && sql.join([sql.raw(" from "), this.buildFromTable(from)]);
    const joinsSql = this.buildJoins(joins);
    const returningSql = returning ? sql` returning ${this.buildSelection(returning, { isSingleTable: true })}` : undefined;
    const whereSql = where ? sql` where ${where}` : undefined;
    const orderBySql = this.buildOrderBy(orderBy);
    const limitSql = this.buildLimit(limit);
    return sql`${withSql}update ${table} set ${setSql}${fromSql}${joinsSql}${whereSql}${returningSql}${orderBySql}${limitSql}`;
  }
  buildSelection(fields, { isSingleTable = false } = {}) {
    const columnsLen = fields.length;
    const chunks = fields.flatMap(({ field }, i) => {
      const chunk = [];
      if (is(field, SQL.Aliased) && field.isSelectionField) {
        chunk.push(sql.identifier(field.fieldAlias));
      } else if (is(field, SQL.Aliased) || is(field, SQL)) {
        const query = is(field, SQL.Aliased) ? field.sql : field;
        if (isSingleTable) {
          chunk.push(new SQL(query.queryChunks.map((c) => {
            if (is(c, Column)) {
              return sql.identifier(this.casing.getColumnCasing(c));
            }
            return c;
          })));
        } else {
          chunk.push(query);
        }
        if (is(field, SQL.Aliased)) {
          chunk.push(sql` as ${sql.identifier(field.fieldAlias)}`);
        }
      } else if (is(field, Column)) {
        const tableName = field.table[Table.Symbol.Name];
        if (field.columnType === "SQLiteNumericBigInt") {
          if (isSingleTable) {
            chunk.push(sql`cast(${sql.identifier(this.casing.getColumnCasing(field))} as text)`);
          } else {
            chunk.push(sql`cast(${sql.identifier(tableName)}.${sql.identifier(this.casing.getColumnCasing(field))} as text)`);
          }
        } else {
          if (isSingleTable) {
            chunk.push(sql.identifier(this.casing.getColumnCasing(field)));
          } else {
            chunk.push(sql`${sql.identifier(tableName)}.${sql.identifier(this.casing.getColumnCasing(field))}`);
          }
        }
      } else if (is(field, Subquery)) {
        const entries = Object.entries(field._.selectedFields);
        if (entries.length === 1) {
          const entry = entries[0][1];
          const fieldDecoder = is(entry, SQL) ? entry.decoder : is(entry, Column) ? { mapFromDriverValue: (v) => entry.mapFromDriverValue(v) } : entry.sql.decoder;
          if (fieldDecoder)
            field._.sql.decoder = fieldDecoder;
        }
        chunk.push(field);
      }
      if (i < columnsLen - 1) {
        chunk.push(sql`, `);
      }
      return chunk;
    });
    return sql.join(chunks);
  }
  buildJoins(joins) {
    if (!joins || joins.length === 0) {
      return;
    }
    const joinsArray = [];
    if (joins) {
      for (const [index, joinMeta] of joins.entries()) {
        if (index === 0) {
          joinsArray.push(sql` `);
        }
        const table = joinMeta.table;
        const onSql = joinMeta.on ? sql` on ${joinMeta.on}` : undefined;
        if (is(table, SQLiteTable)) {
          const tableName = table[SQLiteTable.Symbol.Name];
          const tableSchema = table[SQLiteTable.Symbol.Schema];
          const origTableName = table[SQLiteTable.Symbol.OriginalName];
          const alias = tableName === origTableName ? undefined : joinMeta.alias;
          joinsArray.push(sql`${sql.raw(joinMeta.joinType)} join ${tableSchema ? sql`${sql.identifier(tableSchema)}.` : undefined}${sql.identifier(origTableName)}${alias && sql` ${sql.identifier(alias)}`}${onSql}`);
        } else {
          joinsArray.push(sql`${sql.raw(joinMeta.joinType)} join ${table}${onSql}`);
        }
        if (index < joins.length - 1) {
          joinsArray.push(sql` `);
        }
      }
    }
    return sql.join(joinsArray);
  }
  buildLimit(limit) {
    return typeof limit === "object" || typeof limit === "number" && limit >= 0 ? sql` limit ${limit}` : undefined;
  }
  buildOrderBy(orderBy) {
    const orderByList = [];
    if (orderBy) {
      for (const [index, orderByValue] of orderBy.entries()) {
        orderByList.push(orderByValue);
        if (index < orderBy.length - 1) {
          orderByList.push(sql`, `);
        }
      }
    }
    return orderByList.length > 0 ? sql` order by ${sql.join(orderByList)}` : undefined;
  }
  buildFromTable(table) {
    if (is(table, Table) && table[Table.Symbol.IsAlias]) {
      return sql`${sql`${sql.identifier(table[Table.Symbol.Schema] ?? "")}.`.if(table[Table.Symbol.Schema])}${sql.identifier(table[Table.Symbol.OriginalName])} ${sql.identifier(table[Table.Symbol.Name])}`;
    }
    return table;
  }
  buildSelectQuery({
    withList,
    fields,
    fieldsFlat,
    where,
    having,
    table,
    joins,
    orderBy,
    groupBy,
    limit,
    offset,
    distinct,
    setOperators
  }) {
    const fieldsList = fieldsFlat ?? orderSelectedFields(fields);
    for (const f of fieldsList) {
      if (is(f.field, Column) && getTableName(f.field.table) !== (is(table, Subquery) ? table._.alias : is(table, SQLiteViewBase) ? table[ViewBaseConfig].name : is(table, SQL) ? undefined : getTableName(table)) && !((table2) => joins?.some(({ alias }) => alias === (table2[Table.Symbol.IsAlias] ? getTableName(table2) : table2[Table.Symbol.BaseName])))(f.field.table)) {
        const tableName = getTableName(f.field.table);
        throw new Error(`Your "${f.path.join("->")}" field references a column "${tableName}"."${f.field.name}", but the table "${tableName}" is not part of the query! Did you forget to join it?`);
      }
    }
    const isSingleTable = !joins || joins.length === 0;
    const withSql = this.buildWithCTE(withList);
    const distinctSql = distinct ? sql` distinct` : undefined;
    const selection = this.buildSelection(fieldsList, { isSingleTable });
    const tableSql = this.buildFromTable(table);
    const joinsSql = this.buildJoins(joins);
    const whereSql = where ? sql` where ${where}` : undefined;
    const havingSql = having ? sql` having ${having}` : undefined;
    const groupByList = [];
    if (groupBy) {
      for (const [index, groupByValue] of groupBy.entries()) {
        groupByList.push(groupByValue);
        if (index < groupBy.length - 1) {
          groupByList.push(sql`, `);
        }
      }
    }
    const groupBySql = groupByList.length > 0 ? sql` group by ${sql.join(groupByList)}` : undefined;
    const orderBySql = this.buildOrderBy(orderBy);
    const limitSql = this.buildLimit(limit);
    const offsetSql = offset ? sql` offset ${offset}` : undefined;
    const finalQuery = sql`${withSql}select${distinctSql} ${selection} from ${tableSql}${joinsSql}${whereSql}${groupBySql}${havingSql}${orderBySql}${limitSql}${offsetSql}`;
    if (setOperators.length > 0) {
      return this.buildSetOperations(finalQuery, setOperators);
    }
    return finalQuery;
  }
  buildSetOperations(leftSelect, setOperators) {
    const [setOperator, ...rest] = setOperators;
    if (!setOperator) {
      throw new Error("Cannot pass undefined values to any set operator");
    }
    if (rest.length === 0) {
      return this.buildSetOperationQuery({ leftSelect, setOperator });
    }
    return this.buildSetOperations(this.buildSetOperationQuery({ leftSelect, setOperator }), rest);
  }
  buildSetOperationQuery({
    leftSelect,
    setOperator: { type, isAll, rightSelect, limit, orderBy, offset }
  }) {
    const leftChunk = sql`${leftSelect.getSQL()} `;
    const rightChunk = sql`${rightSelect.getSQL()}`;
    let orderBySql;
    if (orderBy && orderBy.length > 0) {
      const orderByValues = [];
      for (const singleOrderBy of orderBy) {
        if (is(singleOrderBy, SQLiteColumn)) {
          orderByValues.push(sql.identifier(singleOrderBy.name));
        } else if (is(singleOrderBy, SQL)) {
          for (let i = 0;i < singleOrderBy.queryChunks.length; i++) {
            const chunk = singleOrderBy.queryChunks[i];
            if (is(chunk, SQLiteColumn)) {
              singleOrderBy.queryChunks[i] = sql.identifier(this.casing.getColumnCasing(chunk));
            }
          }
          orderByValues.push(sql`${singleOrderBy}`);
        } else {
          orderByValues.push(sql`${singleOrderBy}`);
        }
      }
      orderBySql = sql` order by ${sql.join(orderByValues, sql`, `)}`;
    }
    const limitSql = typeof limit === "object" || typeof limit === "number" && limit >= 0 ? sql` limit ${limit}` : undefined;
    const operatorChunk = sql.raw(`${type} ${isAll ? "all " : ""}`);
    const offsetSql = offset ? sql` offset ${offset}` : undefined;
    return sql`${leftChunk}${operatorChunk}${rightChunk}${orderBySql}${limitSql}${offsetSql}`;
  }
  buildInsertQuery({
    table,
    values: valuesOrSelect,
    onConflict,
    returning,
    withList,
    select
  }) {
    const valuesSqlList = [];
    const columns = table[Table.Symbol.Columns];
    const colEntries = Object.entries(columns).filter(([_, col]) => !col.shouldDisableInsert());
    const insertOrder = colEntries.map(([, column]) => sql.identifier(this.casing.getColumnCasing(column)));
    if (select) {
      const select2 = valuesOrSelect;
      if (is(select2, SQL)) {
        valuesSqlList.push(select2);
      } else {
        valuesSqlList.push(select2.getSQL());
      }
    } else {
      const values = valuesOrSelect;
      valuesSqlList.push(sql.raw("values "));
      for (const [valueIndex, value] of values.entries()) {
        const valueList = [];
        for (const [fieldName, col] of colEntries) {
          const colValue = value[fieldName];
          if (colValue === undefined || is(colValue, Param) && colValue.value === undefined) {
            let defaultValue;
            if (col.default !== null && col.default !== undefined) {
              defaultValue = is(col.default, SQL) ? col.default : sql.param(col.default, col);
            } else if (col.defaultFn !== undefined) {
              const defaultFnResult = col.defaultFn();
              defaultValue = is(defaultFnResult, SQL) ? defaultFnResult : sql.param(defaultFnResult, col);
            } else if (!col.default && col.onUpdateFn !== undefined) {
              const onUpdateFnResult = col.onUpdateFn();
              defaultValue = is(onUpdateFnResult, SQL) ? onUpdateFnResult : sql.param(onUpdateFnResult, col);
            } else {
              defaultValue = sql`null`;
            }
            valueList.push(defaultValue);
          } else {
            valueList.push(colValue);
          }
        }
        valuesSqlList.push(valueList);
        if (valueIndex < values.length - 1) {
          valuesSqlList.push(sql`, `);
        }
      }
    }
    const withSql = this.buildWithCTE(withList);
    const valuesSql = sql.join(valuesSqlList);
    const returningSql = returning ? sql` returning ${this.buildSelection(returning, { isSingleTable: true })}` : undefined;
    const onConflictSql = onConflict?.length ? sql.join(onConflict) : undefined;
    return sql`${withSql}insert into ${table} ${insertOrder} ${valuesSql}${onConflictSql}${returningSql}`;
  }
  sqlToQuery(sql2, invokeSource) {
    return sql2.toQuery({
      casing: this.casing,
      escapeName: this.escapeName,
      escapeParam: this.escapeParam,
      escapeString: this.escapeString,
      invokeSource
    });
  }
  buildRelationalQuery({
    fullSchema,
    schema,
    tableNamesMap,
    table,
    tableConfig,
    queryConfig: config,
    tableAlias,
    nestedQueryRelation,
    joinOn
  }) {
    let selection = [];
    let limit, offset, orderBy = [], where;
    const joins = [];
    if (config === true) {
      const selectionEntries = Object.entries(tableConfig.columns);
      selection = selectionEntries.map(([key, value]) => ({
        dbKey: value.name,
        tsKey: key,
        field: aliasedTableColumn(value, tableAlias),
        relationTableTsKey: undefined,
        isJson: false,
        selection: []
      }));
    } else {
      const aliasedColumns = Object.fromEntries(Object.entries(tableConfig.columns).map(([key, value]) => [
        key,
        aliasedTableColumn(value, tableAlias)
      ]));
      if (config.where) {
        const whereSql = typeof config.where === "function" ? config.where(aliasedColumns, getOperators()) : config.where;
        where = whereSql && mapColumnsInSQLToAlias(whereSql, tableAlias);
      }
      const fieldsSelection = [];
      let selectedColumns = [];
      if (config.columns) {
        let isIncludeMode = false;
        for (const [field, value] of Object.entries(config.columns)) {
          if (value === undefined) {
            continue;
          }
          if (field in tableConfig.columns) {
            if (!isIncludeMode && value === true) {
              isIncludeMode = true;
            }
            selectedColumns.push(field);
          }
        }
        if (selectedColumns.length > 0) {
          selectedColumns = isIncludeMode ? selectedColumns.filter((c) => config.columns?.[c] === true) : Object.keys(tableConfig.columns).filter((key) => !selectedColumns.includes(key));
        }
      } else {
        selectedColumns = Object.keys(tableConfig.columns);
      }
      for (const field of selectedColumns) {
        const column = tableConfig.columns[field];
        fieldsSelection.push({ tsKey: field, value: column });
      }
      let selectedRelations = [];
      if (config.with) {
        selectedRelations = Object.entries(config.with).filter((entry) => !!entry[1]).map(([tsKey, queryConfig]) => ({
          tsKey,
          queryConfig,
          relation: tableConfig.relations[tsKey]
        }));
      }
      let extras;
      if (config.extras) {
        extras = typeof config.extras === "function" ? config.extras(aliasedColumns, { sql }) : config.extras;
        for (const [tsKey, value] of Object.entries(extras)) {
          fieldsSelection.push({
            tsKey,
            value: mapColumnsInAliasedSQLToAlias(value, tableAlias)
          });
        }
      }
      for (const { tsKey, value } of fieldsSelection) {
        selection.push({
          dbKey: is(value, SQL.Aliased) ? value.fieldAlias : tableConfig.columns[tsKey].name,
          tsKey,
          field: is(value, Column) ? aliasedTableColumn(value, tableAlias) : value,
          relationTableTsKey: undefined,
          isJson: false,
          selection: []
        });
      }
      let orderByOrig = typeof config.orderBy === "function" ? config.orderBy(aliasedColumns, getOrderByOperators()) : config.orderBy ?? [];
      if (!Array.isArray(orderByOrig)) {
        orderByOrig = [orderByOrig];
      }
      orderBy = orderByOrig.map((orderByValue) => {
        if (is(orderByValue, Column)) {
          return aliasedTableColumn(orderByValue, tableAlias);
        }
        return mapColumnsInSQLToAlias(orderByValue, tableAlias);
      });
      limit = config.limit;
      offset = config.offset;
      for (const {
        tsKey: selectedRelationTsKey,
        queryConfig: selectedRelationConfigValue,
        relation
      } of selectedRelations) {
        const normalizedRelation = normalizeRelation(schema, tableNamesMap, relation);
        const relationTableName = getTableUniqueName(relation.referencedTable);
        const relationTableTsName = tableNamesMap[relationTableName];
        const relationTableAlias = `${tableAlias}_${selectedRelationTsKey}`;
        const joinOn2 = and(...normalizedRelation.fields.map((field2, i) => eq(aliasedTableColumn(normalizedRelation.references[i], relationTableAlias), aliasedTableColumn(field2, tableAlias))));
        const builtRelation = this.buildRelationalQuery({
          fullSchema,
          schema,
          tableNamesMap,
          table: fullSchema[relationTableTsName],
          tableConfig: schema[relationTableTsName],
          queryConfig: is(relation, One) ? selectedRelationConfigValue === true ? { limit: 1 } : { ...selectedRelationConfigValue, limit: 1 } : selectedRelationConfigValue,
          tableAlias: relationTableAlias,
          joinOn: joinOn2,
          nestedQueryRelation: relation
        });
        const field = sql`(${builtRelation.sql})`.as(selectedRelationTsKey);
        selection.push({
          dbKey: selectedRelationTsKey,
          tsKey: selectedRelationTsKey,
          field,
          relationTableTsKey: relationTableTsName,
          isJson: true,
          selection: builtRelation.selection
        });
      }
    }
    if (selection.length === 0) {
      throw new DrizzleError({
        message: `No fields selected for table "${tableConfig.tsName}" ("${tableAlias}"). You need to have at least one item in "columns", "with" or "extras". If you need to select all columns, omit the "columns" key or set it to undefined.`
      });
    }
    let result;
    where = and(joinOn, where);
    if (nestedQueryRelation) {
      let field = sql`json_array(${sql.join(selection.map(({ field: field2 }) => is(field2, SQLiteColumn) ? sql.identifier(this.casing.getColumnCasing(field2)) : is(field2, SQL.Aliased) ? field2.sql : field2), sql`, `)})`;
      if (is(nestedQueryRelation, Many)) {
        field = sql`coalesce(json_group_array(${field}), json_array())`;
      }
      const nestedSelection = [
        {
          dbKey: "data",
          tsKey: "data",
          field: field.as("data"),
          isJson: true,
          relationTableTsKey: tableConfig.tsName,
          selection
        }
      ];
      const needsSubquery = limit !== undefined || offset !== undefined || orderBy.length > 0;
      if (needsSubquery) {
        result = this.buildSelectQuery({
          table: aliasedTable(table, tableAlias),
          fields: {},
          fieldsFlat: [
            {
              path: [],
              field: sql.raw("*")
            }
          ],
          where,
          limit,
          offset,
          orderBy,
          setOperators: []
        });
        where = undefined;
        limit = undefined;
        offset = undefined;
        orderBy = undefined;
      } else {
        result = aliasedTable(table, tableAlias);
      }
      result = this.buildSelectQuery({
        table: is(result, SQLiteTable) ? result : new Subquery(result, {}, tableAlias),
        fields: {},
        fieldsFlat: nestedSelection.map(({ field: field2 }) => ({
          path: [],
          field: is(field2, Column) ? aliasedTableColumn(field2, tableAlias) : field2
        })),
        joins,
        where,
        limit,
        offset,
        orderBy,
        setOperators: []
      });
    } else {
      result = this.buildSelectQuery({
        table: aliasedTable(table, tableAlias),
        fields: {},
        fieldsFlat: selection.map(({ field }) => ({
          path: [],
          field: is(field, Column) ? aliasedTableColumn(field, tableAlias) : field
        })),
        joins,
        where,
        limit,
        offset,
        orderBy,
        setOperators: []
      });
    }
    return {
      tableTsKey: tableConfig.tsName,
      sql: result,
      selection
    };
  }
}

class SQLiteSyncDialect extends SQLiteDialect {
  static [entityKind] = "SQLiteSyncDialect";
  migrate(migrations, session, config) {
    const migrationsTable = config === undefined ? "__drizzle_migrations" : typeof config === "string" ? "__drizzle_migrations" : config.migrationsTable ?? "__drizzle_migrations";
    const migrationTableCreate = sql`
			CREATE TABLE IF NOT EXISTS ${sql.identifier(migrationsTable)} (
				id SERIAL PRIMARY KEY,
				hash text NOT NULL,
				created_at numeric
			)
		`;
    session.run(migrationTableCreate);
    const dbMigrations = session.values(sql`SELECT id, hash, created_at FROM ${sql.identifier(migrationsTable)} ORDER BY created_at DESC LIMIT 1`);
    const lastDbMigration = dbMigrations[0] ?? undefined;
    session.run(sql`BEGIN`);
    try {
      for (const migration of migrations) {
        if (!lastDbMigration || Number(lastDbMigration[2]) < migration.folderMillis) {
          for (const stmt of migration.sql) {
            session.run(sql.raw(stmt));
          }
          session.run(sql`INSERT INTO ${sql.identifier(migrationsTable)} ("hash", "created_at") VALUES(${migration.hash}, ${migration.folderMillis})`);
        }
      }
      session.run(sql`COMMIT`);
    } catch (e) {
      session.run(sql`ROLLBACK`);
      throw e;
    }
  }
}

class SQLiteAsyncDialect extends SQLiteDialect {
  static [entityKind] = "SQLiteAsyncDialect";
  async migrate(migrations, session, config) {
    const migrationsTable = config === undefined ? "__drizzle_migrations" : typeof config === "string" ? "__drizzle_migrations" : config.migrationsTable ?? "__drizzle_migrations";
    const migrationTableCreate = sql`
			CREATE TABLE IF NOT EXISTS ${sql.identifier(migrationsTable)} (
				id SERIAL PRIMARY KEY,
				hash text NOT NULL,
				created_at numeric
			)
		`;
    await session.run(migrationTableCreate);
    const dbMigrations = await session.values(sql`SELECT id, hash, created_at FROM ${sql.identifier(migrationsTable)} ORDER BY created_at DESC LIMIT 1`);
    const lastDbMigration = dbMigrations[0] ?? undefined;
    await session.transaction(async (tx) => {
      for (const migration of migrations) {
        if (!lastDbMigration || Number(lastDbMigration[2]) < migration.folderMillis) {
          for (const stmt of migration.sql) {
            await tx.run(sql.raw(stmt));
          }
          await tx.run(sql`INSERT INTO ${sql.identifier(migrationsTable)} ("hash", "created_at") VALUES(${migration.hash}, ${migration.folderMillis})`);
        }
      }
    });
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/query-builders/query-builder.js
class TypedQueryBuilder {
  static [entityKind] = "TypedQueryBuilder";
  getSelectedFields() {
    return this._.selectedFields;
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/query-builders/select.js
class SQLiteSelectBuilder {
  static [entityKind] = "SQLiteSelectBuilder";
  fields;
  session;
  dialect;
  withList;
  distinct;
  constructor(config) {
    this.fields = config.fields;
    this.session = config.session;
    this.dialect = config.dialect;
    this.withList = config.withList;
    this.distinct = config.distinct;
  }
  from(source) {
    const isPartialSelect = !!this.fields;
    let fields;
    if (this.fields) {
      fields = this.fields;
    } else if (is(source, Subquery)) {
      fields = Object.fromEntries(Object.keys(source._.selectedFields).map((key) => [key, source[key]]));
    } else if (is(source, SQLiteViewBase)) {
      fields = source[ViewBaseConfig].selectedFields;
    } else if (is(source, SQL)) {
      fields = {};
    } else {
      fields = getTableColumns(source);
    }
    return new SQLiteSelectBase({
      table: source,
      fields,
      isPartialSelect,
      session: this.session,
      dialect: this.dialect,
      withList: this.withList,
      distinct: this.distinct
    });
  }
}

class SQLiteSelectQueryBuilderBase extends TypedQueryBuilder {
  static [entityKind] = "SQLiteSelectQueryBuilder";
  _;
  config;
  joinsNotNullableMap;
  tableName;
  isPartialSelect;
  session;
  dialect;
  cacheConfig = undefined;
  usedTables = /* @__PURE__ */ new Set;
  constructor({ table, fields, isPartialSelect, session, dialect, withList, distinct }) {
    super();
    this.config = {
      withList,
      table,
      fields: { ...fields },
      distinct,
      setOperators: []
    };
    this.isPartialSelect = isPartialSelect;
    this.session = session;
    this.dialect = dialect;
    this._ = {
      selectedFields: fields,
      config: this.config
    };
    this.tableName = getTableLikeName(table);
    this.joinsNotNullableMap = typeof this.tableName === "string" ? { [this.tableName]: true } : {};
    for (const item of extractUsedTable(table))
      this.usedTables.add(item);
  }
  getUsedTables() {
    return [...this.usedTables];
  }
  createJoin(joinType) {
    return (table, on) => {
      const baseTableName = this.tableName;
      const tableName = getTableLikeName(table);
      for (const item of extractUsedTable(table))
        this.usedTables.add(item);
      if (typeof tableName === "string" && this.config.joins?.some((join) => join.alias === tableName)) {
        throw new Error(`Alias "${tableName}" is already used in this query`);
      }
      if (!this.isPartialSelect) {
        if (Object.keys(this.joinsNotNullableMap).length === 1 && typeof baseTableName === "string") {
          this.config.fields = {
            [baseTableName]: this.config.fields
          };
        }
        if (typeof tableName === "string" && !is(table, SQL)) {
          const selection = is(table, Subquery) ? table._.selectedFields : is(table, View) ? table[ViewBaseConfig].selectedFields : table[Table.Symbol.Columns];
          this.config.fields[tableName] = selection;
        }
      }
      if (typeof on === "function") {
        on = on(new Proxy(this.config.fields, new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })));
      }
      if (!this.config.joins) {
        this.config.joins = [];
      }
      this.config.joins.push({ on, table, joinType, alias: tableName });
      if (typeof tableName === "string") {
        switch (joinType) {
          case "left": {
            this.joinsNotNullableMap[tableName] = false;
            break;
          }
          case "right": {
            this.joinsNotNullableMap = Object.fromEntries(Object.entries(this.joinsNotNullableMap).map(([key]) => [key, false]));
            this.joinsNotNullableMap[tableName] = true;
            break;
          }
          case "cross":
          case "inner": {
            this.joinsNotNullableMap[tableName] = true;
            break;
          }
          case "full": {
            this.joinsNotNullableMap = Object.fromEntries(Object.entries(this.joinsNotNullableMap).map(([key]) => [key, false]));
            this.joinsNotNullableMap[tableName] = false;
            break;
          }
        }
      }
      return this;
    };
  }
  leftJoin = this.createJoin("left");
  rightJoin = this.createJoin("right");
  innerJoin = this.createJoin("inner");
  fullJoin = this.createJoin("full");
  crossJoin = this.createJoin("cross");
  createSetOperator(type, isAll) {
    return (rightSelection) => {
      const rightSelect = typeof rightSelection === "function" ? rightSelection(getSQLiteSetOperators()) : rightSelection;
      if (!haveSameKeys(this.getSelectedFields(), rightSelect.getSelectedFields())) {
        throw new Error("Set operator error (union / intersect / except): selected fields are not the same or are in a different order");
      }
      this.config.setOperators.push({ type, isAll, rightSelect });
      return this;
    };
  }
  union = this.createSetOperator("union", false);
  unionAll = this.createSetOperator("union", true);
  intersect = this.createSetOperator("intersect", false);
  except = this.createSetOperator("except", false);
  addSetOperators(setOperators) {
    this.config.setOperators.push(...setOperators);
    return this;
  }
  where(where) {
    if (typeof where === "function") {
      where = where(new Proxy(this.config.fields, new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })));
    }
    this.config.where = where;
    return this;
  }
  having(having) {
    if (typeof having === "function") {
      having = having(new Proxy(this.config.fields, new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })));
    }
    this.config.having = having;
    return this;
  }
  groupBy(...columns) {
    if (typeof columns[0] === "function") {
      const groupBy = columns[0](new Proxy(this.config.fields, new SelectionProxyHandler({ sqlAliasedBehavior: "alias", sqlBehavior: "sql" })));
      this.config.groupBy = Array.isArray(groupBy) ? groupBy : [groupBy];
    } else {
      this.config.groupBy = columns;
    }
    return this;
  }
  orderBy(...columns) {
    if (typeof columns[0] === "function") {
      const orderBy = columns[0](new Proxy(this.config.fields, new SelectionProxyHandler({ sqlAliasedBehavior: "alias", sqlBehavior: "sql" })));
      const orderByArray = Array.isArray(orderBy) ? orderBy : [orderBy];
      if (this.config.setOperators.length > 0) {
        this.config.setOperators.at(-1).orderBy = orderByArray;
      } else {
        this.config.orderBy = orderByArray;
      }
    } else {
      const orderByArray = columns;
      if (this.config.setOperators.length > 0) {
        this.config.setOperators.at(-1).orderBy = orderByArray;
      } else {
        this.config.orderBy = orderByArray;
      }
    }
    return this;
  }
  limit(limit) {
    if (this.config.setOperators.length > 0) {
      this.config.setOperators.at(-1).limit = limit;
    } else {
      this.config.limit = limit;
    }
    return this;
  }
  offset(offset) {
    if (this.config.setOperators.length > 0) {
      this.config.setOperators.at(-1).offset = offset;
    } else {
      this.config.offset = offset;
    }
    return this;
  }
  getSQL() {
    return this.dialect.buildSelectQuery(this.config);
  }
  toSQL() {
    const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
    return rest;
  }
  as(alias) {
    const usedTables = [];
    usedTables.push(...extractUsedTable(this.config.table));
    if (this.config.joins) {
      for (const it of this.config.joins)
        usedTables.push(...extractUsedTable(it.table));
    }
    return new Proxy(new Subquery(this.getSQL(), this.config.fields, alias, false, [...new Set(usedTables)]), new SelectionProxyHandler({ alias, sqlAliasedBehavior: "alias", sqlBehavior: "error" }));
  }
  getSelectedFields() {
    return new Proxy(this.config.fields, new SelectionProxyHandler({ alias: this.tableName, sqlAliasedBehavior: "alias", sqlBehavior: "error" }));
  }
  $dynamic() {
    return this;
  }
}

class SQLiteSelectBase extends SQLiteSelectQueryBuilderBase {
  static [entityKind] = "SQLiteSelect";
  _prepare(isOneTimeQuery = true) {
    if (!this.session) {
      throw new Error("Cannot execute a query on a query builder. Please use a database instance instead.");
    }
    const fieldsList = orderSelectedFields(this.config.fields);
    const query = this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](this.dialect.sqlToQuery(this.getSQL()), fieldsList, "all", true, undefined, {
      type: "select",
      tables: [...this.usedTables]
    }, this.cacheConfig);
    query.joinsNotNullableMap = this.joinsNotNullableMap;
    return query;
  }
  $withCache(config) {
    this.cacheConfig = config === undefined ? { config: {}, enable: true, autoInvalidate: true } : config === false ? { enable: false } : { enable: true, autoInvalidate: true, ...config };
    return this;
  }
  prepare() {
    return this._prepare(false);
  }
  run = (placeholderValues) => {
    return this._prepare().run(placeholderValues);
  };
  all = (placeholderValues) => {
    return this._prepare().all(placeholderValues);
  };
  get = (placeholderValues) => {
    return this._prepare().get(placeholderValues);
  };
  values = (placeholderValues) => {
    return this._prepare().values(placeholderValues);
  };
  async execute() {
    return this.all();
  }
}
applyMixins(SQLiteSelectBase, [QueryPromise]);
function createSetOperator(type, isAll) {
  return (leftSelect, rightSelect, ...restSelects) => {
    const setOperators = [rightSelect, ...restSelects].map((select) => ({
      type,
      isAll,
      rightSelect: select
    }));
    for (const setOperator of setOperators) {
      if (!haveSameKeys(leftSelect.getSelectedFields(), setOperator.rightSelect.getSelectedFields())) {
        throw new Error("Set operator error (union / intersect / except): selected fields are not the same or are in a different order");
      }
    }
    return leftSelect.addSetOperators(setOperators);
  };
}
var getSQLiteSetOperators = () => ({
  union,
  unionAll,
  intersect,
  except
});
var union = createSetOperator("union", false);
var unionAll = createSetOperator("union", true);
var intersect = createSetOperator("intersect", false);
var except = createSetOperator("except", false);

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/query-builders/query-builder.js
class QueryBuilder {
  static [entityKind] = "SQLiteQueryBuilder";
  dialect;
  dialectConfig;
  constructor(dialect) {
    this.dialect = is(dialect, SQLiteDialect) ? dialect : undefined;
    this.dialectConfig = is(dialect, SQLiteDialect) ? undefined : dialect;
  }
  $with = (alias, selection) => {
    const queryBuilder = this;
    const as = (qb) => {
      if (typeof qb === "function") {
        qb = qb(queryBuilder);
      }
      return new Proxy(new WithSubquery(qb.getSQL(), selection ?? ("getSelectedFields" in qb ? qb.getSelectedFields() ?? {} : {}), alias, true), new SelectionProxyHandler({ alias, sqlAliasedBehavior: "alias", sqlBehavior: "error" }));
    };
    return { as };
  };
  with(...queries) {
    const self = this;
    function select(fields) {
      return new SQLiteSelectBuilder({
        fields: fields ?? undefined,
        session: undefined,
        dialect: self.getDialect(),
        withList: queries
      });
    }
    function selectDistinct(fields) {
      return new SQLiteSelectBuilder({
        fields: fields ?? undefined,
        session: undefined,
        dialect: self.getDialect(),
        withList: queries,
        distinct: true
      });
    }
    return { select, selectDistinct };
  }
  select(fields) {
    return new SQLiteSelectBuilder({ fields: fields ?? undefined, session: undefined, dialect: this.getDialect() });
  }
  selectDistinct(fields) {
    return new SQLiteSelectBuilder({
      fields: fields ?? undefined,
      session: undefined,
      dialect: this.getDialect(),
      distinct: true
    });
  }
  getDialect() {
    if (!this.dialect) {
      this.dialect = new SQLiteSyncDialect(this.dialectConfig);
    }
    return this.dialect;
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/query-builders/insert.js
class SQLiteInsertBuilder {
  constructor(table, session, dialect, withList) {
    this.table = table;
    this.session = session;
    this.dialect = dialect;
    this.withList = withList;
  }
  static [entityKind] = "SQLiteInsertBuilder";
  values(values) {
    values = Array.isArray(values) ? values : [values];
    if (values.length === 0) {
      throw new Error("values() must be called with at least one value");
    }
    const mappedValues = values.map((entry) => {
      const result = {};
      const cols = this.table[Table.Symbol.Columns];
      for (const colKey of Object.keys(entry)) {
        const colValue = entry[colKey];
        result[colKey] = is(colValue, SQL) ? colValue : new Param(colValue, cols[colKey]);
      }
      return result;
    });
    return new SQLiteInsertBase(this.table, mappedValues, this.session, this.dialect, this.withList);
  }
  select(selectQuery) {
    const select = typeof selectQuery === "function" ? selectQuery(new QueryBuilder) : selectQuery;
    if (!is(select, SQL) && !haveSameKeys(this.table[Columns], select._.selectedFields)) {
      throw new Error("Insert select error: selected fields are not the same or are in a different order compared to the table definition");
    }
    return new SQLiteInsertBase(this.table, select, this.session, this.dialect, this.withList, true);
  }
}

class SQLiteInsertBase extends QueryPromise {
  constructor(table, values, session, dialect, withList, select) {
    super();
    this.session = session;
    this.dialect = dialect;
    this.config = { table, values, withList, select };
  }
  static [entityKind] = "SQLiteInsert";
  config;
  returning(fields = this.config.table[SQLiteTable.Symbol.Columns]) {
    this.config.returning = orderSelectedFields(fields);
    return this;
  }
  onConflictDoNothing(config = {}) {
    if (!this.config.onConflict)
      this.config.onConflict = [];
    if (config.target === undefined) {
      this.config.onConflict.push(sql` on conflict do nothing`);
    } else {
      const targetSql = Array.isArray(config.target) ? sql`${config.target}` : sql`${[config.target]}`;
      const whereSql = config.where ? sql` where ${config.where}` : sql``;
      this.config.onConflict.push(sql` on conflict ${targetSql} do nothing${whereSql}`);
    }
    return this;
  }
  onConflictDoUpdate(config) {
    if (config.where && (config.targetWhere || config.setWhere)) {
      throw new Error('You cannot use both "where" and "targetWhere"/"setWhere" at the same time - "where" is deprecated, use "targetWhere" or "setWhere" instead.');
    }
    if (!this.config.onConflict)
      this.config.onConflict = [];
    const whereSql = config.where ? sql` where ${config.where}` : undefined;
    const targetWhereSql = config.targetWhere ? sql` where ${config.targetWhere}` : undefined;
    const setWhereSql = config.setWhere ? sql` where ${config.setWhere}` : undefined;
    const targetSql = Array.isArray(config.target) ? sql`${config.target}` : sql`${[config.target]}`;
    const setSql = this.dialect.buildUpdateSet(this.config.table, mapUpdateSet(this.config.table, config.set));
    this.config.onConflict.push(sql` on conflict ${targetSql}${targetWhereSql} do update set ${setSql}${whereSql}${setWhereSql}`);
    return this;
  }
  getSQL() {
    return this.dialect.buildInsertQuery(this.config);
  }
  toSQL() {
    const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
    return rest;
  }
  _prepare(isOneTimeQuery = true) {
    return this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](this.dialect.sqlToQuery(this.getSQL()), this.config.returning, this.config.returning ? "all" : "run", true, undefined, {
      type: "insert",
      tables: extractUsedTable(this.config.table)
    });
  }
  prepare() {
    return this._prepare(false);
  }
  run = (placeholderValues) => {
    return this._prepare().run(placeholderValues);
  };
  all = (placeholderValues) => {
    return this._prepare().all(placeholderValues);
  };
  get = (placeholderValues) => {
    return this._prepare().get(placeholderValues);
  };
  values = (placeholderValues) => {
    return this._prepare().values(placeholderValues);
  };
  async execute() {
    return this.config.returning ? this.all() : this.run();
  }
  $dynamic() {
    return this;
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/query-builders/update.js
class SQLiteUpdateBuilder {
  constructor(table, session, dialect, withList) {
    this.table = table;
    this.session = session;
    this.dialect = dialect;
    this.withList = withList;
  }
  static [entityKind] = "SQLiteUpdateBuilder";
  set(values) {
    return new SQLiteUpdateBase(this.table, mapUpdateSet(this.table, values), this.session, this.dialect, this.withList);
  }
}

class SQLiteUpdateBase extends QueryPromise {
  constructor(table, set, session, dialect, withList) {
    super();
    this.session = session;
    this.dialect = dialect;
    this.config = { set, table, withList, joins: [] };
  }
  static [entityKind] = "SQLiteUpdate";
  config;
  from(source) {
    this.config.from = source;
    return this;
  }
  createJoin(joinType) {
    return (table, on) => {
      const tableName = getTableLikeName(table);
      if (typeof tableName === "string" && this.config.joins.some((join) => join.alias === tableName)) {
        throw new Error(`Alias "${tableName}" is already used in this query`);
      }
      if (typeof on === "function") {
        const from = this.config.from ? is(table, SQLiteTable) ? table[Table.Symbol.Columns] : is(table, Subquery) ? table._.selectedFields : is(table, SQLiteViewBase) ? table[ViewBaseConfig].selectedFields : undefined : undefined;
        on = on(new Proxy(this.config.table[Table.Symbol.Columns], new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })), from && new Proxy(from, new SelectionProxyHandler({ sqlAliasedBehavior: "sql", sqlBehavior: "sql" })));
      }
      this.config.joins.push({ on, table, joinType, alias: tableName });
      return this;
    };
  }
  leftJoin = this.createJoin("left");
  rightJoin = this.createJoin("right");
  innerJoin = this.createJoin("inner");
  fullJoin = this.createJoin("full");
  where(where) {
    this.config.where = where;
    return this;
  }
  orderBy(...columns) {
    if (typeof columns[0] === "function") {
      const orderBy = columns[0](new Proxy(this.config.table[Table.Symbol.Columns], new SelectionProxyHandler({ sqlAliasedBehavior: "alias", sqlBehavior: "sql" })));
      const orderByArray = Array.isArray(orderBy) ? orderBy : [orderBy];
      this.config.orderBy = orderByArray;
    } else {
      const orderByArray = columns;
      this.config.orderBy = orderByArray;
    }
    return this;
  }
  limit(limit) {
    this.config.limit = limit;
    return this;
  }
  returning(fields = this.config.table[SQLiteTable.Symbol.Columns]) {
    this.config.returning = orderSelectedFields(fields);
    return this;
  }
  getSQL() {
    return this.dialect.buildUpdateQuery(this.config);
  }
  toSQL() {
    const { typings: _typings, ...rest } = this.dialect.sqlToQuery(this.getSQL());
    return rest;
  }
  _prepare(isOneTimeQuery = true) {
    return this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](this.dialect.sqlToQuery(this.getSQL()), this.config.returning, this.config.returning ? "all" : "run", true, undefined, {
      type: "insert",
      tables: extractUsedTable(this.config.table)
    });
  }
  prepare() {
    return this._prepare(false);
  }
  run = (placeholderValues) => {
    return this._prepare().run(placeholderValues);
  };
  all = (placeholderValues) => {
    return this._prepare().all(placeholderValues);
  };
  get = (placeholderValues) => {
    return this._prepare().get(placeholderValues);
  };
  values = (placeholderValues) => {
    return this._prepare().values(placeholderValues);
  };
  async execute() {
    return this.config.returning ? this.all() : this.run();
  }
  $dynamic() {
    return this;
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/query-builders/count.js
class SQLiteCountBuilder extends SQL {
  constructor(params) {
    super(SQLiteCountBuilder.buildEmbeddedCount(params.source, params.filters).queryChunks);
    this.params = params;
    this.session = params.session;
    this.sql = SQLiteCountBuilder.buildCount(params.source, params.filters);
  }
  sql;
  static [entityKind] = "SQLiteCountBuilderAsync";
  [Symbol.toStringTag] = "SQLiteCountBuilderAsync";
  session;
  static buildEmbeddedCount(source, filters) {
    return sql`(select count(*) from ${source}${sql.raw(" where ").if(filters)}${filters})`;
  }
  static buildCount(source, filters) {
    return sql`select count(*) from ${source}${sql.raw(" where ").if(filters)}${filters}`;
  }
  then(onfulfilled, onrejected) {
    return Promise.resolve(this.session.count(this.sql)).then(onfulfilled, onrejected);
  }
  catch(onRejected) {
    return this.then(undefined, onRejected);
  }
  finally(onFinally) {
    return this.then((value) => {
      onFinally?.();
      return value;
    }, (reason) => {
      onFinally?.();
      throw reason;
    });
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/query-builders/query.js
class RelationalQueryBuilder {
  constructor(mode, fullSchema, schema, tableNamesMap, table, tableConfig, dialect, session) {
    this.mode = mode;
    this.fullSchema = fullSchema;
    this.schema = schema;
    this.tableNamesMap = tableNamesMap;
    this.table = table;
    this.tableConfig = tableConfig;
    this.dialect = dialect;
    this.session = session;
  }
  static [entityKind] = "SQLiteAsyncRelationalQueryBuilder";
  findMany(config) {
    return this.mode === "sync" ? new SQLiteSyncRelationalQuery(this.fullSchema, this.schema, this.tableNamesMap, this.table, this.tableConfig, this.dialect, this.session, config ? config : {}, "many") : new SQLiteRelationalQuery(this.fullSchema, this.schema, this.tableNamesMap, this.table, this.tableConfig, this.dialect, this.session, config ? config : {}, "many");
  }
  findFirst(config) {
    return this.mode === "sync" ? new SQLiteSyncRelationalQuery(this.fullSchema, this.schema, this.tableNamesMap, this.table, this.tableConfig, this.dialect, this.session, config ? { ...config, limit: 1 } : { limit: 1 }, "first") : new SQLiteRelationalQuery(this.fullSchema, this.schema, this.tableNamesMap, this.table, this.tableConfig, this.dialect, this.session, config ? { ...config, limit: 1 } : { limit: 1 }, "first");
  }
}

class SQLiteRelationalQuery extends QueryPromise {
  constructor(fullSchema, schema, tableNamesMap, table, tableConfig, dialect, session, config, mode) {
    super();
    this.fullSchema = fullSchema;
    this.schema = schema;
    this.tableNamesMap = tableNamesMap;
    this.table = table;
    this.tableConfig = tableConfig;
    this.dialect = dialect;
    this.session = session;
    this.config = config;
    this.mode = mode;
  }
  static [entityKind] = "SQLiteAsyncRelationalQuery";
  mode;
  getSQL() {
    return this.dialect.buildRelationalQuery({
      fullSchema: this.fullSchema,
      schema: this.schema,
      tableNamesMap: this.tableNamesMap,
      table: this.table,
      tableConfig: this.tableConfig,
      queryConfig: this.config,
      tableAlias: this.tableConfig.tsName
    }).sql;
  }
  _prepare(isOneTimeQuery = false) {
    const { query, builtQuery } = this._toSQL();
    return this.session[isOneTimeQuery ? "prepareOneTimeQuery" : "prepareQuery"](builtQuery, undefined, this.mode === "first" ? "get" : "all", true, (rawRows, mapColumnValue) => {
      const rows = rawRows.map((row) => mapRelationalRow(this.schema, this.tableConfig, row, query.selection, mapColumnValue));
      if (this.mode === "first") {
        return rows[0];
      }
      return rows;
    });
  }
  prepare() {
    return this._prepare(false);
  }
  _toSQL() {
    const query = this.dialect.buildRelationalQuery({
      fullSchema: this.fullSchema,
      schema: this.schema,
      tableNamesMap: this.tableNamesMap,
      table: this.table,
      tableConfig: this.tableConfig,
      queryConfig: this.config,
      tableAlias: this.tableConfig.tsName
    });
    const builtQuery = this.dialect.sqlToQuery(query.sql);
    return { query, builtQuery };
  }
  toSQL() {
    return this._toSQL().builtQuery;
  }
  executeRaw() {
    if (this.mode === "first") {
      return this._prepare(false).get();
    }
    return this._prepare(false).all();
  }
  async execute() {
    return this.executeRaw();
  }
}

class SQLiteSyncRelationalQuery extends SQLiteRelationalQuery {
  static [entityKind] = "SQLiteSyncRelationalQuery";
  sync() {
    return this.executeRaw();
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/query-builders/raw.js
class SQLiteRaw extends QueryPromise {
  constructor(execute, getSQL, action, dialect, mapBatchResult) {
    super();
    this.execute = execute;
    this.getSQL = getSQL;
    this.dialect = dialect;
    this.mapBatchResult = mapBatchResult;
    this.config = { action };
  }
  static [entityKind] = "SQLiteRaw";
  config;
  getQuery() {
    return { ...this.dialect.sqlToQuery(this.getSQL()), method: this.config.action };
  }
  mapResult(result, isFromBatch) {
    return isFromBatch ? this.mapBatchResult(result) : result;
  }
  _prepare() {
    return this;
  }
  isResponseInArrayMode() {
    return false;
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/db.js
class BaseSQLiteDatabase {
  constructor(resultKind, dialect, session, schema) {
    this.resultKind = resultKind;
    this.dialect = dialect;
    this.session = session;
    this._ = schema ? {
      schema: schema.schema,
      fullSchema: schema.fullSchema,
      tableNamesMap: schema.tableNamesMap
    } : {
      schema: undefined,
      fullSchema: {},
      tableNamesMap: {}
    };
    this.query = {};
    const query = this.query;
    if (this._.schema) {
      for (const [tableName, columns] of Object.entries(this._.schema)) {
        query[tableName] = new RelationalQueryBuilder(resultKind, schema.fullSchema, this._.schema, this._.tableNamesMap, schema.fullSchema[tableName], columns, dialect, session);
      }
    }
    this.$cache = { invalidate: async (_params) => {} };
  }
  static [entityKind] = "BaseSQLiteDatabase";
  query;
  $with = (alias, selection) => {
    const self = this;
    const as = (qb) => {
      if (typeof qb === "function") {
        qb = qb(new QueryBuilder(self.dialect));
      }
      return new Proxy(new WithSubquery(qb.getSQL(), selection ?? ("getSelectedFields" in qb ? qb.getSelectedFields() ?? {} : {}), alias, true), new SelectionProxyHandler({ alias, sqlAliasedBehavior: "alias", sqlBehavior: "error" }));
    };
    return { as };
  };
  $count(source, filters) {
    return new SQLiteCountBuilder({ source, filters, session: this.session });
  }
  with(...queries) {
    const self = this;
    function select(fields) {
      return new SQLiteSelectBuilder({
        fields: fields ?? undefined,
        session: self.session,
        dialect: self.dialect,
        withList: queries
      });
    }
    function selectDistinct(fields) {
      return new SQLiteSelectBuilder({
        fields: fields ?? undefined,
        session: self.session,
        dialect: self.dialect,
        withList: queries,
        distinct: true
      });
    }
    function update(table) {
      return new SQLiteUpdateBuilder(table, self.session, self.dialect, queries);
    }
    function insert(into) {
      return new SQLiteInsertBuilder(into, self.session, self.dialect, queries);
    }
    function delete_(from) {
      return new SQLiteDeleteBase(from, self.session, self.dialect, queries);
    }
    return { select, selectDistinct, update, insert, delete: delete_ };
  }
  select(fields) {
    return new SQLiteSelectBuilder({ fields: fields ?? undefined, session: this.session, dialect: this.dialect });
  }
  selectDistinct(fields) {
    return new SQLiteSelectBuilder({
      fields: fields ?? undefined,
      session: this.session,
      dialect: this.dialect,
      distinct: true
    });
  }
  update(table) {
    return new SQLiteUpdateBuilder(table, this.session, this.dialect);
  }
  $cache;
  insert(into) {
    return new SQLiteInsertBuilder(into, this.session, this.dialect);
  }
  delete(from) {
    return new SQLiteDeleteBase(from, this.session, this.dialect);
  }
  run(query) {
    const sequel = typeof query === "string" ? sql.raw(query) : query.getSQL();
    if (this.resultKind === "async") {
      return new SQLiteRaw(async () => this.session.run(sequel), () => sequel, "run", this.dialect, this.session.extractRawRunValueFromBatchResult.bind(this.session));
    }
    return this.session.run(sequel);
  }
  all(query) {
    const sequel = typeof query === "string" ? sql.raw(query) : query.getSQL();
    if (this.resultKind === "async") {
      return new SQLiteRaw(async () => this.session.all(sequel), () => sequel, "all", this.dialect, this.session.extractRawAllValueFromBatchResult.bind(this.session));
    }
    return this.session.all(sequel);
  }
  get(query) {
    const sequel = typeof query === "string" ? sql.raw(query) : query.getSQL();
    if (this.resultKind === "async") {
      return new SQLiteRaw(async () => this.session.get(sequel), () => sequel, "get", this.dialect, this.session.extractRawGetValueFromBatchResult.bind(this.session));
    }
    return this.session.get(sequel);
  }
  values(query) {
    const sequel = typeof query === "string" ? sql.raw(query) : query.getSQL();
    if (this.resultKind === "async") {
      return new SQLiteRaw(async () => this.session.values(sequel), () => sequel, "values", this.dialect, this.session.extractRawValuesValueFromBatchResult.bind(this.session));
    }
    return this.session.values(sequel);
  }
  transaction(transaction, config) {
    return this.session.transaction(transaction, config);
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/cache/core/cache.js
class Cache {
  static [entityKind] = "Cache";
}

class NoopCache extends Cache {
  strategy() {
    return "all";
  }
  static [entityKind] = "NoopCache";
  async get(_key) {
    return;
  }
  async put(_hashedQuery, _response, _tables, _config) {}
  async onMutate(_params) {}
}
async function hashQuery(sql, params) {
  const dataToHash = `${sql}-${JSON.stringify(params)}`;
  const encoder = new TextEncoder;
  const data = encoder.encode(dataToHash);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = [...new Uint8Array(hashBuffer)];
  const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  return hashHex;
}
// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/sqlite-core/session.js
class ExecuteResultSync extends QueryPromise {
  constructor(resultCb) {
    super();
    this.resultCb = resultCb;
  }
  static [entityKind] = "ExecuteResultSync";
  async execute() {
    return this.resultCb();
  }
  sync() {
    return this.resultCb();
  }
}

class SQLitePreparedQuery {
  constructor(mode, executeMethod, query, cache, queryMetadata, cacheConfig) {
    this.mode = mode;
    this.executeMethod = executeMethod;
    this.query = query;
    this.cache = cache;
    this.queryMetadata = queryMetadata;
    this.cacheConfig = cacheConfig;
    if (cache && cache.strategy() === "all" && cacheConfig === undefined) {
      this.cacheConfig = { enable: true, autoInvalidate: true };
    }
    if (!this.cacheConfig?.enable) {
      this.cacheConfig = undefined;
    }
  }
  static [entityKind] = "PreparedQuery";
  joinsNotNullableMap;
  async queryWithCache(queryString, params, query) {
    if (this.cache === undefined || is(this.cache, NoopCache) || this.queryMetadata === undefined) {
      try {
        return await query();
      } catch (e) {
        throw new DrizzleQueryError(queryString, params, e);
      }
    }
    if (this.cacheConfig && !this.cacheConfig.enable) {
      try {
        return await query();
      } catch (e) {
        throw new DrizzleQueryError(queryString, params, e);
      }
    }
    if ((this.queryMetadata.type === "insert" || this.queryMetadata.type === "update" || this.queryMetadata.type === "delete") && this.queryMetadata.tables.length > 0) {
      try {
        const [res] = await Promise.all([
          query(),
          this.cache.onMutate({ tables: this.queryMetadata.tables })
        ]);
        return res;
      } catch (e) {
        throw new DrizzleQueryError(queryString, params, e);
      }
    }
    if (!this.cacheConfig) {
      try {
        return await query();
      } catch (e) {
        throw new DrizzleQueryError(queryString, params, e);
      }
    }
    if (this.queryMetadata.type === "select") {
      const fromCache = await this.cache.get(this.cacheConfig.tag ?? await hashQuery(queryString, params), this.queryMetadata.tables, this.cacheConfig.tag !== undefined, this.cacheConfig.autoInvalidate);
      if (fromCache === undefined) {
        let result;
        try {
          result = await query();
        } catch (e) {
          throw new DrizzleQueryError(queryString, params, e);
        }
        await this.cache.put(this.cacheConfig.tag ?? await hashQuery(queryString, params), result, this.cacheConfig.autoInvalidate ? this.queryMetadata.tables : [], this.cacheConfig.tag !== undefined, this.cacheConfig.config);
        return result;
      }
      return fromCache;
    }
    try {
      return await query();
    } catch (e) {
      throw new DrizzleQueryError(queryString, params, e);
    }
  }
  getQuery() {
    return this.query;
  }
  mapRunResult(result, _isFromBatch) {
    return result;
  }
  mapAllResult(_result, _isFromBatch) {
    throw new Error("Not implemented");
  }
  mapGetResult(_result, _isFromBatch) {
    throw new Error("Not implemented");
  }
  execute(placeholderValues) {
    if (this.mode === "async") {
      return this[this.executeMethod](placeholderValues);
    }
    return new ExecuteResultSync(() => this[this.executeMethod](placeholderValues));
  }
  mapResult(response, isFromBatch) {
    switch (this.executeMethod) {
      case "run": {
        return this.mapRunResult(response, isFromBatch);
      }
      case "all": {
        return this.mapAllResult(response, isFromBatch);
      }
      case "get": {
        return this.mapGetResult(response, isFromBatch);
      }
    }
  }
}

class SQLiteSession {
  constructor(dialect) {
    this.dialect = dialect;
  }
  static [entityKind] = "SQLiteSession";
  prepareOneTimeQuery(query, fields, executeMethod, isResponseInArrayMode, customResultMapper, queryMetadata, cacheConfig) {
    return this.prepareQuery(query, fields, executeMethod, isResponseInArrayMode, customResultMapper, queryMetadata, cacheConfig);
  }
  run(query) {
    const staticQuery = this.dialect.sqlToQuery(query);
    try {
      return this.prepareOneTimeQuery(staticQuery, undefined, "run", false).run();
    } catch (err) {
      throw new DrizzleError({ cause: err, message: `Failed to run the query '${staticQuery.sql}'` });
    }
  }
  extractRawRunValueFromBatchResult(result) {
    return result;
  }
  all(query) {
    return this.prepareOneTimeQuery(this.dialect.sqlToQuery(query), undefined, "run", false).all();
  }
  extractRawAllValueFromBatchResult(_result) {
    throw new Error("Not implemented");
  }
  get(query) {
    return this.prepareOneTimeQuery(this.dialect.sqlToQuery(query), undefined, "run", false).get();
  }
  extractRawGetValueFromBatchResult(_result) {
    throw new Error("Not implemented");
  }
  values(query) {
    return this.prepareOneTimeQuery(this.dialect.sqlToQuery(query), undefined, "run", false).values();
  }
  async count(sql) {
    const result = await this.values(sql);
    return result[0][0];
  }
  extractRawValuesValueFromBatchResult(_result) {
    throw new Error("Not implemented");
  }
}

class SQLiteTransaction extends BaseSQLiteDatabase {
  constructor(resultType, dialect, session, schema, nestedIndex = 0) {
    super(resultType, dialect, session, schema);
    this.schema = schema;
    this.nestedIndex = nestedIndex;
  }
  static [entityKind] = "SQLiteTransaction";
  rollback() {
    throw new TransactionRollbackError;
  }
}
// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/d1/session.js
class SQLiteD1Session extends SQLiteSession {
  constructor(client, dialect, schema, options = {}) {
    super(dialect);
    this.client = client;
    this.schema = schema;
    this.options = options;
    this.logger = options.logger ?? new NoopLogger;
    this.cache = options.cache ?? new NoopCache;
  }
  static [entityKind] = "SQLiteD1Session";
  logger;
  cache;
  prepareQuery(query, fields, executeMethod, isResponseInArrayMode, customResultMapper, queryMetadata, cacheConfig) {
    const stmt = this.client.prepare(query.sql);
    return new D1PreparedQuery(stmt, query, this.logger, this.cache, queryMetadata, cacheConfig, fields, executeMethod, isResponseInArrayMode, customResultMapper);
  }
  async batch(queries) {
    const preparedQueries = [];
    const builtQueries = [];
    for (const query of queries) {
      const preparedQuery = query._prepare();
      const builtQuery = preparedQuery.getQuery();
      preparedQueries.push(preparedQuery);
      if (builtQuery.params.length > 0) {
        builtQueries.push(preparedQuery.stmt.bind(...builtQuery.params));
      } else {
        const builtQuery2 = preparedQuery.getQuery();
        builtQueries.push(this.client.prepare(builtQuery2.sql).bind(...builtQuery2.params));
      }
    }
    const batchResults = await this.client.batch(builtQueries);
    return batchResults.map((result, i) => preparedQueries[i].mapResult(result, true));
  }
  extractRawAllValueFromBatchResult(result) {
    return result.results;
  }
  extractRawGetValueFromBatchResult(result) {
    return result.results[0];
  }
  extractRawValuesValueFromBatchResult(result) {
    return d1ToRawMapping(result.results);
  }
  async transaction(transaction, config) {
    const tx = new D1Transaction("async", this.dialect, this, this.schema);
    await this.run(sql.raw(`begin${config?.behavior ? " " + config.behavior : ""}`));
    try {
      const result = await transaction(tx);
      await this.run(sql`commit`);
      return result;
    } catch (err) {
      await this.run(sql`rollback`);
      throw err;
    }
  }
}

class D1Transaction extends SQLiteTransaction {
  static [entityKind] = "D1Transaction";
  async transaction(transaction) {
    const savepointName = `sp${this.nestedIndex}`;
    const tx = new D1Transaction("async", this.dialect, this.session, this.schema, this.nestedIndex + 1);
    await this.session.run(sql.raw(`savepoint ${savepointName}`));
    try {
      const result = await transaction(tx);
      await this.session.run(sql.raw(`release savepoint ${savepointName}`));
      return result;
    } catch (err) {
      await this.session.run(sql.raw(`rollback to savepoint ${savepointName}`));
      throw err;
    }
  }
}
function d1ToRawMapping(results) {
  const rows = [];
  for (const row of results) {
    const entry = Object.keys(row).map((k) => row[k]);
    rows.push(entry);
  }
  return rows;
}

class D1PreparedQuery extends SQLitePreparedQuery {
  constructor(stmt, query, logger, cache, queryMetadata, cacheConfig, fields, executeMethod, _isResponseInArrayMode, customResultMapper) {
    super("async", executeMethod, query, cache, queryMetadata, cacheConfig);
    this.logger = logger;
    this._isResponseInArrayMode = _isResponseInArrayMode;
    this.customResultMapper = customResultMapper;
    this.fields = fields;
    this.stmt = stmt;
  }
  static [entityKind] = "D1PreparedQuery";
  customResultMapper;
  fields;
  stmt;
  async run(placeholderValues) {
    const params = fillPlaceholders(this.query.params, placeholderValues ?? {});
    this.logger.logQuery(this.query.sql, params);
    return await this.queryWithCache(this.query.sql, params, async () => {
      return this.stmt.bind(...params).run();
    });
  }
  async all(placeholderValues) {
    const { fields, query, logger, stmt, customResultMapper } = this;
    if (!fields && !customResultMapper) {
      const params = fillPlaceholders(query.params, placeholderValues ?? {});
      logger.logQuery(query.sql, params);
      return await this.queryWithCache(query.sql, params, async () => {
        return stmt.bind(...params).all().then(({ results }) => this.mapAllResult(results));
      });
    }
    const rows = await this.values(placeholderValues);
    return this.mapAllResult(rows);
  }
  mapAllResult(rows, isFromBatch) {
    if (isFromBatch) {
      rows = d1ToRawMapping(rows.results);
    }
    if (!this.fields && !this.customResultMapper) {
      return rows;
    }
    if (this.customResultMapper) {
      return this.customResultMapper(rows);
    }
    return rows.map((row) => mapResultRow(this.fields, row, this.joinsNotNullableMap));
  }
  async get(placeholderValues) {
    const { fields, joinsNotNullableMap, query, logger, stmt, customResultMapper } = this;
    if (!fields && !customResultMapper) {
      const params = fillPlaceholders(query.params, placeholderValues ?? {});
      logger.logQuery(query.sql, params);
      return await this.queryWithCache(query.sql, params, async () => {
        return stmt.bind(...params).all().then(({ results }) => results[0]);
      });
    }
    const rows = await this.values(placeholderValues);
    if (!rows[0]) {
      return;
    }
    if (customResultMapper) {
      return customResultMapper(rows);
    }
    return mapResultRow(fields, rows[0], joinsNotNullableMap);
  }
  mapGetResult(result, isFromBatch) {
    if (isFromBatch) {
      result = d1ToRawMapping(result.results)[0];
    }
    if (!this.fields && !this.customResultMapper) {
      return result;
    }
    if (this.customResultMapper) {
      return this.customResultMapper([result]);
    }
    return mapResultRow(this.fields, result, this.joinsNotNullableMap);
  }
  async values(placeholderValues) {
    const params = fillPlaceholders(this.query.params, placeholderValues ?? {});
    this.logger.logQuery(this.query.sql, params);
    return await this.queryWithCache(this.query.sql, params, async () => {
      return this.stmt.bind(...params).raw();
    });
  }
  isResponseInArrayMode() {
    return this._isResponseInArrayMode;
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/drizzle-orm/d1/driver.js
class DrizzleD1Database extends BaseSQLiteDatabase {
  static [entityKind] = "D1Database";
  async batch(batch) {
    return this.session.batch(batch);
  }
}
function drizzle(client, config = {}) {
  const dialect = new SQLiteAsyncDialect({ casing: config.casing });
  let logger;
  if (config.logger === true) {
    logger = new DefaultLogger;
  } else if (config.logger !== false) {
    logger = config.logger;
  }
  let schema;
  if (config.schema) {
    const tablesConfig = extractTablesRelationalConfig(config.schema, createTableRelationsHelpers);
    schema = {
      fullSchema: config.schema,
      schema: tablesConfig.tables,
      tableNamesMap: tablesConfig.tableNamesMap
    };
  }
  const session = new SQLiteD1Session(client, dialect, schema, { logger, cache: config.cache });
  const db = new DrizzleD1Database("async", dialect, session, schema);
  db.$client = client;
  db.$cache = config.cache;
  if (db.$cache) {
    db.$cache["invalidate"] = config.cache?.onMutate;
  }
  return db;
}
// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/zod/v4/core/core.js
var _a;
function $constructor(name, initializer, params) {
  function init(inst, def) {
    if (!inst._zod) {
      Object.defineProperty(inst, "_zod", {
        value: {
          def,
          constr: _,
          traits: new Set
        },
        enumerable: false
      });
    }
    if (inst._zod.traits.has(name)) {
      return;
    }
    inst._zod.traits.add(name);
    initializer(inst, def);
    const proto = _.prototype;
    const keys = Object.keys(proto);
    for (let i = 0;i < keys.length; i++) {
      const k = keys[i];
      if (!(k in inst)) {
        inst[k] = proto[k].bind(inst);
      }
    }
  }
  const Parent = params?.Parent ?? Object;

  class Definition extends Parent {
  }
  Object.defineProperty(Definition, "name", { value: name });
  function _(def) {
    var _a;
    const inst = params?.Parent ? new Definition : this;
    init(inst, def);
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    for (const fn of inst._zod.deferred) {
      fn();
    }
    return inst;
  }
  Object.defineProperty(_, "init", { value: init });
  Object.defineProperty(_, Symbol.hasInstance, {
    value: (inst) => {
      if (params?.Parent && inst instanceof params.Parent)
        return true;
      return inst?._zod?.traits?.has(name);
    }
  });
  Object.defineProperty(_, "name", { value: name });
  return _;
}
var $brand = Symbol("zod_brand");

class $ZodAsyncError extends Error {
  constructor() {
    super(`Encountered Promise during synchronous parse. Use .parseAsync() instead.`);
  }
}

class $ZodEncodeError extends Error {
  constructor(name) {
    super(`Encountered unidirectional transform during encode: ${name}`);
    this.name = "ZodEncodeError";
  }
}
(_a = globalThis).__zod_globalConfig ?? (_a.__zod_globalConfig = {});
var globalConfig = globalThis.__zod_globalConfig;
function config(newConfig) {
  if (newConfig)
    Object.assign(globalConfig, newConfig);
  return globalConfig;
}
// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/zod/v4/core/util.js
function getEnumValues(entries) {
  const numericValues = Object.values(entries).filter((v) => typeof v === "number");
  const values = Object.entries(entries).filter(([k, _]) => numericValues.indexOf(+k) === -1).map(([_, v]) => v);
  return values;
}
function jsonStringifyReplacer(_, value) {
  if (typeof value === "bigint")
    return value.toString();
  return value;
}
function cached(getter) {
  const set = false;
  return {
    get value() {
      if (!set) {
        const value = getter();
        Object.defineProperty(this, "value", { value });
        return value;
      }
      throw new Error("cached value already set");
    }
  };
}
function nullish(input) {
  return input === null || input === undefined;
}
function cleanRegex(source) {
  const start = source.startsWith("^") ? 1 : 0;
  const end = source.endsWith("$") ? source.length - 1 : source.length;
  return source.slice(start, end);
}
function floatSafeRemainder(val, step) {
  const ratio = val / step;
  const roundedRatio = Math.round(ratio);
  const tolerance = Number.EPSILON * Math.max(Math.abs(ratio), 1);
  if (Math.abs(ratio - roundedRatio) < tolerance)
    return 0;
  return ratio - roundedRatio;
}
var EVALUATING = /* @__PURE__ */ Symbol("evaluating");
function defineLazy(object, key, getter) {
  let value = undefined;
  Object.defineProperty(object, key, {
    get() {
      if (value === EVALUATING) {
        return;
      }
      if (value === undefined) {
        value = EVALUATING;
        value = getter();
      }
      return value;
    },
    set(v) {
      Object.defineProperty(object, key, {
        value: v
      });
    },
    configurable: true
  });
}
function assignProp(target, prop, value) {
  Object.defineProperty(target, prop, {
    value,
    writable: true,
    enumerable: true,
    configurable: true
  });
}
function mergeDefs(...defs) {
  const mergedDescriptors = {};
  for (const def of defs) {
    const descriptors = Object.getOwnPropertyDescriptors(def);
    Object.assign(mergedDescriptors, descriptors);
  }
  return Object.defineProperties({}, mergedDescriptors);
}
function esc(str) {
  return JSON.stringify(str);
}
function slugify(input) {
  return input.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
}
var captureStackTrace = "captureStackTrace" in Error ? Error.captureStackTrace : (..._args) => {};
function isObject(data) {
  return typeof data === "object" && data !== null && !Array.isArray(data);
}
var allowsEval = /* @__PURE__ */ cached(() => {
  if (globalConfig.jitless) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator?.userAgent?.includes("Cloudflare")) {
    return false;
  }
  try {
    const F = Function;
    new F("");
    return true;
  } catch (_) {
    return false;
  }
});
function isPlainObject(o) {
  if (isObject(o) === false)
    return false;
  const ctor = o.constructor;
  if (ctor === undefined)
    return true;
  if (typeof ctor !== "function")
    return true;
  const prot = ctor.prototype;
  if (isObject(prot) === false)
    return false;
  if (Object.prototype.hasOwnProperty.call(prot, "isPrototypeOf") === false) {
    return false;
  }
  return true;
}
function shallowClone(o) {
  if (isPlainObject(o))
    return { ...o };
  if (Array.isArray(o))
    return [...o];
  if (o instanceof Map)
    return new Map(o);
  if (o instanceof Set)
    return new Set(o);
  return o;
}
var propertyKeyTypes = /* @__PURE__ */ new Set(["string", "number", "symbol"]);
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function clone(inst, def, params) {
  const cl = new inst._zod.constr(def ?? inst._zod.def);
  if (!def || params?.parent)
    cl._zod.parent = inst;
  return cl;
}
function normalizeParams(_params) {
  const params = _params;
  if (!params)
    return {};
  if (typeof params === "string")
    return { error: () => params };
  if (params?.message !== undefined) {
    if (params?.error !== undefined)
      throw new Error("Cannot specify both `message` and `error` params");
    params.error = params.message;
  }
  delete params.message;
  if (typeof params.error === "string")
    return { ...params, error: () => params.error };
  return params;
}
function optionalKeys(shape) {
  return Object.keys(shape).filter((k) => {
    return shape[k]._zod.optin === "optional" && shape[k]._zod.optout === "optional";
  });
}
var NUMBER_FORMAT_RANGES = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-340282346638528860000000000000000000000, 340282346638528860000000000000000000000],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
};
function pick(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".pick() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = {};
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        newShape[key] = currDef.shape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function omit(schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".omit() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const newShape = { ...schema._zod.def.shape };
      for (const key in mask) {
        if (!(key in currDef.shape)) {
          throw new Error(`Unrecognized key: "${key}"`);
        }
        if (!mask[key])
          continue;
        delete newShape[key];
      }
      assignProp(this, "shape", newShape);
      return newShape;
    },
    checks: []
  });
  return clone(schema, def);
}
function extend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to extend: expected a plain object");
  }
  const checks = schema._zod.def.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    const existingShape = schema._zod.def.shape;
    for (const key in shape) {
      if (Object.getOwnPropertyDescriptor(existingShape, key) !== undefined) {
        throw new Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
      }
    }
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function safeExtend(schema, shape) {
  if (!isPlainObject(shape)) {
    throw new Error("Invalid input to safeExtend: expected a plain object");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const _shape = { ...schema._zod.def.shape, ...shape };
      assignProp(this, "shape", _shape);
      return _shape;
    }
  });
  return clone(schema, def);
}
function merge(a, b) {
  if (a._zod.def.checks?.length) {
    throw new Error(".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.");
  }
  const def = mergeDefs(a._zod.def, {
    get shape() {
      const _shape = { ...a._zod.def.shape, ...b._zod.def.shape };
      assignProp(this, "shape", _shape);
      return _shape;
    },
    get catchall() {
      return b._zod.def.catchall;
    },
    checks: b._zod.def.checks ?? []
  });
  return clone(a, def);
}
function partial(Class, schema, mask) {
  const currDef = schema._zod.def;
  const checks = currDef.checks;
  const hasChecks = checks && checks.length > 0;
  if (hasChecks) {
    throw new Error(".partial() cannot be used on object schemas containing refinements");
  }
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in oldShape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      } else {
        for (const key in oldShape) {
          shape[key] = Class ? new Class({
            type: "optional",
            innerType: oldShape[key]
          }) : oldShape[key];
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    },
    checks: []
  });
  return clone(schema, def);
}
function required(Class, schema, mask) {
  const def = mergeDefs(schema._zod.def, {
    get shape() {
      const oldShape = schema._zod.def.shape;
      const shape = { ...oldShape };
      if (mask) {
        for (const key in mask) {
          if (!(key in shape)) {
            throw new Error(`Unrecognized key: "${key}"`);
          }
          if (!mask[key])
            continue;
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      } else {
        for (const key in oldShape) {
          shape[key] = new Class({
            type: "nonoptional",
            innerType: oldShape[key]
          });
        }
      }
      assignProp(this, "shape", shape);
      return shape;
    }
  });
  return clone(schema, def);
}
function aborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue !== true) {
      return true;
    }
  }
  return false;
}
function explicitlyAborted(x, startIndex = 0) {
  if (x.aborted === true)
    return true;
  for (let i = startIndex;i < x.issues.length; i++) {
    if (x.issues[i]?.continue === false) {
      return true;
    }
  }
  return false;
}
function prefixIssues(path, issues) {
  return issues.map((iss) => {
    var _a;
    (_a = iss).path ?? (_a.path = []);
    iss.path.unshift(path);
    return iss;
  });
}
function unwrapMessage(message) {
  return typeof message === "string" ? message : message?.message;
}
function finalizeIssue(iss, ctx, config) {
  const message = iss.message ? iss.message : unwrapMessage(iss.inst?._zod.def?.error?.(iss)) ?? unwrapMessage(ctx?.error?.(iss)) ?? unwrapMessage(config.customError?.(iss)) ?? unwrapMessage(config.localeError?.(iss)) ?? "Invalid input";
  const { inst: _inst, continue: _continue, input: _input, ...rest } = iss;
  rest.path ?? (rest.path = []);
  rest.message = message;
  if (ctx?.reportInput) {
    rest.input = _input;
  }
  return rest;
}
function getLengthableOrigin(input) {
  if (Array.isArray(input))
    return "array";
  if (typeof input === "string")
    return "string";
  return "unknown";
}
function issue(...args) {
  const [iss, input, inst] = args;
  if (typeof iss === "string") {
    return {
      message: iss,
      code: "custom",
      input,
      inst
    };
  }
  return { ...iss };
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/zod/v4/core/errors.js
var initializer = (inst, def) => {
  inst.name = "$ZodError";
  Object.defineProperty(inst, "_zod", {
    value: inst._zod,
    enumerable: false
  });
  Object.defineProperty(inst, "issues", {
    value: def,
    enumerable: false
  });
  inst.message = JSON.stringify(def, jsonStringifyReplacer, 2);
  Object.defineProperty(inst, "toString", {
    value: () => inst.message,
    enumerable: false
  });
};
var $ZodError = $constructor("$ZodError", initializer);
var $ZodRealError = $constructor("$ZodError", initializer, { Parent: Error });
function flattenError(error, mapper = (issue) => issue.message) {
  const fieldErrors = {};
  const formErrors = [];
  for (const sub of error.issues) {
    if (sub.path.length > 0) {
      fieldErrors[sub.path[0]] = fieldErrors[sub.path[0]] || [];
      fieldErrors[sub.path[0]].push(mapper(sub));
    } else {
      formErrors.push(mapper(sub));
    }
  }
  return { formErrors, fieldErrors };
}
function formatError(error, mapper = (issue) => issue.message) {
  const fieldErrors = { _errors: [] };
  const processError = (error, path = []) => {
    for (const issue of error.issues) {
      if (issue.code === "invalid_union" && issue.errors.length) {
        issue.errors.map((issues) => processError({ issues }, [...path, ...issue.path]));
      } else if (issue.code === "invalid_key") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else if (issue.code === "invalid_element") {
        processError({ issues: issue.issues }, [...path, ...issue.path]);
      } else {
        const fullpath = [...path, ...issue.path];
        if (fullpath.length === 0) {
          fieldErrors._errors.push(mapper(issue));
        } else {
          let curr = fieldErrors;
          let i = 0;
          while (i < fullpath.length) {
            const el = fullpath[i];
            const terminal = i === fullpath.length - 1;
            if (!terminal) {
              curr[el] = curr[el] || { _errors: [] };
            } else {
              curr[el] = curr[el] || { _errors: [] };
              curr[el]._errors.push(mapper(issue));
            }
            curr = curr[el];
            i++;
          }
        }
      }
    }
  };
  processError(error);
  return fieldErrors;
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/zod/v4/core/parse.js
var _parse = (_Err) => (schema, value, _ctx, _params) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  if (result.issues.length) {
    const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, _params?.callee);
    throw e;
  }
  return result.value;
};
var _parseAsync = (_Err) => async (schema, value, _ctx, params) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  if (result.issues.length) {
    const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())));
    captureStackTrace(e, params?.callee);
    throw e;
  }
  return result.value;
};
var _safeParse = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
  const result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise) {
    throw new $ZodAsyncError;
  }
  return result.issues.length ? {
    success: false,
    error: new (_Err ?? $ZodError)(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParse = /* @__PURE__ */ _safeParse($ZodRealError);
var _safeParseAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, async: true } : { async: true };
  let result = schema._zod.run({ value, issues: [] }, ctx);
  if (result instanceof Promise)
    result = await result;
  return result.issues.length ? {
    success: false,
    error: new _Err(result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  } : { success: true, data: result.value };
};
var safeParseAsync = /* @__PURE__ */ _safeParseAsync($ZodRealError);
var _encode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parse(_Err)(schema, value, ctx);
};
var _decode = (_Err) => (schema, value, _ctx) => {
  return _parse(_Err)(schema, value, _ctx);
};
var _encodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _parseAsync(_Err)(schema, value, ctx);
};
var _decodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _parseAsync(_Err)(schema, value, _ctx);
};
var _safeEncode = (_Err) => (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParse(_Err)(schema, value, ctx);
};
var _safeDecode = (_Err) => (schema, value, _ctx) => {
  return _safeParse(_Err)(schema, value, _ctx);
};
var _safeEncodeAsync = (_Err) => async (schema, value, _ctx) => {
  const ctx = _ctx ? { ..._ctx, direction: "backward" } : { direction: "backward" };
  return _safeParseAsync(_Err)(schema, value, ctx);
};
var _safeDecodeAsync = (_Err) => async (schema, value, _ctx) => {
  return _safeParseAsync(_Err)(schema, value, _ctx);
};
// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/zod/v4/core/regexes.js
var cuid = /^[cC][0-9a-z]{6,}$/;
var cuid2 = /^[0-9a-z]+$/;
var ulid = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/;
var xid = /^[0-9a-vA-V]{20}$/;
var ksuid = /^[A-Za-z0-9]{27}$/;
var nanoid = /^[a-zA-Z0-9_-]{21}$/;
var duration = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/;
var guid = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/;
var uuid = (version) => {
  if (!version)
    return /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/;
  return new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${version}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`);
};
var email = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
var _emoji = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
function emoji() {
  return new RegExp(_emoji, "u");
}
var ipv4 = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
var ipv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/;
var cidrv4 = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/;
var cidrv6 = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
var base64 = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/;
var base64url = /^[A-Za-z0-9_-]*$/;
var httpProtocol = /^https?$/;
var e164 = /^\+[1-9]\d{6,14}$/;
var dateSource = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`;
var date = /* @__PURE__ */ new RegExp(`^${dateSource}$`);
function timeSource(args) {
  const hhmm = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  const regex = typeof args.precision === "number" ? args.precision === -1 ? `${hhmm}` : args.precision === 0 ? `${hhmm}:[0-5]\\d` : `${hhmm}:[0-5]\\d\\.\\d{${args.precision}}` : `${hhmm}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  return regex;
}
function time(args) {
  return new RegExp(`^${timeSource(args)}$`);
}
function datetime(args) {
  const time = timeSource({ precision: args.precision });
  const opts = ["Z"];
  if (args.local)
    opts.push("");
  if (args.offset)
    opts.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`);
  const timeRegex = `${time}(?:${opts.join("|")})`;
  return new RegExp(`^${dateSource}T(?:${timeRegex})$`);
}
var string = (params) => {
  const regex = params ? `[\\s\\S]{${params?.minimum ?? 0},${params?.maximum ?? ""}}` : `[\\s\\S]*`;
  return new RegExp(`^${regex}$`);
};
var integer2 = /^-?\d+$/;
var number = /^-?\d+(?:\.\d+)?$/;
var boolean = /^(?:true|false)$/i;
var lowercase = /^[^A-Z]*$/;
var uppercase = /^[^a-z]*$/;

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/zod/v4/core/checks.js
var $ZodCheck = /* @__PURE__ */ $constructor("$ZodCheck", (inst, def) => {
  var _a;
  inst._zod ?? (inst._zod = {});
  inst._zod.def = def;
  (_a = inst._zod).onattach ?? (_a.onattach = []);
});
var numericOriginMap = {
  number: "number",
  bigint: "bigint",
  object: "date"
};
var $ZodCheckLessThan = /* @__PURE__ */ $constructor("$ZodCheckLessThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.maximum : bag.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
    if (def.value < curr) {
      if (def.inclusive)
        bag.maximum = def.value;
      else
        bag.exclusiveMaximum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value <= def.value : payload.value < def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckGreaterThan = /* @__PURE__ */ $constructor("$ZodCheckGreaterThan", (inst, def) => {
  $ZodCheck.init(inst, def);
  const origin = numericOriginMap[typeof def.value];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    const curr = (def.inclusive ? bag.minimum : bag.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
    if (def.value > curr) {
      if (def.inclusive)
        bag.minimum = def.value;
      else
        bag.exclusiveMinimum = def.value;
    }
  });
  inst._zod.check = (payload) => {
    if (def.inclusive ? payload.value >= def.value : payload.value > def.value) {
      return;
    }
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: typeof def.value === "object" ? def.value.getTime() : def.value,
      input: payload.value,
      inclusive: def.inclusive,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMultipleOf = /* @__PURE__ */ $constructor("$ZodCheckMultipleOf", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    var _a;
    (_a = inst._zod.bag).multipleOf ?? (_a.multipleOf = def.value);
  });
  inst._zod.check = (payload) => {
    if (typeof payload.value !== typeof def.value)
      throw new Error("Cannot mix number and bigint in multiple_of check.");
    const isMultiple = typeof payload.value === "bigint" ? payload.value % def.value === BigInt(0) : floatSafeRemainder(payload.value, def.value) === 0;
    if (isMultiple)
      return;
    payload.issues.push({
      origin: typeof payload.value,
      code: "not_multiple_of",
      divisor: def.value,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckNumberFormat = /* @__PURE__ */ $constructor("$ZodCheckNumberFormat", (inst, def) => {
  $ZodCheck.init(inst, def);
  def.format = def.format || "float64";
  const isInt = def.format?.includes("int");
  const origin = isInt ? "int" : "number";
  const [minimum, maximum] = NUMBER_FORMAT_RANGES[def.format];
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    bag.minimum = minimum;
    bag.maximum = maximum;
    if (isInt)
      bag.pattern = integer2;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    if (isInt) {
      if (!Number.isInteger(input)) {
        payload.issues.push({
          expected: origin,
          format: def.format,
          code: "invalid_type",
          continue: false,
          input,
          inst
        });
        return;
      }
      if (!Number.isSafeInteger(input)) {
        if (input > 0) {
          payload.issues.push({
            input,
            code: "too_big",
            maximum: Number.MAX_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        } else {
          payload.issues.push({
            input,
            code: "too_small",
            minimum: Number.MIN_SAFE_INTEGER,
            note: "Integers must be within the safe integer range.",
            inst,
            origin,
            inclusive: true,
            continue: !def.abort
          });
        }
        return;
      }
    }
    if (input < minimum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_small",
        minimum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
    if (input > maximum) {
      payload.issues.push({
        origin: "number",
        input,
        code: "too_big",
        maximum,
        inclusive: true,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCheckMaxLength = /* @__PURE__ */ $constructor("$ZodCheckMaxLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
    if (def.maximum < curr)
      inst._zod.bag.maximum = def.maximum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length <= def.maximum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_big",
      maximum: def.maximum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckMinLength = /* @__PURE__ */ $constructor("$ZodCheckMinLength", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const curr = inst._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
    if (def.minimum > curr)
      inst._zod.bag.minimum = def.minimum;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length >= def.minimum)
      return;
    const origin = getLengthableOrigin(input);
    payload.issues.push({
      origin,
      code: "too_small",
      minimum: def.minimum,
      inclusive: true,
      input,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLengthEquals = /* @__PURE__ */ $constructor("$ZodCheckLengthEquals", (inst, def) => {
  var _a;
  $ZodCheck.init(inst, def);
  (_a = inst._zod.def).when ?? (_a.when = (payload) => {
    const val = payload.value;
    return !nullish(val) && val.length !== undefined;
  });
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.minimum = def.length;
    bag.maximum = def.length;
    bag.length = def.length;
  });
  inst._zod.check = (payload) => {
    const input = payload.value;
    const length = input.length;
    if (length === def.length)
      return;
    const origin = getLengthableOrigin(input);
    const tooBig = length > def.length;
    payload.issues.push({
      origin,
      ...tooBig ? { code: "too_big", maximum: def.length } : { code: "too_small", minimum: def.length },
      inclusive: true,
      exact: true,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStringFormat = /* @__PURE__ */ $constructor("$ZodCheckStringFormat", (inst, def) => {
  var _a, _b;
  $ZodCheck.init(inst, def);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.format = def.format;
    if (def.pattern) {
      bag.patterns ?? (bag.patterns = new Set);
      bag.patterns.add(def.pattern);
    }
  });
  if (def.pattern)
    (_a = inst._zod).check ?? (_a.check = (payload) => {
      def.pattern.lastIndex = 0;
      if (def.pattern.test(payload.value))
        return;
      payload.issues.push({
        origin: "string",
        code: "invalid_format",
        format: def.format,
        input: payload.value,
        ...def.pattern ? { pattern: def.pattern.toString() } : {},
        inst,
        continue: !def.abort
      });
    });
  else
    (_b = inst._zod).check ?? (_b.check = () => {});
});
var $ZodCheckRegex = /* @__PURE__ */ $constructor("$ZodCheckRegex", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    def.pattern.lastIndex = 0;
    if (def.pattern.test(payload.value))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "regex",
      input: payload.value,
      pattern: def.pattern.toString(),
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckLowerCase = /* @__PURE__ */ $constructor("$ZodCheckLowerCase", (inst, def) => {
  def.pattern ?? (def.pattern = lowercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckUpperCase = /* @__PURE__ */ $constructor("$ZodCheckUpperCase", (inst, def) => {
  def.pattern ?? (def.pattern = uppercase);
  $ZodCheckStringFormat.init(inst, def);
});
var $ZodCheckIncludes = /* @__PURE__ */ $constructor("$ZodCheckIncludes", (inst, def) => {
  $ZodCheck.init(inst, def);
  const escapedRegex = escapeRegex(def.includes);
  const pattern = new RegExp(typeof def.position === "number" ? `^.{${def.position}}${escapedRegex}` : escapedRegex);
  def.pattern = pattern;
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.includes(def.includes, def.position))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "includes",
      includes: def.includes,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckStartsWith = /* @__PURE__ */ $constructor("$ZodCheckStartsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`^${escapeRegex(def.prefix)}.*`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.startsWith(def.prefix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "starts_with",
      prefix: def.prefix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckEndsWith = /* @__PURE__ */ $constructor("$ZodCheckEndsWith", (inst, def) => {
  $ZodCheck.init(inst, def);
  const pattern = new RegExp(`.*${escapeRegex(def.suffix)}$`);
  def.pattern ?? (def.pattern = pattern);
  inst._zod.onattach.push((inst) => {
    const bag = inst._zod.bag;
    bag.patterns ?? (bag.patterns = new Set);
    bag.patterns.add(pattern);
  });
  inst._zod.check = (payload) => {
    if (payload.value.endsWith(def.suffix))
      return;
    payload.issues.push({
      origin: "string",
      code: "invalid_format",
      format: "ends_with",
      suffix: def.suffix,
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodCheckOverwrite = /* @__PURE__ */ $constructor("$ZodCheckOverwrite", (inst, def) => {
  $ZodCheck.init(inst, def);
  inst._zod.check = (payload) => {
    payload.value = def.tx(payload.value);
  };
});

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/zod/v4/core/doc.js
class Doc {
  constructor(args = []) {
    this.content = [];
    this.indent = 0;
    if (this)
      this.args = args;
  }
  indented(fn) {
    this.indent += 1;
    fn(this);
    this.indent -= 1;
  }
  write(arg) {
    if (typeof arg === "function") {
      arg(this, { execution: "sync" });
      arg(this, { execution: "async" });
      return;
    }
    const content = arg;
    const lines = content.split(`
`).filter((x) => x);
    const minIndent = Math.min(...lines.map((x) => x.length - x.trimStart().length));
    const dedented = lines.map((x) => x.slice(minIndent)).map((x) => " ".repeat(this.indent * 2) + x);
    for (const line of dedented) {
      this.content.push(line);
    }
  }
  compile() {
    const F = Function;
    const args = this?.args;
    const content = this?.content ?? [``];
    const lines = [...content.map((x) => `  ${x}`)];
    return new F(...args, lines.join(`
`));
  }
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/zod/v4/core/versions.js
var version2 = {
  major: 4,
  minor: 4,
  patch: 3
};

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/zod/v4/core/schemas.js
var $ZodType = /* @__PURE__ */ $constructor("$ZodType", (inst, def) => {
  var _a;
  inst ?? (inst = {});
  inst._zod.def = def;
  inst._zod.bag = inst._zod.bag || {};
  inst._zod.version = version2;
  const checks = [...inst._zod.def.checks ?? []];
  if (inst._zod.traits.has("$ZodCheck")) {
    checks.unshift(inst);
  }
  for (const ch of checks) {
    for (const fn of ch._zod.onattach) {
      fn(inst);
    }
  }
  if (checks.length === 0) {
    (_a = inst._zod).deferred ?? (_a.deferred = []);
    inst._zod.deferred?.push(() => {
      inst._zod.run = inst._zod.parse;
    });
  } else {
    const runChecks = (payload, checks, ctx) => {
      let isAborted = aborted(payload);
      let asyncResult;
      for (const ch of checks) {
        if (ch._zod.def.when) {
          if (explicitlyAborted(payload))
            continue;
          const shouldRun = ch._zod.def.when(payload);
          if (!shouldRun)
            continue;
        } else if (isAborted) {
          continue;
        }
        const currLen = payload.issues.length;
        const _ = ch._zod.check(payload);
        if (_ instanceof Promise && ctx?.async === false) {
          throw new $ZodAsyncError;
        }
        if (asyncResult || _ instanceof Promise) {
          asyncResult = (asyncResult ?? Promise.resolve()).then(async () => {
            await _;
            const nextLen = payload.issues.length;
            if (nextLen === currLen)
              return;
            if (!isAborted)
              isAborted = aborted(payload, currLen);
          });
        } else {
          const nextLen = payload.issues.length;
          if (nextLen === currLen)
            continue;
          if (!isAborted)
            isAborted = aborted(payload, currLen);
        }
      }
      if (asyncResult) {
        return asyncResult.then(() => {
          return payload;
        });
      }
      return payload;
    };
    const handleCanaryResult = (canary, payload, ctx) => {
      if (aborted(canary)) {
        canary.aborted = true;
        return canary;
      }
      const checkResult = runChecks(payload, checks, ctx);
      if (checkResult instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return checkResult.then((checkResult) => inst._zod.parse(checkResult, ctx));
      }
      return inst._zod.parse(checkResult, ctx);
    };
    inst._zod.run = (payload, ctx) => {
      if (ctx.skipChecks) {
        return inst._zod.parse(payload, ctx);
      }
      if (ctx.direction === "backward") {
        const canary = inst._zod.parse({ value: payload.value, issues: [] }, { ...ctx, skipChecks: true });
        if (canary instanceof Promise) {
          return canary.then((canary) => {
            return handleCanaryResult(canary, payload, ctx);
          });
        }
        return handleCanaryResult(canary, payload, ctx);
      }
      const result = inst._zod.parse(payload, ctx);
      if (result instanceof Promise) {
        if (ctx.async === false)
          throw new $ZodAsyncError;
        return result.then((result) => runChecks(result, checks, ctx));
      }
      return runChecks(result, checks, ctx);
    };
  }
  defineLazy(inst, "~standard", () => ({
    validate: (value) => {
      try {
        const r = safeParse(inst, value);
        return r.success ? { value: r.data } : { issues: r.error?.issues };
      } catch (_) {
        return safeParseAsync(inst, value).then((r) => r.success ? { value: r.data } : { issues: r.error?.issues });
      }
    },
    vendor: "zod",
    version: 1
  }));
});
var $ZodString = /* @__PURE__ */ $constructor("$ZodString", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = [...inst?._zod.bag?.patterns ?? []].pop() ?? string(inst._zod.bag);
  inst._zod.parse = (payload, _) => {
    if (def.coerce)
      try {
        payload.value = String(payload.value);
      } catch (_) {}
    if (typeof payload.value === "string")
      return payload;
    payload.issues.push({
      expected: "string",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
var $ZodStringFormat = /* @__PURE__ */ $constructor("$ZodStringFormat", (inst, def) => {
  $ZodCheckStringFormat.init(inst, def);
  $ZodString.init(inst, def);
});
var $ZodGUID = /* @__PURE__ */ $constructor("$ZodGUID", (inst, def) => {
  def.pattern ?? (def.pattern = guid);
  $ZodStringFormat.init(inst, def);
});
var $ZodUUID = /* @__PURE__ */ $constructor("$ZodUUID", (inst, def) => {
  if (def.version) {
    const versionMap = {
      v1: 1,
      v2: 2,
      v3: 3,
      v4: 4,
      v5: 5,
      v6: 6,
      v7: 7,
      v8: 8
    };
    const v = versionMap[def.version];
    if (v === undefined)
      throw new Error(`Invalid UUID version: "${def.version}"`);
    def.pattern ?? (def.pattern = uuid(v));
  } else
    def.pattern ?? (def.pattern = uuid());
  $ZodStringFormat.init(inst, def);
});
var $ZodEmail = /* @__PURE__ */ $constructor("$ZodEmail", (inst, def) => {
  def.pattern ?? (def.pattern = email);
  $ZodStringFormat.init(inst, def);
});
var $ZodURL = /* @__PURE__ */ $constructor("$ZodURL", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    try {
      const trimmed = payload.value.trim();
      if (!def.normalize && def.protocol?.source === httpProtocol.source) {
        if (!/^https?:\/\//i.test(trimmed)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid URL format",
            input: payload.value,
            inst,
            continue: !def.abort
          });
          return;
        }
      }
      const url = new URL(trimmed);
      if (def.hostname) {
        def.hostname.lastIndex = 0;
        if (!def.hostname.test(url.hostname)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid hostname",
            pattern: def.hostname.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.protocol) {
        def.protocol.lastIndex = 0;
        if (!def.protocol.test(url.protocol.endsWith(":") ? url.protocol.slice(0, -1) : url.protocol)) {
          payload.issues.push({
            code: "invalid_format",
            format: "url",
            note: "Invalid protocol",
            pattern: def.protocol.source,
            input: payload.value,
            inst,
            continue: !def.abort
          });
        }
      }
      if (def.normalize) {
        payload.value = url.href;
      } else {
        payload.value = trimmed;
      }
      return;
    } catch (_) {
      payload.issues.push({
        code: "invalid_format",
        format: "url",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodEmoji = /* @__PURE__ */ $constructor("$ZodEmoji", (inst, def) => {
  def.pattern ?? (def.pattern = emoji());
  $ZodStringFormat.init(inst, def);
});
var $ZodNanoID = /* @__PURE__ */ $constructor("$ZodNanoID", (inst, def) => {
  def.pattern ?? (def.pattern = nanoid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID = /* @__PURE__ */ $constructor("$ZodCUID", (inst, def) => {
  def.pattern ?? (def.pattern = cuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodCUID2 = /* @__PURE__ */ $constructor("$ZodCUID2", (inst, def) => {
  def.pattern ?? (def.pattern = cuid2);
  $ZodStringFormat.init(inst, def);
});
var $ZodULID = /* @__PURE__ */ $constructor("$ZodULID", (inst, def) => {
  def.pattern ?? (def.pattern = ulid);
  $ZodStringFormat.init(inst, def);
});
var $ZodXID = /* @__PURE__ */ $constructor("$ZodXID", (inst, def) => {
  def.pattern ?? (def.pattern = xid);
  $ZodStringFormat.init(inst, def);
});
var $ZodKSUID = /* @__PURE__ */ $constructor("$ZodKSUID", (inst, def) => {
  def.pattern ?? (def.pattern = ksuid);
  $ZodStringFormat.init(inst, def);
});
var $ZodISODateTime = /* @__PURE__ */ $constructor("$ZodISODateTime", (inst, def) => {
  def.pattern ?? (def.pattern = datetime(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODate = /* @__PURE__ */ $constructor("$ZodISODate", (inst, def) => {
  def.pattern ?? (def.pattern = date);
  $ZodStringFormat.init(inst, def);
});
var $ZodISOTime = /* @__PURE__ */ $constructor("$ZodISOTime", (inst, def) => {
  def.pattern ?? (def.pattern = time(def));
  $ZodStringFormat.init(inst, def);
});
var $ZodISODuration = /* @__PURE__ */ $constructor("$ZodISODuration", (inst, def) => {
  def.pattern ?? (def.pattern = duration);
  $ZodStringFormat.init(inst, def);
});
var $ZodIPv4 = /* @__PURE__ */ $constructor("$ZodIPv4", (inst, def) => {
  def.pattern ?? (def.pattern = ipv4);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv4`;
});
var $ZodIPv6 = /* @__PURE__ */ $constructor("$ZodIPv6", (inst, def) => {
  def.pattern ?? (def.pattern = ipv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.format = `ipv6`;
  inst._zod.check = (payload) => {
    try {
      new URL(`http://[${payload.value}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "ipv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
var $ZodCIDRv4 = /* @__PURE__ */ $constructor("$ZodCIDRv4", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv4);
  $ZodStringFormat.init(inst, def);
});
var $ZodCIDRv6 = /* @__PURE__ */ $constructor("$ZodCIDRv6", (inst, def) => {
  def.pattern ?? (def.pattern = cidrv6);
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    const parts = payload.value.split("/");
    try {
      if (parts.length !== 2)
        throw new Error;
      const [address, prefix] = parts;
      if (!prefix)
        throw new Error;
      const prefixNum = Number(prefix);
      if (`${prefixNum}` !== prefix)
        throw new Error;
      if (prefixNum < 0 || prefixNum > 128)
        throw new Error;
      new URL(`http://[${address}]`);
    } catch {
      payload.issues.push({
        code: "invalid_format",
        format: "cidrv6",
        input: payload.value,
        inst,
        continue: !def.abort
      });
    }
  };
});
function isValidBase64(data) {
  if (data === "")
    return true;
  if (/\s/.test(data))
    return false;
  if (data.length % 4 !== 0)
    return false;
  try {
    atob(data);
    return true;
  } catch {
    return false;
  }
}
var $ZodBase64 = /* @__PURE__ */ $constructor("$ZodBase64", (inst, def) => {
  def.pattern ?? (def.pattern = base64);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64";
  inst._zod.check = (payload) => {
    if (isValidBase64(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
function isValidBase64URL(data) {
  if (!base64url.test(data))
    return false;
  const base64 = data.replace(/[-_]/g, (c) => c === "-" ? "+" : "/");
  const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
  return isValidBase64(padded);
}
var $ZodBase64URL = /* @__PURE__ */ $constructor("$ZodBase64URL", (inst, def) => {
  def.pattern ?? (def.pattern = base64url);
  $ZodStringFormat.init(inst, def);
  inst._zod.bag.contentEncoding = "base64url";
  inst._zod.check = (payload) => {
    if (isValidBase64URL(payload.value))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "base64url",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodE164 = /* @__PURE__ */ $constructor("$ZodE164", (inst, def) => {
  def.pattern ?? (def.pattern = e164);
  $ZodStringFormat.init(inst, def);
});
function isValidJWT(token, algorithm = null) {
  try {
    const tokensParts = token.split(".");
    if (tokensParts.length !== 3)
      return false;
    const [header] = tokensParts;
    if (!header)
      return false;
    const parsedHeader = JSON.parse(atob(header));
    if ("typ" in parsedHeader && parsedHeader?.typ !== "JWT")
      return false;
    if (!parsedHeader.alg)
      return false;
    if (algorithm && (!("alg" in parsedHeader) || parsedHeader.alg !== algorithm))
      return false;
    return true;
  } catch {
    return false;
  }
}
var $ZodJWT = /* @__PURE__ */ $constructor("$ZodJWT", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  inst._zod.check = (payload) => {
    if (isValidJWT(payload.value, def.alg))
      return;
    payload.issues.push({
      code: "invalid_format",
      format: "jwt",
      input: payload.value,
      inst,
      continue: !def.abort
    });
  };
});
var $ZodNumber = /* @__PURE__ */ $constructor("$ZodNumber", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = inst._zod.bag.pattern ?? number;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Number(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "number" && !Number.isNaN(input) && Number.isFinite(input)) {
      return payload;
    }
    const received = typeof input === "number" ? Number.isNaN(input) ? "NaN" : !Number.isFinite(input) ? "Infinity" : undefined : undefined;
    payload.issues.push({
      expected: "number",
      code: "invalid_type",
      input,
      inst,
      ...received ? { received } : {}
    });
    return payload;
  };
});
var $ZodNumberFormat = /* @__PURE__ */ $constructor("$ZodNumberFormat", (inst, def) => {
  $ZodCheckNumberFormat.init(inst, def);
  $ZodNumber.init(inst, def);
});
var $ZodBoolean = /* @__PURE__ */ $constructor("$ZodBoolean", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.pattern = boolean;
  inst._zod.parse = (payload, _ctx) => {
    if (def.coerce)
      try {
        payload.value = Boolean(payload.value);
      } catch (_) {}
    const input = payload.value;
    if (typeof input === "boolean")
      return payload;
    payload.issues.push({
      expected: "boolean",
      code: "invalid_type",
      input,
      inst
    });
    return payload;
  };
});
var $ZodUnknown = /* @__PURE__ */ $constructor("$ZodUnknown", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload) => payload;
});
var $ZodNever = /* @__PURE__ */ $constructor("$ZodNever", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _ctx) => {
    payload.issues.push({
      expected: "never",
      code: "invalid_type",
      input: payload.value,
      inst
    });
    return payload;
  };
});
function handleArrayResult(result, final, index) {
  if (result.issues.length) {
    final.issues.push(...prefixIssues(index, result.issues));
  }
  final.value[index] = result.value;
}
var $ZodArray = /* @__PURE__ */ $constructor("$ZodArray", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!Array.isArray(input)) {
      payload.issues.push({
        expected: "array",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = Array(input.length);
    const proms = [];
    for (let i = 0;i < input.length; i++) {
      const item = input[i];
      const result = def.element._zod.run({
        value: item,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        proms.push(result.then((result) => handleArrayResult(result, payload, i)));
      } else {
        handleArrayResult(result, payload, i);
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
function handlePropertyResult(result, final, key, input, isOptionalIn, isOptionalOut) {
  const isPresent = key in input;
  if (result.issues.length) {
    if (isOptionalIn && isOptionalOut && !isPresent) {
      return;
    }
    final.issues.push(...prefixIssues(key, result.issues));
  }
  if (!isPresent && !isOptionalIn) {
    if (!result.issues.length) {
      final.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: undefined,
        path: [key]
      });
    }
    return;
  }
  if (result.value === undefined) {
    if (isPresent) {
      final.value[key] = undefined;
    }
  } else {
    final.value[key] = result.value;
  }
}
function normalizeDef(def) {
  const keys = Object.keys(def.shape);
  for (const k of keys) {
    if (!def.shape?.[k]?._zod?.traits?.has("$ZodType")) {
      throw new Error(`Invalid element at key "${k}": expected a Zod schema`);
    }
  }
  const okeys = optionalKeys(def.shape);
  return {
    ...def,
    keys,
    keySet: new Set(keys),
    numKeys: keys.length,
    optionalKeys: new Set(okeys)
  };
}
function handleCatchall(proms, input, payload, ctx, def, inst) {
  const unrecognized = [];
  const keySet = def.keySet;
  const _catchall = def.catchall._zod;
  const t = _catchall.def.type;
  const isOptionalIn = _catchall.optin === "optional";
  const isOptionalOut = _catchall.optout === "optional";
  for (const key in input) {
    if (key === "__proto__")
      continue;
    if (keySet.has(key))
      continue;
    if (t === "never") {
      unrecognized.push(key);
      continue;
    }
    const r = _catchall.run({ value: input[key], issues: [] }, ctx);
    if (r instanceof Promise) {
      proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
    } else {
      handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
    }
  }
  if (unrecognized.length) {
    payload.issues.push({
      code: "unrecognized_keys",
      keys: unrecognized,
      input,
      inst
    });
  }
  if (!proms.length)
    return payload;
  return Promise.all(proms).then(() => {
    return payload;
  });
}
var $ZodObject = /* @__PURE__ */ $constructor("$ZodObject", (inst, def) => {
  $ZodType.init(inst, def);
  const desc = Object.getOwnPropertyDescriptor(def, "shape");
  if (!desc?.get) {
    const sh = def.shape;
    Object.defineProperty(def, "shape", {
      get: () => {
        const newSh = { ...sh };
        Object.defineProperty(def, "shape", {
          value: newSh
        });
        return newSh;
      }
    });
  }
  const _normalized = cached(() => normalizeDef(def));
  defineLazy(inst._zod, "propValues", () => {
    const shape = def.shape;
    const propValues = {};
    for (const key in shape) {
      const field = shape[key]._zod;
      if (field.values) {
        propValues[key] ?? (propValues[key] = new Set);
        for (const v of field.values)
          propValues[key].add(v);
      }
    }
    return propValues;
  });
  const isObject2 = isObject;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    payload.value = {};
    const proms = [];
    const shape = value.shape;
    for (const key of value.keys) {
      const el = shape[key];
      const isOptionalIn = el._zod.optin === "optional";
      const isOptionalOut = el._zod.optout === "optional";
      const r = el._zod.run({ value: input[key], issues: [] }, ctx);
      if (r instanceof Promise) {
        proms.push(r.then((r) => handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut)));
      } else {
        handlePropertyResult(r, payload, key, input, isOptionalIn, isOptionalOut);
      }
    }
    if (!catchall) {
      return proms.length ? Promise.all(proms).then(() => payload) : payload;
    }
    return handleCatchall(proms, input, payload, ctx, _normalized.value, inst);
  };
});
var $ZodObjectJIT = /* @__PURE__ */ $constructor("$ZodObjectJIT", (inst, def) => {
  $ZodObject.init(inst, def);
  const superParse = inst._zod.parse;
  const _normalized = cached(() => normalizeDef(def));
  const generateFastpass = (shape) => {
    const doc = new Doc(["shape", "payload", "ctx"]);
    const normalized = _normalized.value;
    const parseStr = (key) => {
      const k = esc(key);
      return `shape[${k}]._zod.run({ value: input[${k}], issues: [] }, ctx)`;
    };
    doc.write(`const input = payload.value;`);
    const ids = Object.create(null);
    let counter = 0;
    for (const key of normalized.keys) {
      ids[key] = `key_${counter++}`;
    }
    doc.write(`const newResult = {};`);
    for (const key of normalized.keys) {
      const id = ids[key];
      const k = esc(key);
      const schema = shape[key];
      const isOptionalIn = schema?._zod?.optin === "optional";
      const isOptionalOut = schema?._zod?.optout === "optional";
      doc.write(`const ${id} = ${parseStr(key)};`);
      if (isOptionalIn && isOptionalOut) {
        doc.write(`
        if (${id}.issues.length) {
          if (${k} in input) {
            payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${k}, ...iss.path] : [${k}]
            })));
          }
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      } else if (!isOptionalIn) {
        doc.write(`
        const ${id}_present = ${k} in input;
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        if (!${id}_present && !${id}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${k}]
          });
        }

        if (${id}_present) {
          if (${id}.value === undefined) {
            newResult[${k}] = undefined;
          } else {
            newResult[${k}] = ${id}.value;
          }
        }

      `);
      } else {
        doc.write(`
        if (${id}.issues.length) {
          payload.issues = payload.issues.concat(${id}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${k}, ...iss.path] : [${k}]
          })));
        }
        
        if (${id}.value === undefined) {
          if (${k} in input) {
            newResult[${k}] = undefined;
          }
        } else {
          newResult[${k}] = ${id}.value;
        }
        
      `);
      }
    }
    doc.write(`payload.value = newResult;`);
    doc.write(`return payload;`);
    const fn = doc.compile();
    return (payload, ctx) => fn(shape, payload, ctx);
  };
  let fastpass;
  const isObject2 = isObject;
  const jit = !globalConfig.jitless;
  const allowsEval2 = allowsEval;
  const fastEnabled = jit && allowsEval2.value;
  const catchall = def.catchall;
  let value;
  inst._zod.parse = (payload, ctx) => {
    value ?? (value = _normalized.value);
    const input = payload.value;
    if (!isObject2(input)) {
      payload.issues.push({
        expected: "object",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    if (jit && fastEnabled && ctx?.async === false && ctx.jitless !== true) {
      if (!fastpass)
        fastpass = generateFastpass(def.shape);
      payload = fastpass(payload, ctx);
      if (!catchall)
        return payload;
      return handleCatchall([], input, payload, ctx, value, inst);
    }
    return superParse(payload, ctx);
  };
});
function handleUnionResults(results, final, inst, ctx) {
  for (const result of results) {
    if (result.issues.length === 0) {
      final.value = result.value;
      return final;
    }
  }
  const nonaborted = results.filter((r) => !aborted(r));
  if (nonaborted.length === 1) {
    final.value = nonaborted[0].value;
    return nonaborted[0];
  }
  final.issues.push({
    code: "invalid_union",
    input: final.value,
    inst,
    errors: results.map((result) => result.issues.map((iss) => finalizeIssue(iss, ctx, config())))
  });
  return final;
}
var $ZodUnion = /* @__PURE__ */ $constructor("$ZodUnion", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.options.some((o) => o._zod.optin === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "optout", () => def.options.some((o) => o._zod.optout === "optional") ? "optional" : undefined);
  defineLazy(inst._zod, "values", () => {
    if (def.options.every((o) => o._zod.values)) {
      return new Set(def.options.flatMap((option) => Array.from(option._zod.values)));
    }
    return;
  });
  defineLazy(inst._zod, "pattern", () => {
    if (def.options.every((o) => o._zod.pattern)) {
      const patterns = def.options.map((o) => o._zod.pattern);
      return new RegExp(`^(${patterns.map((p) => cleanRegex(p.source)).join("|")})$`);
    }
    return;
  });
  const first = def.options.length === 1 ? def.options[0]._zod.run : null;
  inst._zod.parse = (payload, ctx) => {
    if (first) {
      return first(payload, ctx);
    }
    let async = false;
    const results = [];
    for (const option of def.options) {
      const result = option._zod.run({
        value: payload.value,
        issues: []
      }, ctx);
      if (result instanceof Promise) {
        results.push(result);
        async = true;
      } else {
        if (result.issues.length === 0)
          return result;
        results.push(result);
      }
    }
    if (!async)
      return handleUnionResults(results, payload, inst, ctx);
    return Promise.all(results).then((results) => {
      return handleUnionResults(results, payload, inst, ctx);
    });
  };
});
var $ZodIntersection = /* @__PURE__ */ $constructor("$ZodIntersection", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    const left = def.left._zod.run({ value: input, issues: [] }, ctx);
    const right = def.right._zod.run({ value: input, issues: [] }, ctx);
    const async = left instanceof Promise || right instanceof Promise;
    if (async) {
      return Promise.all([left, right]).then(([left, right]) => {
        return handleIntersectionResults(payload, left, right);
      });
    }
    return handleIntersectionResults(payload, left, right);
  };
});
function mergeValues(a, b) {
  if (a === b) {
    return { valid: true, data: a };
  }
  if (a instanceof Date && b instanceof Date && +a === +b) {
    return { valid: true, data: a };
  }
  if (isPlainObject(a) && isPlainObject(b)) {
    const bKeys = Object.keys(b);
    const sharedKeys = Object.keys(a).filter((key) => bKeys.indexOf(key) !== -1);
    const newObj = { ...a, ...b };
    for (const key of sharedKeys) {
      const sharedValue = mergeValues(a[key], b[key]);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [key, ...sharedValue.mergeErrorPath]
        };
      }
      newObj[key] = sharedValue.data;
    }
    return { valid: true, data: newObj };
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return { valid: false, mergeErrorPath: [] };
    }
    const newArray = [];
    for (let index = 0;index < a.length; index++) {
      const itemA = a[index];
      const itemB = b[index];
      const sharedValue = mergeValues(itemA, itemB);
      if (!sharedValue.valid) {
        return {
          valid: false,
          mergeErrorPath: [index, ...sharedValue.mergeErrorPath]
        };
      }
      newArray.push(sharedValue.data);
    }
    return { valid: true, data: newArray };
  }
  return { valid: false, mergeErrorPath: [] };
}
function handleIntersectionResults(result, left, right) {
  const unrecKeys = new Map;
  let unrecIssue;
  for (const iss of left.issues) {
    if (iss.code === "unrecognized_keys") {
      unrecIssue ?? (unrecIssue = iss);
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).l = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  for (const iss of right.issues) {
    if (iss.code === "unrecognized_keys") {
      for (const k of iss.keys) {
        if (!unrecKeys.has(k))
          unrecKeys.set(k, {});
        unrecKeys.get(k).r = true;
      }
    } else {
      result.issues.push(iss);
    }
  }
  const bothKeys = [...unrecKeys].filter(([, f]) => f.l && f.r).map(([k]) => k);
  if (bothKeys.length && unrecIssue) {
    result.issues.push({ ...unrecIssue, keys: bothKeys });
  }
  if (aborted(result))
    return result;
  const merged = mergeValues(left.value, right.value);
  if (!merged.valid) {
    throw new Error(`Unmergable intersection. Error path: ` + `${JSON.stringify(merged.mergeErrorPath)}`);
  }
  result.value = merged.data;
  return result;
}
var $ZodRecord = /* @__PURE__ */ $constructor("$ZodRecord", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, ctx) => {
    const input = payload.value;
    if (!isPlainObject(input)) {
      payload.issues.push({
        expected: "record",
        code: "invalid_type",
        input,
        inst
      });
      return payload;
    }
    const proms = [];
    const values = def.keyType._zod.values;
    if (values) {
      payload.value = {};
      const recordKeys = new Set;
      for (const key of values) {
        if (typeof key === "string" || typeof key === "number" || typeof key === "symbol") {
          recordKeys.add(typeof key === "number" ? key.toString() : key);
          const keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
          if (keyResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (keyResult.issues.length) {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
            continue;
          }
          const outKey = keyResult.value;
          const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
          if (result instanceof Promise) {
            proms.push(result.then((result) => {
              if (result.issues.length) {
                payload.issues.push(...prefixIssues(key, result.issues));
              }
              payload.value[outKey] = result.value;
            }));
          } else {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[outKey] = result.value;
          }
        }
      }
      let unrecognized;
      for (const key in input) {
        if (!recordKeys.has(key)) {
          unrecognized = unrecognized ?? [];
          unrecognized.push(key);
        }
      }
      if (unrecognized && unrecognized.length > 0) {
        payload.issues.push({
          code: "unrecognized_keys",
          input,
          inst,
          keys: unrecognized
        });
      }
    } else {
      payload.value = {};
      for (const key of Reflect.ownKeys(input)) {
        if (key === "__proto__")
          continue;
        if (!Object.prototype.propertyIsEnumerable.call(input, key))
          continue;
        let keyResult = def.keyType._zod.run({ value: key, issues: [] }, ctx);
        if (keyResult instanceof Promise) {
          throw new Error("Async schemas not supported in object keys currently");
        }
        const checkNumericKey = typeof key === "string" && number.test(key) && keyResult.issues.length;
        if (checkNumericKey) {
          const retryResult = def.keyType._zod.run({ value: Number(key), issues: [] }, ctx);
          if (retryResult instanceof Promise) {
            throw new Error("Async schemas not supported in object keys currently");
          }
          if (retryResult.issues.length === 0) {
            keyResult = retryResult;
          }
        }
        if (keyResult.issues.length) {
          if (def.mode === "loose") {
            payload.value[key] = input[key];
          } else {
            payload.issues.push({
              code: "invalid_key",
              origin: "record",
              issues: keyResult.issues.map((iss) => finalizeIssue(iss, ctx, config())),
              input: key,
              path: [key],
              inst
            });
          }
          continue;
        }
        const result = def.valueType._zod.run({ value: input[key], issues: [] }, ctx);
        if (result instanceof Promise) {
          proms.push(result.then((result) => {
            if (result.issues.length) {
              payload.issues.push(...prefixIssues(key, result.issues));
            }
            payload.value[keyResult.value] = result.value;
          }));
        } else {
          if (result.issues.length) {
            payload.issues.push(...prefixIssues(key, result.issues));
          }
          payload.value[keyResult.value] = result.value;
        }
      }
    }
    if (proms.length) {
      return Promise.all(proms).then(() => payload);
    }
    return payload;
  };
});
var $ZodEnum = /* @__PURE__ */ $constructor("$ZodEnum", (inst, def) => {
  $ZodType.init(inst, def);
  const values = getEnumValues(def.entries);
  const valuesSet = new Set(values);
  inst._zod.values = valuesSet;
  inst._zod.pattern = new RegExp(`^(${values.filter((k) => propertyKeyTypes.has(typeof k)).map((o) => typeof o === "string" ? escapeRegex(o) : o.toString()).join("|")})$`);
  inst._zod.parse = (payload, _ctx) => {
    const input = payload.value;
    if (valuesSet.has(input)) {
      return payload;
    }
    payload.issues.push({
      code: "invalid_value",
      values,
      input,
      inst
    });
    return payload;
  };
});
var $ZodTransform = /* @__PURE__ */ $constructor("$ZodTransform", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    const _out = def.transform(payload.value, payload);
    if (ctx.async) {
      const output = _out instanceof Promise ? _out : Promise.resolve(_out);
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    if (_out instanceof Promise) {
      throw new $ZodAsyncError;
    }
    payload.value = _out;
    payload.fallback = true;
    return payload;
  };
});
function handleOptionalResult(result, input) {
  if (input === undefined && (result.issues.length || result.fallback)) {
    return { issues: [], value: undefined };
  }
  return result;
}
var $ZodOptional = /* @__PURE__ */ $constructor("$ZodOptional", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  inst._zod.optout = "optional";
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, undefined]) : undefined;
  });
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)})?$`) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (def.innerType._zod.optin === "optional") {
      const input = payload.value;
      const result = def.innerType._zod.run(payload, ctx);
      if (result instanceof Promise)
        return result.then((r) => handleOptionalResult(r, input));
      return handleOptionalResult(result, input);
    }
    if (payload.value === undefined) {
      return payload;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodExactOptional = /* @__PURE__ */ $constructor("$ZodExactOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "pattern", () => def.innerType._zod.pattern);
  inst._zod.parse = (payload, ctx) => {
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNullable = /* @__PURE__ */ $constructor("$ZodNullable", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "optin", () => def.innerType._zod.optin);
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "pattern", () => {
    const pattern = def.innerType._zod.pattern;
    return pattern ? new RegExp(`^(${cleanRegex(pattern.source)}|null)$`) : undefined;
  });
  defineLazy(inst._zod, "values", () => {
    return def.innerType._zod.values ? new Set([...def.innerType._zod.values, null]) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    if (payload.value === null)
      return payload;
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodDefault = /* @__PURE__ */ $constructor("$ZodDefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
      return payload;
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleDefaultResult(result, def));
    }
    return handleDefaultResult(result, def);
  };
});
function handleDefaultResult(payload, def) {
  if (payload.value === undefined) {
    payload.value = def.defaultValue;
  }
  return payload;
}
var $ZodPrefault = /* @__PURE__ */ $constructor("$ZodPrefault", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    if (payload.value === undefined) {
      payload.value = def.defaultValue;
    }
    return def.innerType._zod.run(payload, ctx);
  };
});
var $ZodNonOptional = /* @__PURE__ */ $constructor("$ZodNonOptional", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => {
    const v = def.innerType._zod.values;
    return v ? new Set([...v].filter((x) => x !== undefined)) : undefined;
  });
  inst._zod.parse = (payload, ctx) => {
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => handleNonOptionalResult(result, inst));
    }
    return handleNonOptionalResult(result, inst);
  };
});
function handleNonOptionalResult(payload, inst) {
  if (!payload.issues.length && payload.value === undefined) {
    payload.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: payload.value,
      inst
    });
  }
  return payload;
}
var $ZodCatch = /* @__PURE__ */ $constructor("$ZodCatch", (inst, def) => {
  $ZodType.init(inst, def);
  inst._zod.optin = "optional";
  defineLazy(inst._zod, "optout", () => def.innerType._zod.optout);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then((result) => {
        payload.value = result.value;
        if (result.issues.length) {
          payload.value = def.catchValue({
            ...payload,
            error: {
              issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
            },
            input: payload.value
          });
          payload.issues = [];
          payload.fallback = true;
        }
        return payload;
      });
    }
    payload.value = result.value;
    if (result.issues.length) {
      payload.value = def.catchValue({
        ...payload,
        error: {
          issues: result.issues.map((iss) => finalizeIssue(iss, ctx, config()))
        },
        input: payload.value
      });
      payload.issues = [];
      payload.fallback = true;
    }
    return payload;
  };
});
var $ZodPipe = /* @__PURE__ */ $constructor("$ZodPipe", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "values", () => def.in._zod.values);
  defineLazy(inst._zod, "optin", () => def.in._zod.optin);
  defineLazy(inst._zod, "optout", () => def.out._zod.optout);
  defineLazy(inst._zod, "propValues", () => def.in._zod.propValues);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      const right = def.out._zod.run(payload, ctx);
      if (right instanceof Promise) {
        return right.then((right) => handlePipeResult(right, def.in, ctx));
      }
      return handlePipeResult(right, def.in, ctx);
    }
    const left = def.in._zod.run(payload, ctx);
    if (left instanceof Promise) {
      return left.then((left) => handlePipeResult(left, def.out, ctx));
    }
    return handlePipeResult(left, def.out, ctx);
  };
});
function handlePipeResult(left, next, ctx) {
  if (left.issues.length) {
    left.aborted = true;
    return left;
  }
  return next._zod.run({ value: left.value, issues: left.issues, fallback: left.fallback }, ctx);
}
var $ZodReadonly = /* @__PURE__ */ $constructor("$ZodReadonly", (inst, def) => {
  $ZodType.init(inst, def);
  defineLazy(inst._zod, "propValues", () => def.innerType._zod.propValues);
  defineLazy(inst._zod, "values", () => def.innerType._zod.values);
  defineLazy(inst._zod, "optin", () => def.innerType?._zod?.optin);
  defineLazy(inst._zod, "optout", () => def.innerType?._zod?.optout);
  inst._zod.parse = (payload, ctx) => {
    if (ctx.direction === "backward") {
      return def.innerType._zod.run(payload, ctx);
    }
    const result = def.innerType._zod.run(payload, ctx);
    if (result instanceof Promise) {
      return result.then(handleReadonlyResult);
    }
    return handleReadonlyResult(result);
  };
});
function handleReadonlyResult(payload) {
  payload.value = Object.freeze(payload.value);
  return payload;
}
var $ZodCustom = /* @__PURE__ */ $constructor("$ZodCustom", (inst, def) => {
  $ZodCheck.init(inst, def);
  $ZodType.init(inst, def);
  inst._zod.parse = (payload, _) => {
    return payload;
  };
  inst._zod.check = (payload) => {
    const input = payload.value;
    const r = def.fn(input);
    if (r instanceof Promise) {
      return r.then((r) => handleRefineResult(r, payload, input, inst));
    }
    handleRefineResult(r, payload, input, inst);
    return;
  };
});
function handleRefineResult(result, payload, input, inst) {
  if (!result) {
    const _iss = {
      code: "custom",
      input,
      inst,
      path: [...inst._zod.def.path ?? []],
      continue: !inst._zod.def.abort
    };
    if (inst._zod.def.params)
      _iss.params = inst._zod.def.params;
    payload.issues.push(issue(_iss));
  }
}
// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/zod/v4/core/registries.js
var _a2;
var $output = Symbol("ZodOutput");
var $input = Symbol("ZodInput");

class $ZodRegistry {
  constructor() {
    this._map = new WeakMap;
    this._idmap = new Map;
  }
  add(schema, ..._meta) {
    const meta = _meta[0];
    this._map.set(schema, meta);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.set(meta.id, schema);
    }
    return this;
  }
  clear() {
    this._map = new WeakMap;
    this._idmap = new Map;
    return this;
  }
  remove(schema) {
    const meta = this._map.get(schema);
    if (meta && typeof meta === "object" && "id" in meta) {
      this._idmap.delete(meta.id);
    }
    this._map.delete(schema);
    return this;
  }
  get(schema) {
    const p = schema._zod.parent;
    if (p) {
      const pm = { ...this.get(p) ?? {} };
      delete pm.id;
      const f = { ...pm, ...this._map.get(schema) };
      return Object.keys(f).length ? f : undefined;
    }
    return this._map.get(schema);
  }
  has(schema) {
    return this._map.has(schema);
  }
}
function registry() {
  return new $ZodRegistry;
}
(_a2 = globalThis).__zod_globalRegistry ?? (_a2.__zod_globalRegistry = registry());
var globalRegistry = globalThis.__zod_globalRegistry;
// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/zod/v4/core/api.js
function _string(Class, params) {
  return new Class({
    type: "string",
    ...normalizeParams(params)
  });
}
function _email(Class, params) {
  return new Class({
    type: "string",
    format: "email",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _guid(Class, params) {
  return new Class({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuid(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _uuidv4(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v4",
    ...normalizeParams(params)
  });
}
function _uuidv6(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v6",
    ...normalizeParams(params)
  });
}
function _uuidv7(Class, params) {
  return new Class({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: false,
    version: "v7",
    ...normalizeParams(params)
  });
}
function _url(Class, params) {
  return new Class({
    type: "string",
    format: "url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _emoji2(Class, params) {
  return new Class({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _nanoid(Class, params) {
  return new Class({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid(Class, params) {
  return new Class({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cuid2(Class, params) {
  return new Class({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ulid(Class, params) {
  return new Class({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _xid(Class, params) {
  return new Class({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ksuid(Class, params) {
  return new Class({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv4(Class, params) {
  return new Class({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _ipv6(Class, params) {
  return new Class({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv4(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _cidrv6(Class, params) {
  return new Class({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64(Class, params) {
  return new Class({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _base64url(Class, params) {
  return new Class({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _e164(Class, params) {
  return new Class({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _jwt(Class, params) {
  return new Class({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: false,
    ...normalizeParams(params)
  });
}
function _isoDateTime(Class, params) {
  return new Class({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: false,
    local: false,
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDate(Class, params) {
  return new Class({
    type: "string",
    format: "date",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _isoTime(Class, params) {
  return new Class({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...normalizeParams(params)
  });
}
function _isoDuration(Class, params) {
  return new Class({
    type: "string",
    format: "duration",
    check: "string_format",
    ...normalizeParams(params)
  });
}
function _number(Class, params) {
  return new Class({
    type: "number",
    checks: [],
    ...normalizeParams(params)
  });
}
function _int(Class, params) {
  return new Class({
    type: "number",
    check: "number_format",
    abort: false,
    format: "safeint",
    ...normalizeParams(params)
  });
}
function _boolean(Class, params) {
  return new Class({
    type: "boolean",
    ...normalizeParams(params)
  });
}
function _unknown(Class) {
  return new Class({
    type: "unknown"
  });
}
function _never(Class, params) {
  return new Class({
    type: "never",
    ...normalizeParams(params)
  });
}
function _lt(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _lte(value, params) {
  return new $ZodCheckLessThan({
    check: "less_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _gt(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: false
  });
}
function _gte(value, params) {
  return new $ZodCheckGreaterThan({
    check: "greater_than",
    ...normalizeParams(params),
    value,
    inclusive: true
  });
}
function _multipleOf(value, params) {
  return new $ZodCheckMultipleOf({
    check: "multiple_of",
    ...normalizeParams(params),
    value
  });
}
function _maxLength(maximum, params) {
  const ch = new $ZodCheckMaxLength({
    check: "max_length",
    ...normalizeParams(params),
    maximum
  });
  return ch;
}
function _minLength(minimum, params) {
  return new $ZodCheckMinLength({
    check: "min_length",
    ...normalizeParams(params),
    minimum
  });
}
function _length(length, params) {
  return new $ZodCheckLengthEquals({
    check: "length_equals",
    ...normalizeParams(params),
    length
  });
}
function _regex(pattern, params) {
  return new $ZodCheckRegex({
    check: "string_format",
    format: "regex",
    ...normalizeParams(params),
    pattern
  });
}
function _lowercase(params) {
  return new $ZodCheckLowerCase({
    check: "string_format",
    format: "lowercase",
    ...normalizeParams(params)
  });
}
function _uppercase(params) {
  return new $ZodCheckUpperCase({
    check: "string_format",
    format: "uppercase",
    ...normalizeParams(params)
  });
}
function _includes(includes, params) {
  return new $ZodCheckIncludes({
    check: "string_format",
    format: "includes",
    ...normalizeParams(params),
    includes
  });
}
function _startsWith(prefix, params) {
  return new $ZodCheckStartsWith({
    check: "string_format",
    format: "starts_with",
    ...normalizeParams(params),
    prefix
  });
}
function _endsWith(suffix, params) {
  return new $ZodCheckEndsWith({
    check: "string_format",
    format: "ends_with",
    ...normalizeParams(params),
    suffix
  });
}
function _overwrite(tx) {
  return new $ZodCheckOverwrite({
    check: "overwrite",
    tx
  });
}
function _normalize(form) {
  return _overwrite((input) => input.normalize(form));
}
function _trim() {
  return _overwrite((input) => input.trim());
}
function _toLowerCase() {
  return _overwrite((input) => input.toLowerCase());
}
function _toUpperCase() {
  return _overwrite((input) => input.toUpperCase());
}
function _slugify() {
  return _overwrite((input) => slugify(input));
}
function _array(Class, element, params) {
  return new Class({
    type: "array",
    element,
    ...normalizeParams(params)
  });
}
function _refine(Class, fn, _params) {
  const schema = new Class({
    type: "custom",
    check: "custom",
    fn,
    ...normalizeParams(_params)
  });
  return schema;
}
function _superRefine(fn, params) {
  const ch = _check((payload) => {
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, ch._zod.def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(issue(_issue));
      }
    };
    return fn(payload.value, payload);
  }, params);
  return ch;
}
function _check(fn, params) {
  const ch = new $ZodCheck({
    check: "custom",
    ...normalizeParams(params)
  });
  ch._zod.check = fn;
  return ch;
}
// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/zod/v4/core/to-json-schema.js
function initializeContext(params) {
  let target = params?.target ?? "draft-2020-12";
  if (target === "draft-4")
    target = "draft-04";
  if (target === "draft-7")
    target = "draft-07";
  return {
    processors: params.processors ?? {},
    metadataRegistry: params?.metadata ?? globalRegistry,
    target,
    unrepresentable: params?.unrepresentable ?? "throw",
    override: params?.override ?? (() => {}),
    io: params?.io ?? "output",
    counter: 0,
    seen: new Map,
    cycles: params?.cycles ?? "ref",
    reused: params?.reused ?? "inline",
    external: params?.external ?? undefined
  };
}
function process(schema, ctx, _params = { path: [], schemaPath: [] }) {
  var _a;
  const def = schema._zod.def;
  const seen = ctx.seen.get(schema);
  if (seen) {
    seen.count++;
    const isCycle = _params.schemaPath.includes(schema);
    if (isCycle) {
      seen.cycle = _params.path;
    }
    return seen.schema;
  }
  const result = { schema: {}, count: 1, cycle: undefined, path: _params.path };
  ctx.seen.set(schema, result);
  const overrideSchema = schema._zod.toJSONSchema?.();
  if (overrideSchema) {
    result.schema = overrideSchema;
  } else {
    const params = {
      ..._params,
      schemaPath: [..._params.schemaPath, schema],
      path: _params.path
    };
    if (schema._zod.processJSONSchema) {
      schema._zod.processJSONSchema(ctx, result.schema, params);
    } else {
      const _json = result.schema;
      const processor = ctx.processors[def.type];
      if (!processor) {
        throw new Error(`[toJSONSchema]: Non-representable type encountered: ${def.type}`);
      }
      processor(schema, ctx, _json, params);
    }
    const parent = schema._zod.parent;
    if (parent) {
      if (!result.ref)
        result.ref = parent;
      process(parent, ctx, params);
      ctx.seen.get(parent).isParent = true;
    }
  }
  const meta = ctx.metadataRegistry.get(schema);
  if (meta)
    Object.assign(result.schema, meta);
  if (ctx.io === "input" && isTransforming(schema)) {
    delete result.schema.examples;
    delete result.schema.default;
  }
  if (ctx.io === "input" && "_prefault" in result.schema)
    (_a = result.schema).default ?? (_a.default = result.schema._prefault);
  delete result.schema._prefault;
  const _result = ctx.seen.get(schema);
  return _result.schema;
}
function extractDefs(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const idToSchema = new Map;
  for (const entry of ctx.seen.entries()) {
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      const existing = idToSchema.get(id);
      if (existing && existing !== entry[0]) {
        throw new Error(`Duplicate schema id "${id}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
      }
      idToSchema.set(id, entry[0]);
    }
  }
  const makeURI = (entry) => {
    const defsSegment = ctx.target === "draft-2020-12" ? "$defs" : "definitions";
    if (ctx.external) {
      const externalId = ctx.external.registry.get(entry[0])?.id;
      const uriGenerator = ctx.external.uri ?? ((id) => id);
      if (externalId) {
        return { ref: uriGenerator(externalId) };
      }
      const id = entry[1].defId ?? entry[1].schema.id ?? `schema${ctx.counter++}`;
      entry[1].defId = id;
      return { defId: id, ref: `${uriGenerator("__shared")}#/${defsSegment}/${id}` };
    }
    if (entry[1] === root) {
      return { ref: "#" };
    }
    const uriPrefix = `#`;
    const defUriPrefix = `${uriPrefix}/${defsSegment}/`;
    const defId = entry[1].schema.id ?? `__schema${ctx.counter++}`;
    return { defId, ref: defUriPrefix + defId };
  };
  const extractToDef = (entry) => {
    if (entry[1].schema.$ref) {
      return;
    }
    const seen = entry[1];
    const { ref, defId } = makeURI(entry);
    seen.def = { ...seen.schema };
    if (defId)
      seen.defId = defId;
    const schema = seen.schema;
    for (const key in schema) {
      delete schema[key];
    }
    schema.$ref = ref;
  };
  if (ctx.cycles === "throw") {
    for (const entry of ctx.seen.entries()) {
      const seen = entry[1];
      if (seen.cycle) {
        throw new Error("Cycle detected: " + `#/${seen.cycle?.join("/")}/<root>` + '\n\nSet the `cycles` parameter to `"ref"` to resolve cyclical schemas with defs.');
      }
    }
  }
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (schema === entry[0]) {
      extractToDef(entry);
      continue;
    }
    if (ctx.external) {
      const ext = ctx.external.registry.get(entry[0])?.id;
      if (schema !== entry[0] && ext) {
        extractToDef(entry);
        continue;
      }
    }
    const id = ctx.metadataRegistry.get(entry[0])?.id;
    if (id) {
      extractToDef(entry);
      continue;
    }
    if (seen.cycle) {
      extractToDef(entry);
      continue;
    }
    if (seen.count > 1) {
      if (ctx.reused === "ref") {
        extractToDef(entry);
        continue;
      }
    }
  }
}
function finalize(ctx, schema) {
  const root = ctx.seen.get(schema);
  if (!root)
    throw new Error("Unprocessed schema. This is a bug in Zod.");
  const flattenRef = (zodSchema) => {
    const seen = ctx.seen.get(zodSchema);
    if (seen.ref === null)
      return;
    const schema = seen.def ?? seen.schema;
    const _cached = { ...schema };
    const ref = seen.ref;
    seen.ref = null;
    if (ref) {
      flattenRef(ref);
      const refSeen = ctx.seen.get(ref);
      const refSchema = refSeen.schema;
      if (refSchema.$ref && (ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0")) {
        schema.allOf = schema.allOf ?? [];
        schema.allOf.push(refSchema);
      } else {
        Object.assign(schema, refSchema);
      }
      Object.assign(schema, _cached);
      const isParentRef = zodSchema._zod.parent === ref;
      if (isParentRef) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (!(key in _cached)) {
            delete schema[key];
          }
        }
      }
      if (refSchema.$ref && refSeen.def) {
        for (const key in schema) {
          if (key === "$ref" || key === "allOf")
            continue;
          if (key in refSeen.def && JSON.stringify(schema[key]) === JSON.stringify(refSeen.def[key])) {
            delete schema[key];
          }
        }
      }
    }
    const parent = zodSchema._zod.parent;
    if (parent && parent !== ref) {
      flattenRef(parent);
      const parentSeen = ctx.seen.get(parent);
      if (parentSeen?.schema.$ref) {
        schema.$ref = parentSeen.schema.$ref;
        if (parentSeen.def) {
          for (const key in schema) {
            if (key === "$ref" || key === "allOf")
              continue;
            if (key in parentSeen.def && JSON.stringify(schema[key]) === JSON.stringify(parentSeen.def[key])) {
              delete schema[key];
            }
          }
        }
      }
    }
    ctx.override({
      zodSchema,
      jsonSchema: schema,
      path: seen.path ?? []
    });
  };
  for (const entry of [...ctx.seen.entries()].reverse()) {
    flattenRef(entry[0]);
  }
  const result = {};
  if (ctx.target === "draft-2020-12") {
    result.$schema = "https://json-schema.org/draft/2020-12/schema";
  } else if (ctx.target === "draft-07") {
    result.$schema = "http://json-schema.org/draft-07/schema#";
  } else if (ctx.target === "draft-04") {
    result.$schema = "http://json-schema.org/draft-04/schema#";
  } else if (ctx.target === "openapi-3.0") {}
  if (ctx.external?.uri) {
    const id = ctx.external.registry.get(schema)?.id;
    if (!id)
      throw new Error("Schema is missing an `id` property");
    result.$id = ctx.external.uri(id);
  }
  Object.assign(result, root.def ?? root.schema);
  const rootMetaId = ctx.metadataRegistry.get(schema)?.id;
  if (rootMetaId !== undefined && result.id === rootMetaId)
    delete result.id;
  const defs = ctx.external?.defs ?? {};
  for (const entry of ctx.seen.entries()) {
    const seen = entry[1];
    if (seen.def && seen.defId) {
      if (seen.def.id === seen.defId)
        delete seen.def.id;
      defs[seen.defId] = seen.def;
    }
  }
  if (ctx.external) {} else {
    if (Object.keys(defs).length > 0) {
      if (ctx.target === "draft-2020-12") {
        result.$defs = defs;
      } else {
        result.definitions = defs;
      }
    }
  }
  try {
    const finalized = JSON.parse(JSON.stringify(result));
    Object.defineProperty(finalized, "~standard", {
      value: {
        ...schema["~standard"],
        jsonSchema: {
          input: createStandardJSONSchemaMethod(schema, "input", ctx.processors),
          output: createStandardJSONSchemaMethod(schema, "output", ctx.processors)
        }
      },
      enumerable: false,
      writable: false
    });
    return finalized;
  } catch (_err) {
    throw new Error("Error converting schema to JSON.");
  }
}
function isTransforming(_schema, _ctx) {
  const ctx = _ctx ?? { seen: new Set };
  if (ctx.seen.has(_schema))
    return false;
  ctx.seen.add(_schema);
  const def = _schema._zod.def;
  if (def.type === "transform")
    return true;
  if (def.type === "array")
    return isTransforming(def.element, ctx);
  if (def.type === "set")
    return isTransforming(def.valueType, ctx);
  if (def.type === "lazy")
    return isTransforming(def.getter(), ctx);
  if (def.type === "promise" || def.type === "optional" || def.type === "nonoptional" || def.type === "nullable" || def.type === "readonly" || def.type === "default" || def.type === "prefault") {
    return isTransforming(def.innerType, ctx);
  }
  if (def.type === "intersection") {
    return isTransforming(def.left, ctx) || isTransforming(def.right, ctx);
  }
  if (def.type === "record" || def.type === "map") {
    return isTransforming(def.keyType, ctx) || isTransforming(def.valueType, ctx);
  }
  if (def.type === "pipe") {
    if (_schema._zod.traits.has("$ZodCodec"))
      return true;
    return isTransforming(def.in, ctx) || isTransforming(def.out, ctx);
  }
  if (def.type === "object") {
    for (const key in def.shape) {
      if (isTransforming(def.shape[key], ctx))
        return true;
    }
    return false;
  }
  if (def.type === "union") {
    for (const option of def.options) {
      if (isTransforming(option, ctx))
        return true;
    }
    return false;
  }
  if (def.type === "tuple") {
    for (const item of def.items) {
      if (isTransforming(item, ctx))
        return true;
    }
    if (def.rest && isTransforming(def.rest, ctx))
      return true;
    return false;
  }
  return false;
}
var createToJSONSchemaMethod = (schema, processors = {}) => (params) => {
  const ctx = initializeContext({ ...params, processors });
  process(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
var createStandardJSONSchemaMethod = (schema, io, processors = {}) => (params) => {
  const { libraryOptions, target } = params ?? {};
  const ctx = initializeContext({ ...libraryOptions ?? {}, target, io, processors });
  process(schema, ctx);
  extractDefs(ctx, schema);
  return finalize(ctx, schema);
};
// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/zod/v4/core/json-schema-processors.js
var formatMap = {
  guid: "uuid",
  url: "uri",
  datetime: "date-time",
  json_string: "json-string",
  regex: ""
};
var stringProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  json.type = "string";
  const { minimum, maximum, format, patterns, contentEncoding } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minLength = minimum;
  if (typeof maximum === "number")
    json.maxLength = maximum;
  if (format) {
    json.format = formatMap[format] ?? format;
    if (json.format === "")
      delete json.format;
    if (format === "time") {
      delete json.format;
    }
  }
  if (contentEncoding)
    json.contentEncoding = contentEncoding;
  if (patterns && patterns.size > 0) {
    const regexes = [...patterns];
    if (regexes.length === 1)
      json.pattern = regexes[0].source;
    else if (regexes.length > 1) {
      json.allOf = [
        ...regexes.map((regex) => ({
          ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
          pattern: regex.source
        }))
      ];
    }
  }
};
var numberProcessor = (schema, ctx, _json, _params) => {
  const json = _json;
  const { minimum, maximum, format, multipleOf, exclusiveMaximum, exclusiveMinimum } = schema._zod.bag;
  if (typeof format === "string" && format.includes("int"))
    json.type = "integer";
  else
    json.type = "number";
  const exMin = typeof exclusiveMinimum === "number" && exclusiveMinimum >= (minimum ?? Number.NEGATIVE_INFINITY);
  const exMax = typeof exclusiveMaximum === "number" && exclusiveMaximum <= (maximum ?? Number.POSITIVE_INFINITY);
  const legacy = ctx.target === "draft-04" || ctx.target === "openapi-3.0";
  if (exMin) {
    if (legacy) {
      json.minimum = exclusiveMinimum;
      json.exclusiveMinimum = true;
    } else {
      json.exclusiveMinimum = exclusiveMinimum;
    }
  } else if (typeof minimum === "number") {
    json.minimum = minimum;
  }
  if (exMax) {
    if (legacy) {
      json.maximum = exclusiveMaximum;
      json.exclusiveMaximum = true;
    } else {
      json.exclusiveMaximum = exclusiveMaximum;
    }
  } else if (typeof maximum === "number") {
    json.maximum = maximum;
  }
  if (typeof multipleOf === "number")
    json.multipleOf = multipleOf;
};
var booleanProcessor = (_schema, _ctx, json, _params) => {
  json.type = "boolean";
};
var neverProcessor = (_schema, _ctx, json, _params) => {
  json.not = {};
};
var unknownProcessor = (_schema, _ctx, _json, _params) => {};
var enumProcessor = (schema, _ctx, json, _params) => {
  const def = schema._zod.def;
  const values = getEnumValues(def.entries);
  if (values.every((v) => typeof v === "number"))
    json.type = "number";
  if (values.every((v) => typeof v === "string"))
    json.type = "string";
  json.enum = values;
};
var customProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Custom types cannot be represented in JSON Schema");
  }
};
var transformProcessor = (_schema, ctx, _json, _params) => {
  if (ctx.unrepresentable === "throw") {
    throw new Error("Transforms cannot be represented in JSON Schema");
  }
};
var arrayProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  const { minimum, maximum } = schema._zod.bag;
  if (typeof minimum === "number")
    json.minItems = minimum;
  if (typeof maximum === "number")
    json.maxItems = maximum;
  json.type = "array";
  json.items = process(def.element, ctx, {
    ...params,
    path: [...params.path, "items"]
  });
};
var objectProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  json.properties = {};
  const shape = def.shape;
  for (const key in shape) {
    json.properties[key] = process(shape[key], ctx, {
      ...params,
      path: [...params.path, "properties", key]
    });
  }
  const allKeys = new Set(Object.keys(shape));
  const requiredKeys = new Set([...allKeys].filter((key) => {
    const v = def.shape[key]._zod;
    if (ctx.io === "input") {
      return v.optin === undefined;
    } else {
      return v.optout === undefined;
    }
  }));
  if (requiredKeys.size > 0) {
    json.required = Array.from(requiredKeys);
  }
  if (def.catchall?._zod.def.type === "never") {
    json.additionalProperties = false;
  } else if (!def.catchall) {
    if (ctx.io === "output")
      json.additionalProperties = false;
  } else if (def.catchall) {
    json.additionalProperties = process(def.catchall, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
};
var unionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const isExclusive = def.inclusive === false;
  const options = def.options.map((x, i) => process(x, ctx, {
    ...params,
    path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
  }));
  if (isExclusive) {
    json.oneOf = options;
  } else {
    json.anyOf = options;
  }
};
var intersectionProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const a = process(def.left, ctx, {
    ...params,
    path: [...params.path, "allOf", 0]
  });
  const b = process(def.right, ctx, {
    ...params,
    path: [...params.path, "allOf", 1]
  });
  const isSimpleIntersection = (val) => ("allOf" in val) && Object.keys(val).length === 1;
  const allOf = [
    ...isSimpleIntersection(a) ? a.allOf : [a],
    ...isSimpleIntersection(b) ? b.allOf : [b]
  ];
  json.allOf = allOf;
};
var recordProcessor = (schema, ctx, _json, params) => {
  const json = _json;
  const def = schema._zod.def;
  json.type = "object";
  const keyType = def.keyType;
  const keyBag = keyType._zod.bag;
  const patterns = keyBag?.patterns;
  if (def.mode === "loose" && patterns && patterns.size > 0) {
    const valueSchema = process(def.valueType, ctx, {
      ...params,
      path: [...params.path, "patternProperties", "*"]
    });
    json.patternProperties = {};
    for (const pattern of patterns) {
      json.patternProperties[pattern.source] = valueSchema;
    }
  } else {
    if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
      json.propertyNames = process(def.keyType, ctx, {
        ...params,
        path: [...params.path, "propertyNames"]
      });
    }
    json.additionalProperties = process(def.valueType, ctx, {
      ...params,
      path: [...params.path, "additionalProperties"]
    });
  }
  const keyValues = keyType._zod.values;
  if (keyValues) {
    const validKeyValues = [...keyValues].filter((v) => typeof v === "string" || typeof v === "number");
    if (validKeyValues.length > 0) {
      json.required = validKeyValues;
    }
  }
};
var nullableProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  const inner = process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  if (ctx.target === "openapi-3.0") {
    seen.ref = def.innerType;
    json.nullable = true;
  } else {
    json.anyOf = [inner, { type: "null" }];
  }
};
var nonoptionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
var defaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.default = JSON.parse(JSON.stringify(def.defaultValue));
};
var prefaultProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  if (ctx.io === "input")
    json._prefault = JSON.parse(JSON.stringify(def.defaultValue));
};
var catchProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  let catchValue;
  try {
    catchValue = def.catchValue(undefined);
  } catch {
    throw new Error("Dynamic catch values are not supported in JSON Schema");
  }
  json.default = catchValue;
};
var pipeProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  const inIsTransform = def.in._zod.traits.has("$ZodTransform");
  const innerType = ctx.io === "input" ? inIsTransform ? def.out : def.in : def.out;
  process(innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = innerType;
};
var readonlyProcessor = (schema, ctx, json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
  json.readOnly = true;
};
var optionalProcessor = (schema, ctx, _json, params) => {
  const def = schema._zod.def;
  process(def.innerType, ctx, params);
  const seen = ctx.seen.get(schema);
  seen.ref = def.innerType;
};
// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/zod/v4/classic/iso.js
var ZodISODateTime = /* @__PURE__ */ $constructor("ZodISODateTime", (inst, def) => {
  $ZodISODateTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function datetime2(params) {
  return _isoDateTime(ZodISODateTime, params);
}
var ZodISODate = /* @__PURE__ */ $constructor("ZodISODate", (inst, def) => {
  $ZodISODate.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function date2(params) {
  return _isoDate(ZodISODate, params);
}
var ZodISOTime = /* @__PURE__ */ $constructor("ZodISOTime", (inst, def) => {
  $ZodISOTime.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function time2(params) {
  return _isoTime(ZodISOTime, params);
}
var ZodISODuration = /* @__PURE__ */ $constructor("ZodISODuration", (inst, def) => {
  $ZodISODuration.init(inst, def);
  ZodStringFormat.init(inst, def);
});
function duration2(params) {
  return _isoDuration(ZodISODuration, params);
}

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/zod/v4/classic/errors.js
var initializer2 = (inst, issues) => {
  $ZodError.init(inst, issues);
  inst.name = "ZodError";
  Object.defineProperties(inst, {
    format: {
      value: (mapper) => formatError(inst, mapper)
    },
    flatten: {
      value: (mapper) => flattenError(inst, mapper)
    },
    addIssue: {
      value: (issue) => {
        inst.issues.push(issue);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    addIssues: {
      value: (issues) => {
        inst.issues.push(...issues);
        inst.message = JSON.stringify(inst.issues, jsonStringifyReplacer, 2);
      }
    },
    isEmpty: {
      get() {
        return inst.issues.length === 0;
      }
    }
  });
};
var ZodRealError = /* @__PURE__ */ $constructor("ZodError", initializer2, {
  Parent: Error
});

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/zod/v4/classic/parse.js
var parse3 = /* @__PURE__ */ _parse(ZodRealError);
var parseAsync2 = /* @__PURE__ */ _parseAsync(ZodRealError);
var safeParse2 = /* @__PURE__ */ _safeParse(ZodRealError);
var safeParseAsync2 = /* @__PURE__ */ _safeParseAsync(ZodRealError);
var encode = /* @__PURE__ */ _encode(ZodRealError);
var decode = /* @__PURE__ */ _decode(ZodRealError);
var encodeAsync = /* @__PURE__ */ _encodeAsync(ZodRealError);
var decodeAsync = /* @__PURE__ */ _decodeAsync(ZodRealError);
var safeEncode = /* @__PURE__ */ _safeEncode(ZodRealError);
var safeDecode = /* @__PURE__ */ _safeDecode(ZodRealError);
var safeEncodeAsync = /* @__PURE__ */ _safeEncodeAsync(ZodRealError);
var safeDecodeAsync = /* @__PURE__ */ _safeDecodeAsync(ZodRealError);

// ../ts-spaces/mns-mrj-ltqwym-ldhty/node_modules/zod/v4/classic/schemas.js
var _installedGroups = /* @__PURE__ */ new WeakMap;
function _installLazyMethods(inst, group, methods) {
  const proto = Object.getPrototypeOf(inst);
  let installed = _installedGroups.get(proto);
  if (!installed) {
    installed = new Set;
    _installedGroups.set(proto, installed);
  }
  if (installed.has(group))
    return;
  installed.add(group);
  for (const key in methods) {
    const fn = methods[key];
    Object.defineProperty(proto, key, {
      configurable: true,
      enumerable: false,
      get() {
        const bound = fn.bind(this);
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: bound
        });
        return bound;
      },
      set(v) {
        Object.defineProperty(this, key, {
          configurable: true,
          writable: true,
          enumerable: true,
          value: v
        });
      }
    });
  }
}
var ZodType = /* @__PURE__ */ $constructor("ZodType", (inst, def) => {
  $ZodType.init(inst, def);
  Object.assign(inst["~standard"], {
    jsonSchema: {
      input: createStandardJSONSchemaMethod(inst, "input"),
      output: createStandardJSONSchemaMethod(inst, "output")
    }
  });
  inst.toJSONSchema = createToJSONSchemaMethod(inst, {});
  inst.def = def;
  inst.type = def.type;
  Object.defineProperty(inst, "_def", { value: def });
  inst.parse = (data, params) => parse3(inst, data, params, { callee: inst.parse });
  inst.safeParse = (data, params) => safeParse2(inst, data, params);
  inst.parseAsync = async (data, params) => parseAsync2(inst, data, params, { callee: inst.parseAsync });
  inst.safeParseAsync = async (data, params) => safeParseAsync2(inst, data, params);
  inst.spa = inst.safeParseAsync;
  inst.encode = (data, params) => encode(inst, data, params);
  inst.decode = (data, params) => decode(inst, data, params);
  inst.encodeAsync = async (data, params) => encodeAsync(inst, data, params);
  inst.decodeAsync = async (data, params) => decodeAsync(inst, data, params);
  inst.safeEncode = (data, params) => safeEncode(inst, data, params);
  inst.safeDecode = (data, params) => safeDecode(inst, data, params);
  inst.safeEncodeAsync = async (data, params) => safeEncodeAsync(inst, data, params);
  inst.safeDecodeAsync = async (data, params) => safeDecodeAsync(inst, data, params);
  _installLazyMethods(inst, "ZodType", {
    check(...chks) {
      const def = this.def;
      return this.clone(mergeDefs(def, {
        checks: [
          ...def.checks ?? [],
          ...chks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
        ]
      }), { parent: true });
    },
    with(...chks) {
      return this.check(...chks);
    },
    clone(def, params) {
      return clone(this, def, params);
    },
    brand() {
      return this;
    },
    register(reg, meta) {
      reg.add(this, meta);
      return this;
    },
    refine(check, params) {
      return this.check(refine(check, params));
    },
    superRefine(refinement, params) {
      return this.check(superRefine(refinement, params));
    },
    overwrite(fn) {
      return this.check(_overwrite(fn));
    },
    optional() {
      return optional(this);
    },
    exactOptional() {
      return exactOptional(this);
    },
    nullable() {
      return nullable(this);
    },
    nullish() {
      return optional(nullable(this));
    },
    nonoptional(params) {
      return nonoptional(this, params);
    },
    array() {
      return array(this);
    },
    or(arg) {
      return union2([this, arg]);
    },
    and(arg) {
      return intersection(this, arg);
    },
    transform(tx) {
      return pipe(this, transform(tx));
    },
    default(d) {
      return _default(this, d);
    },
    prefault(d) {
      return prefault(this, d);
    },
    catch(params) {
      return _catch(this, params);
    },
    pipe(target) {
      return pipe(this, target);
    },
    readonly() {
      return readonly(this);
    },
    describe(description) {
      const cl = this.clone();
      globalRegistry.add(cl, { description });
      return cl;
    },
    meta(...args) {
      if (args.length === 0)
        return globalRegistry.get(this);
      const cl = this.clone();
      globalRegistry.add(cl, args[0]);
      return cl;
    },
    isOptional() {
      return this.safeParse(undefined).success;
    },
    isNullable() {
      return this.safeParse(null).success;
    },
    apply(fn) {
      return fn(this);
    }
  });
  Object.defineProperty(inst, "description", {
    get() {
      return globalRegistry.get(inst)?.description;
    },
    configurable: true
  });
  return inst;
});
var _ZodString = /* @__PURE__ */ $constructor("_ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => stringProcessor(inst, ctx, json, params);
  const bag = inst._zod.bag;
  inst.format = bag.format ?? null;
  inst.minLength = bag.minimum ?? null;
  inst.maxLength = bag.maximum ?? null;
  _installLazyMethods(inst, "_ZodString", {
    regex(...args) {
      return this.check(_regex(...args));
    },
    includes(...args) {
      return this.check(_includes(...args));
    },
    startsWith(...args) {
      return this.check(_startsWith(...args));
    },
    endsWith(...args) {
      return this.check(_endsWith(...args));
    },
    min(...args) {
      return this.check(_minLength(...args));
    },
    max(...args) {
      return this.check(_maxLength(...args));
    },
    length(...args) {
      return this.check(_length(...args));
    },
    nonempty(...args) {
      return this.check(_minLength(1, ...args));
    },
    lowercase(params) {
      return this.check(_lowercase(params));
    },
    uppercase(params) {
      return this.check(_uppercase(params));
    },
    trim() {
      return this.check(_trim());
    },
    normalize(...args) {
      return this.check(_normalize(...args));
    },
    toLowerCase() {
      return this.check(_toLowerCase());
    },
    toUpperCase() {
      return this.check(_toUpperCase());
    },
    slugify() {
      return this.check(_slugify());
    }
  });
});
var ZodString = /* @__PURE__ */ $constructor("ZodString", (inst, def) => {
  $ZodString.init(inst, def);
  _ZodString.init(inst, def);
  inst.email = (params) => inst.check(_email(ZodEmail, params));
  inst.url = (params) => inst.check(_url(ZodURL, params));
  inst.jwt = (params) => inst.check(_jwt(ZodJWT, params));
  inst.emoji = (params) => inst.check(_emoji2(ZodEmoji, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.uuid = (params) => inst.check(_uuid(ZodUUID, params));
  inst.uuidv4 = (params) => inst.check(_uuidv4(ZodUUID, params));
  inst.uuidv6 = (params) => inst.check(_uuidv6(ZodUUID, params));
  inst.uuidv7 = (params) => inst.check(_uuidv7(ZodUUID, params));
  inst.nanoid = (params) => inst.check(_nanoid(ZodNanoID, params));
  inst.guid = (params) => inst.check(_guid(ZodGUID, params));
  inst.cuid = (params) => inst.check(_cuid(ZodCUID, params));
  inst.cuid2 = (params) => inst.check(_cuid2(ZodCUID2, params));
  inst.ulid = (params) => inst.check(_ulid(ZodULID, params));
  inst.base64 = (params) => inst.check(_base64(ZodBase64, params));
  inst.base64url = (params) => inst.check(_base64url(ZodBase64URL, params));
  inst.xid = (params) => inst.check(_xid(ZodXID, params));
  inst.ksuid = (params) => inst.check(_ksuid(ZodKSUID, params));
  inst.ipv4 = (params) => inst.check(_ipv4(ZodIPv4, params));
  inst.ipv6 = (params) => inst.check(_ipv6(ZodIPv6, params));
  inst.cidrv4 = (params) => inst.check(_cidrv4(ZodCIDRv4, params));
  inst.cidrv6 = (params) => inst.check(_cidrv6(ZodCIDRv6, params));
  inst.e164 = (params) => inst.check(_e164(ZodE164, params));
  inst.datetime = (params) => inst.check(datetime2(params));
  inst.date = (params) => inst.check(date2(params));
  inst.time = (params) => inst.check(time2(params));
  inst.duration = (params) => inst.check(duration2(params));
});
function string2(params) {
  return _string(ZodString, params);
}
var ZodStringFormat = /* @__PURE__ */ $constructor("ZodStringFormat", (inst, def) => {
  $ZodStringFormat.init(inst, def);
  _ZodString.init(inst, def);
});
var ZodEmail = /* @__PURE__ */ $constructor("ZodEmail", (inst, def) => {
  $ZodEmail.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodGUID = /* @__PURE__ */ $constructor("ZodGUID", (inst, def) => {
  $ZodGUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodUUID = /* @__PURE__ */ $constructor("ZodUUID", (inst, def) => {
  $ZodUUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodURL = /* @__PURE__ */ $constructor("ZodURL", (inst, def) => {
  $ZodURL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodEmoji = /* @__PURE__ */ $constructor("ZodEmoji", (inst, def) => {
  $ZodEmoji.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNanoID = /* @__PURE__ */ $constructor("ZodNanoID", (inst, def) => {
  $ZodNanoID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID = /* @__PURE__ */ $constructor("ZodCUID", (inst, def) => {
  $ZodCUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCUID2 = /* @__PURE__ */ $constructor("ZodCUID2", (inst, def) => {
  $ZodCUID2.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodULID = /* @__PURE__ */ $constructor("ZodULID", (inst, def) => {
  $ZodULID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodXID = /* @__PURE__ */ $constructor("ZodXID", (inst, def) => {
  $ZodXID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodKSUID = /* @__PURE__ */ $constructor("ZodKSUID", (inst, def) => {
  $ZodKSUID.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv4 = /* @__PURE__ */ $constructor("ZodIPv4", (inst, def) => {
  $ZodIPv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodIPv6 = /* @__PURE__ */ $constructor("ZodIPv6", (inst, def) => {
  $ZodIPv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv4 = /* @__PURE__ */ $constructor("ZodCIDRv4", (inst, def) => {
  $ZodCIDRv4.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodCIDRv6 = /* @__PURE__ */ $constructor("ZodCIDRv6", (inst, def) => {
  $ZodCIDRv6.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64 = /* @__PURE__ */ $constructor("ZodBase64", (inst, def) => {
  $ZodBase64.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodBase64URL = /* @__PURE__ */ $constructor("ZodBase64URL", (inst, def) => {
  $ZodBase64URL.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodE164 = /* @__PURE__ */ $constructor("ZodE164", (inst, def) => {
  $ZodE164.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodJWT = /* @__PURE__ */ $constructor("ZodJWT", (inst, def) => {
  $ZodJWT.init(inst, def);
  ZodStringFormat.init(inst, def);
});
var ZodNumber = /* @__PURE__ */ $constructor("ZodNumber", (inst, def) => {
  $ZodNumber.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => numberProcessor(inst, ctx, json, params);
  _installLazyMethods(inst, "ZodNumber", {
    gt(value, params) {
      return this.check(_gt(value, params));
    },
    gte(value, params) {
      return this.check(_gte(value, params));
    },
    min(value, params) {
      return this.check(_gte(value, params));
    },
    lt(value, params) {
      return this.check(_lt(value, params));
    },
    lte(value, params) {
      return this.check(_lte(value, params));
    },
    max(value, params) {
      return this.check(_lte(value, params));
    },
    int(params) {
      return this.check(int(params));
    },
    safe(params) {
      return this.check(int(params));
    },
    positive(params) {
      return this.check(_gt(0, params));
    },
    nonnegative(params) {
      return this.check(_gte(0, params));
    },
    negative(params) {
      return this.check(_lt(0, params));
    },
    nonpositive(params) {
      return this.check(_lte(0, params));
    },
    multipleOf(value, params) {
      return this.check(_multipleOf(value, params));
    },
    step(value, params) {
      return this.check(_multipleOf(value, params));
    },
    finite() {
      return this;
    }
  });
  const bag = inst._zod.bag;
  inst.minValue = Math.max(bag.minimum ?? Number.NEGATIVE_INFINITY, bag.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null;
  inst.maxValue = Math.min(bag.maximum ?? Number.POSITIVE_INFINITY, bag.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null;
  inst.isInt = (bag.format ?? "").includes("int") || Number.isSafeInteger(bag.multipleOf ?? 0.5);
  inst.isFinite = true;
  inst.format = bag.format ?? null;
});
function number2(params) {
  return _number(ZodNumber, params);
}
var ZodNumberFormat = /* @__PURE__ */ $constructor("ZodNumberFormat", (inst, def) => {
  $ZodNumberFormat.init(inst, def);
  ZodNumber.init(inst, def);
});
function int(params) {
  return _int(ZodNumberFormat, params);
}
var ZodBoolean = /* @__PURE__ */ $constructor("ZodBoolean", (inst, def) => {
  $ZodBoolean.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => booleanProcessor(inst, ctx, json, params);
});
function boolean2(params) {
  return _boolean(ZodBoolean, params);
}
var ZodUnknown = /* @__PURE__ */ $constructor("ZodUnknown", (inst, def) => {
  $ZodUnknown.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unknownProcessor(inst, ctx, json, params);
});
function unknown() {
  return _unknown(ZodUnknown);
}
var ZodNever = /* @__PURE__ */ $constructor("ZodNever", (inst, def) => {
  $ZodNever.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => neverProcessor(inst, ctx, json, params);
});
function never(params) {
  return _never(ZodNever, params);
}
var ZodArray = /* @__PURE__ */ $constructor("ZodArray", (inst, def) => {
  $ZodArray.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => arrayProcessor(inst, ctx, json, params);
  inst.element = def.element;
  _installLazyMethods(inst, "ZodArray", {
    min(n, params) {
      return this.check(_minLength(n, params));
    },
    nonempty(params) {
      return this.check(_minLength(1, params));
    },
    max(n, params) {
      return this.check(_maxLength(n, params));
    },
    length(n, params) {
      return this.check(_length(n, params));
    },
    unwrap() {
      return this.element;
    }
  });
});
function array(element, params) {
  return _array(ZodArray, element, params);
}
var ZodObject = /* @__PURE__ */ $constructor("ZodObject", (inst, def) => {
  $ZodObjectJIT.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => objectProcessor(inst, ctx, json, params);
  defineLazy(inst, "shape", () => {
    return def.shape;
  });
  _installLazyMethods(inst, "ZodObject", {
    keyof() {
      return _enum(Object.keys(this._zod.def.shape));
    },
    catchall(catchall) {
      return this.clone({ ...this._zod.def, catchall });
    },
    passthrough() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    loose() {
      return this.clone({ ...this._zod.def, catchall: unknown() });
    },
    strict() {
      return this.clone({ ...this._zod.def, catchall: never() });
    },
    strip() {
      return this.clone({ ...this._zod.def, catchall: undefined });
    },
    extend(incoming) {
      return extend(this, incoming);
    },
    safeExtend(incoming) {
      return safeExtend(this, incoming);
    },
    merge(other) {
      return merge(this, other);
    },
    pick(mask) {
      return pick(this, mask);
    },
    omit(mask) {
      return omit(this, mask);
    },
    partial(...args) {
      return partial(ZodOptional, this, args[0]);
    },
    required(...args) {
      return required(ZodNonOptional, this, args[0]);
    }
  });
});
function object(shape, params) {
  const def = {
    type: "object",
    shape: shape ?? {},
    ...normalizeParams(params)
  };
  return new ZodObject(def);
}
var ZodUnion = /* @__PURE__ */ $constructor("ZodUnion", (inst, def) => {
  $ZodUnion.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => unionProcessor(inst, ctx, json, params);
  inst.options = def.options;
});
function union2(options, params) {
  return new ZodUnion({
    type: "union",
    options,
    ...normalizeParams(params)
  });
}
var ZodIntersection = /* @__PURE__ */ $constructor("ZodIntersection", (inst, def) => {
  $ZodIntersection.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => intersectionProcessor(inst, ctx, json, params);
});
function intersection(left, right) {
  return new ZodIntersection({
    type: "intersection",
    left,
    right
  });
}
var ZodRecord = /* @__PURE__ */ $constructor("ZodRecord", (inst, def) => {
  $ZodRecord.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => recordProcessor(inst, ctx, json, params);
  inst.keyType = def.keyType;
  inst.valueType = def.valueType;
});
function record(keyType, valueType, params) {
  if (!valueType || !valueType._zod) {
    return new ZodRecord({
      type: "record",
      keyType: string2(),
      valueType: keyType,
      ...normalizeParams(valueType)
    });
  }
  return new ZodRecord({
    type: "record",
    keyType,
    valueType,
    ...normalizeParams(params)
  });
}
var ZodEnum = /* @__PURE__ */ $constructor("ZodEnum", (inst, def) => {
  $ZodEnum.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => enumProcessor(inst, ctx, json, params);
  inst.enum = def.entries;
  inst.options = Object.values(def.entries);
  const keys = new Set(Object.keys(def.entries));
  inst.extract = (values, params) => {
    const newEntries = {};
    for (const value of values) {
      if (keys.has(value)) {
        newEntries[value] = def.entries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
  inst.exclude = (values, params) => {
    const newEntries = { ...def.entries };
    for (const value of values) {
      if (keys.has(value)) {
        delete newEntries[value];
      } else
        throw new Error(`Key ${value} not found in enum`);
    }
    return new ZodEnum({
      ...def,
      checks: [],
      ...normalizeParams(params),
      entries: newEntries
    });
  };
});
function _enum(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v) => [v, v])) : values;
  return new ZodEnum({
    type: "enum",
    entries,
    ...normalizeParams(params)
  });
}
var ZodTransform = /* @__PURE__ */ $constructor("ZodTransform", (inst, def) => {
  $ZodTransform.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => transformProcessor(inst, ctx, json, params);
  inst._zod.parse = (payload, _ctx) => {
    if (_ctx.direction === "backward") {
      throw new $ZodEncodeError(inst.constructor.name);
    }
    payload.addIssue = (issue2) => {
      if (typeof issue2 === "string") {
        payload.issues.push(issue(issue2, payload.value, def));
      } else {
        const _issue = issue2;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = inst);
        payload.issues.push(issue(_issue));
      }
    };
    const output = def.transform(payload.value, payload);
    if (output instanceof Promise) {
      return output.then((output) => {
        payload.value = output;
        payload.fallback = true;
        return payload;
      });
    }
    payload.value = output;
    payload.fallback = true;
    return payload;
  };
});
function transform(fn) {
  return new ZodTransform({
    type: "transform",
    transform: fn
  });
}
var ZodOptional = /* @__PURE__ */ $constructor("ZodOptional", (inst, def) => {
  $ZodOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function optional(innerType) {
  return new ZodOptional({
    type: "optional",
    innerType
  });
}
var ZodExactOptional = /* @__PURE__ */ $constructor("ZodExactOptional", (inst, def) => {
  $ZodExactOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => optionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function exactOptional(innerType) {
  return new ZodExactOptional({
    type: "optional",
    innerType
  });
}
var ZodNullable = /* @__PURE__ */ $constructor("ZodNullable", (inst, def) => {
  $ZodNullable.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nullableProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nullable(innerType) {
  return new ZodNullable({
    type: "nullable",
    innerType
  });
}
var ZodDefault = /* @__PURE__ */ $constructor("ZodDefault", (inst, def) => {
  $ZodDefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => defaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeDefault = inst.unwrap;
});
function _default(innerType, defaultValue) {
  return new ZodDefault({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodPrefault = /* @__PURE__ */ $constructor("ZodPrefault", (inst, def) => {
  $ZodPrefault.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => prefaultProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function prefault(innerType, defaultValue) {
  return new ZodPrefault({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : shallowClone(defaultValue);
    }
  });
}
var ZodNonOptional = /* @__PURE__ */ $constructor("ZodNonOptional", (inst, def) => {
  $ZodNonOptional.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => nonoptionalProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function nonoptional(innerType, params) {
  return new ZodNonOptional({
    type: "nonoptional",
    innerType,
    ...normalizeParams(params)
  });
}
var ZodCatch = /* @__PURE__ */ $constructor("ZodCatch", (inst, def) => {
  $ZodCatch.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => catchProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
  inst.removeCatch = inst.unwrap;
});
function _catch(innerType, catchValue) {
  return new ZodCatch({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : () => catchValue
  });
}
var ZodPipe = /* @__PURE__ */ $constructor("ZodPipe", (inst, def) => {
  $ZodPipe.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => pipeProcessor(inst, ctx, json, params);
  inst.in = def.in;
  inst.out = def.out;
});
function pipe(in_, out) {
  return new ZodPipe({
    type: "pipe",
    in: in_,
    out
  });
}
var ZodReadonly = /* @__PURE__ */ $constructor("ZodReadonly", (inst, def) => {
  $ZodReadonly.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => readonlyProcessor(inst, ctx, json, params);
  inst.unwrap = () => inst._zod.def.innerType;
});
function readonly(innerType) {
  return new ZodReadonly({
    type: "readonly",
    innerType
  });
}
var ZodCustom = /* @__PURE__ */ $constructor("ZodCustom", (inst, def) => {
  $ZodCustom.init(inst, def);
  ZodType.init(inst, def);
  inst._zod.processJSONSchema = (ctx, json, params) => customProcessor(inst, ctx, json, params);
});
function refine(fn, _params = {}) {
  return _refine(ZodCustom, fn, _params);
}
function superRefine(fn, params) {
  return _superRefine(fn, params);
}
// src/sdk-shim.ts
function defineAction(definition) {
  return definition;
}
// src/platform/schema.ts
var accessKeys = sqliteTable("access_keys", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  role: text("role", { enum: ["domain", "manager", "owner"] }).notNull(),
  domainId: integer("domain_id"),
  label: text("label").notNull(),
  keyHash: text("key_hash").notNull(),
  salt: text("salt").notNull()
});
var keyVault = sqliteTable("key_vault", {
  accessKeyId: integer("access_key_id").primaryKey(),
  plainKey: text("plain_key").notNull()
});
var domainPayloads = sqliteTable("domain_payloads", {
  domainId: integer("domain_id").notNull(),
  kind: text("kind", { enum: ["data", "library"] }).notNull(),
  iv: text("iv").notNull(),
  ciphertext: text("ciphertext").notNull()
}, (t) => [primaryKey({ columns: [t.domainId, t.kind] })]);
var wrappedKeys = sqliteTable("wrapped_keys", {
  domainId: integer("domain_id").notNull(),
  accessKeyId: integer("access_key_id").notNull(),
  iv: text("iv").notNull(),
  wrappedDek: text("wrapped_dek").notNull()
}, (t) => [primaryKey({ columns: [t.domainId, t.accessKeyId] })]);
var domainState = sqliteTable("domain_state", {
  domainId: integer("domain_id").primaryKey(),
  locked: integer("locked").notNull().default(0)
});
var entries = sqliteTable("entries", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  domainId: integer("domain_id").notNull(),
  kind: text("kind").notNull(),
  status: text("status").notNull(),
  indicator: text("indicator").notNull().default(""),
  rowKey: text("row_key").notNull().default(""),
  targetEntryId: integer("target_entry_id"),
  authorRole: text("author_role").notNull(),
  iv: text("iv").notNull(),
  ciphertext: text("ciphertext").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var loginEvents = sqliteTable("login_events", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull().default(""),
  role: text("role", { enum: ["domain", "manager", "owner"] }).notNull(),
  domainId: integer("domain_id"),
  label: text("label").notNull().default(""),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var settings = sqliteTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull()
});
var syncMeta = sqliteTable("sync_meta", {
  id: integer("id").primaryKey(),
  version: integer("version").notNull().default(0)
});
var libraryBackups = sqliteTable("library_backups", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  domainId: integer("domain_id").notNull(),
  fromVersion: integer("from_version").notNull(),
  iv: text("iv").notNull(),
  ciphertext: text("ciphertext").notNull(),
  replacedByRole: text("replaced_by_role").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});
var contentBackups = sqliteTable("content_backups", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  domainId: integer("domain_id").notNull(),
  fromVersion: integer("from_version").notNull(),
  iv: text("iv").notNull(),
  ciphertext: text("ciphertext").notNull(),
  replacedByRole: text("replaced_by_role").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date)
});

// src/platform/seed-data.ts
var CONTENT_VERSION = 7;
var SEED_DOMAINS = [{ domainId: 1, name: "إنجاز الطلبة", dataGzipB64: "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", libraryGzipB64: "H4sIAAAAAAACA+2d224cSZKmX4XQdWGAUUm72HmQvVnMRS+6MWhgMAP0zl4sFntBiqSyyL3RI9SyVKRSpLIplg6pJ0m+zZqZu8cpIyIjM+PgEfGhUS3mKcLD7Tez38zNzf/3i3/963//25/+9r/+61/+9j/++u//9uKf/stP4a0X//Tf/tuLf/wH+d+Ln17+9OJPf/7zX/9DvvKnf33x04vNw/PZ89nJ88Vmvfn+fHGyuX0+33yT/243d/ru02b5vHi+kpdL99l7eeNM/ro8eT59vrL3ni+eF/KFlfvCjfzmdvMkv/kgF9Dvbh6fL+XF5s59eeua8pa+cSZDsG99kcs96p/38qXV5sPm/57IO9+f324eTzZ/l++/0Qtfnmw+6Tifz082S3mM8+cr+VPutJQL/765d6O51YtvHnTA6f0u5VLynbIh1j+yvVzqYz/IwFbyp1zIXfOt/OJ3vd5iawibT/LGnd4kHcJCJvnSBrB5r3O52Nzr9SpmTAYkw/qW/6nMyqk91/r5zeYpzIy8On/+RadkbZJ5K0KVn+gcfNEZCm/ISOSS65P06fSTf3jxzz9VY+VJJPJO5/tG7vhRpVFASxinDOpJ3jkAMPaVr/Lxryd7okUuei4TsjwOL8nDhLFOGEEN77RZyffOt+/UCwD/5S//9pe//ek//vJnxd+NXONx87kaf7mJT+/opGS3Wcm/HzJIPN/80OfS66zl2nfuuwt749Gu9NVfz7+pD7VQQ3kQ8gaUbM8wtqk4Fl4XMgq7bIIxDy69wFLRpwBy8/Db5o/sVdf2xPJYamBW8n5iUFbytafNh0ZIa+YXQRpIOxxpXoiH2TQ3uHUOaTnvurKhOu/qhyUzYzA6jGwBrD485CgwgznqCjULudrixNmk9eazcp6PMoKlYUXGeOZltAzgEbujMpWr+bcuheLaFT6rXntpuMGfKn1uBLAD3R8Aix1gLvBSUbk//65PppbonWLl3J7FjejcQ87wZxdybtFmSO/1oAFVmVB1gO72YA0X2JELBDUw8pYZ+Z2GahXcqiInVQBY5ltv5RFPj86EgrLp+0Fgh3Hry7iVe01QBvHaSbwAEGmIvtIQSxnJrVy1asVHH750kTE/eW60JUC8q1+MBGJT9oQpuCqMGeDCAZbgxhXMHJJ6Dzav4Mya1EWAFtACWuBGRWAdkv4EWKSkmqWkwBiurtbV/fvf/vovf/XFoZEW51HXMv64rQxmkVXmAbOpwYyyPEhWRyQrRqDBtUbFtQANfq9Lvzd0XRV+b3TGCMiQ6Gwn0ZlFV4RlUQBtNLaJojoMVa+GisIo0gd9pg8iRB3ucVohYTxVeCBrNMQrnuo6QDMtczR0RRV4mjilAmB4uYZebugCKaACVKilm1fa6efyDp4i9x/yi7uoOngq6Ex2F3TxrOviKSDR4WRti/x5GQQSYiW5xjf7qQl2reO/lTsmHMhmScTuVtMW7oZyj3U9gNK2nhUQGrit55nMj2gfjT17bezZNybL+i+GgXpgBqlc7uU+00EnX/yl2pe21KaxOWbxtseGiWpm5MOViOIXnYRHe7J77Sz70a7qn0YFeKrCLkkxJWC9PRHklPEt8ApeMaS9A7M5fwSYkzCkJuEB8HpoASyWE4BGDVAs6FRdO6YSJGbXYn0mcB/oBUNZmtlJaJk8G1AEivtmw2/lVnqx+1JDp2v/uiRitR066rBsWxhzkkhMMFuRFsdPA8mYIWm1ms0AOWDBMCicUzgzCkzirKcZwQA+gpbhghbQBymEFEIKQWFmu0ZDJPbZGxkTOE32FzPmMHgTJX0YOrzsYF7WUD90Rhr8kfoDjdC+oWgfsIP5DcH8wB3kD/JHxDsj/JUfz9BknyhbUghHug9Hxo1PLCb4BJ8E0D0E0OW9/zsHIsXVcMmRQhDjNy/nDCDxxnhjkDfxjDbQA3oREcFwvEYZAKmZBnVzQh22bk4RBxgkyOgtyABsxBX9xRWgDVLXP6nLnjJUijy2f+BHj/SjYAz32bn7BGR4zd685j5nP1DFDN6mhjfs25ySbqCPMKGHMAGYESn0ESmAM8hbp+TtVcVRcWt9WL3xg446d+JcJAfHiUpcCfg4P+7w8+MUj5fVVm2Rp3P6j+Dz+frERHqvj/R8XY+mcG6c3NxPexmMhj08LkCcw+MGPzyuC0CWnXV0kH0r+Nd0rH1t2Ekt3qVNxB1uuCu6J99552ZSkPooErBDWE8dYNVFXqkLvjRELsPNPJSDrbrc/OHMCogEka0Qw6UhwXDwaMGG+bI/9ME0oXoSvKJd6y6AcmXifPJizHLJHcD0QuwbmAdWEu/hxoFg9EbRSa+eNg4MOYzfICnmm81XgdRpyDWrdRLROSye24Ne+mGeJ5Gvmym950OIlotS1oG6YYwfmRjDKRlDX2zXwA0PVHqHIZyhIXSorDGDg9WBYvumZvviQxkmb7qBb6Y6r4nP7a1WD8xN0MClYKszcmBschjLrWR82nzTp7UFDV2516ve+2V8+/O8umqq8Bi1aDt8cbe9ILayuADeBuR6hRzGbrokzsFukCwdaCNLAgwxer0YvbL+s33Brd0KAkpLxxzUgkNwGK1ZHFMhC0CcB00EoSA0Jpc9qoIrgDcV4EVf3EJeGrQNUVeAiZtYGBJ/KQuQm0vAEX+JC1icxlpwOeoiq3UBbFMheKOoNgBuc/GzwJFIo/9II+aiA8A2PV4H3jBu3Rm31007VNnYfDeYuFpVZXPIyTBpVlXdrCpnxdzc2Gs3Ndcn8rFiZ+3Evch0AspYOffS2zn7YrB02aZD9Vjz/av0Ec4clGPuX9UKtmhktWcjqwHB2rCT0B6WcfBCrMPwjPMeWaAMeAFvtEnF1w33MPUFzX33zwG92djNPDR1Kld+dwd4JOnTZtIHowgIB88ElWwz0RHeuORjVXwOScRTD+Gpt5LkvWIVAwkW67FYl9MEh7DF49giiIMa9kINX7746WVx4SbZ0HQh3/0eagWTIsMbn4P3Gfovih3H5NzKcfKOJYzeyACqqrNLNi+l6zRZSIrYZET3OikXJrYMYs7sxa8Jl5Q7uudMyOWDofiueByTaOWyybklbgjndrTQ93SkKsk/3MXO0znZLkvPTtDSMmtX6qgu9fubv+tD2e2SKzg/tjA1vLe7LDPZuToV9UsqMlt+2v2CytofYZQ5LUTHklgJ/4Zm+p500SSBen7ZpAQq8rXV8ztFyI3c8WPw0ruhkn26kyJu8iWrvxRBUDRddoDY0oR4ZawgGlBoilR8xIdaUOR1ejcMdPhvTFRysaSU13RVLdhpou6povQCjMKShEL9sgIXZorMoqW2oKBBGaXRabzX5Q1nd9/Y2utpDjnZX8hFVzLKfE2LuuVVx8qeLvoWBN+bAdgHHIqHt24kW3g5zs5W0fZHGeS7zafKZQUVtUyazeud+eNfdVYEPTqURnAr91jAbeJwC+x8vfmsglvaT+88L0yXrTRM/JSRuF7ok931/vltPb4CJna4OWHBtzlGVPikkiClNle/Z97tSkRmPwJXg+HqQKc5Biz1xIBBU4qmTESnDyrE+RdHc3/zUaDfmeX2er3dwpglHzxdfHRfPwZp9W4weXodUanfyzL0BHMnWq1lOJTvybgd7OQmWlEABudo0YbHGX5zXnwMy4Z37c277sqSwuNIbhyX3ABokLXWyVoFmnCdGLSBDRrxAvFCy/GCr7ctjxa23N+jzOCp3NReplKqhWTZemZhmQADNxcDB9zgbW3zNjBFeqPP9IZvTFJO0cAbNuxgGwamoPmt0fz8piaKzoBX5/CiyIwgspsgMoc2Ss5A2VxQBhcbK7/fA0zk9TFmQxozljaJCVqPCeKozcCwTcd7UuZDar/11P4eQIOmYc06t2ZwMbhYz1wMu4Zj7daxRlWiAdjG70QBFO6yM3dJMQa52f5ys1GhDVM2Fd8IoGD2XTD7n6t6IsofP6wV4yR7Ip6JUBfaUXJyXRHv9B55GMifl+H74eBsudk3U/0731fwwe73IfQRzjbRdENf2F3WtejJtEncDz2xtklsGydxNUrsGytlrezSEkIDTHXP8/2LDsMXDys77M1K4O5K3V3SC1j++KGsXaelqBeaNbCu03q3+9CoOdgHcYo7IGgibQbBkmVFmb2Q+9QVxgZcKyvi3YFi42NpgV+rmYhbbUO++Vo0bTLmlVLxc8+q3mSnM29kvMuyB14rZd4KG0eGRUzhxE1h3mXugF/bNRoZ1lHduh9AxpdHyx0T8ahZWyfPG/n5R0VkY2NUIGn6VsjuXhX6+INdsHugY5f39Ev3yXE5S80Aa6xysnNlfPuAk1/8iRmGv9vN52mhFPo5J/qJDQWdEFLMJYS0b0Laa70eZhYSMAfcYo2nTQ+Sk3L3TpY2AlM3lV8Y02kb0/IePWUr4b03UcEkTtEk5gFXW7jD6iXGrkNjB/Ywdf2ZuqT/RX2VGdlJkkFDJIPGhVWMJVgFq2A1ppVzUAkqIw11QCNojDj4YVUGaI7BUIJTcDqUCQ3tRhokKwdcLQSEEzaWryr3Xa8Fyiu984P8bGF/Vpe7jXgXth9qb0CPZTO2CDXIs2yD7SKfCVr5oVw7ON2bT7yuhVKyCVtufu684h4IinQndtCGGe3E7gIopcfT7mdy2gps08drxMpSc3FpD36HXxw0X32z+SqPeOr6del4PxX6dfmcswjOiFo6e2ASTLbG1RQd7wI2TGTKwFbhgRLM5CfMpKudmlY23ylswSbYbHHNJPXP+R4pLkb9rpz3JLsMsvfyHngFrx0lXz7ZlJhpfLAp+RwaBNny33YMnCTsfHe7J7dg7ZIzy7II+HC09pg93BPHHYQqAHhUAG4UdmNliaK6j6KAIlCMLHiqgyReHZTGazDjRSemdFam1C9fN4mTDnDRXXQNB59zMKLgElzGbzfrXHwcsIRszsFOxo9DzOPUzWNpve64VouokpyWpQSSQHJq1nIMmSNAix0lCQ9K4zGt41i8xG5O327GjESMIkYRowgiBys5BqWgNPY6zX0xSsAOeuNE74jX2AHsdCMlYAksI46exrfiDiqnbixBI2gc1Ea+bt6CSKZxFXqLTLEXUTaJmjzs5LoR5frFuAey15+C7J4E4VeKdJX0ItNSRtGjN1Vp2Ut74X6VNPfNdq8pAq3hTt9GOIsg0d4PRrCHvXhn4Ak8R5kaage446j3ANJYXIALcKMJnQAwAJ4ymajK6NcBOr7tc4B3wrQBiALReAlCXQH+pd3okTwC0OzTegJJIDkaNloCVn2cMz1Vl2gK/EZrUkEpKB0PJwWtoHWUnMCifx39jaukKkcw8T5o7dq2/vzip5eVtVQ3MrSPARoJLP+ulU/uPTtZ28qg7vMHtn9JH+a9FeWc+TOpZKAyVyYR1UMd99pe/u6Op/thZVUf7Oz4E7vu0sS79kqiIZ/deJmzyqeOGWUFX0RM2dneFzIuFeelg/yNk40gyi6QP9FQZnzZpIhQLYgvjrw0wf7uTxcrwfet7XN7MBkl+Lg0wPye3cR2K5O6NARncHRhRWdPeY9Wr3DJYZMFHambB19/JZ/5gNhXX3nTmD32y9tCZ7PCoWKmROL/3qvOhovWA9AXmaqwvwdJ5vz6383aVgNJnkFbft01QKkHWg6o9p6C0U3VJ5mZX3Jmci3Tc5fB6Re7tzenRdCmc+IK0NJSQZ/n7RKDMg/3QV9yGCwCJvlG5gS5An6PQutCbn3p5uO9ym5hrmQZAfZyxFIu8WgH/5aZPrXG48Fd28Yyj4e8jHebkXbNaeZp3m5+s2f8dUtWl3vBtqALHssF9SlsLt4L6anEd5vz2plsaOz3lfARytZEpcrNOSrVjkpZffMKhYpMoUozeDqod5tPJ3b91ebGY1bG9kX+Os3wwweD+oet56nXtzr2jr7hwtA4NA4Ph75FTBmdeKGMuDBcWJ8uDI1D4+boxNwyixGMtf3I1ljcSs1juMtvdo9kTtY2w8nCihdMnZbdKcahiegYXq0Xr4a+EZbh0fBoeDR0bCSpD6dQhGG4LNSpBXXy2yzxT6gT8Vbn8VZd3R7aBhtE39A3vBvaNp78BhqGRyMgOyYg+7l6d5Hc9Txox8x3F52JIi90J+tc9xfd6X6+PKzkz8uwN+/B/yFf/2ZKdWfS0o1xKkVTrvOtc8N0m+DCnmBdj8mQJihF5Jw3HDXvnT+tLUd9w7F8D1IZHGEd7bGOQ9AN7+iL2xsgl5uvij8j+W4b/PvNVw2dZdr1pVJ50dff08mxLfWFzfOoG+qGulXT/GHdXV08gP61pn9HxxjoH/qH/uH/5rBwU3kYuV07IZx/z0xuPnK9ERxeKpbvrLnUN+3fpC2LzgpLOmgj3hBtHC74Q91wfpDPochnqB9H+3B2UM9hqSe6iC5CPHsinigbtBNlQ9lQNpRt4jFeXXEV2gevRPvQPnwf2jf9DAu6iC4S9PUU9KFsKBu0szfa+apqn5c74UzFu33C2Sw3e6XHqbHZKwVmerpdKTAXOdLm/EbYzrRQAOiLekB6h+DPjE7EUHvyXukGqvNR7w5rvvPd3YFtYN0D9V/+51///JfcZpQGKHXvHGxCHaoujrWjBV2JoGFDAttLE8VdO3a2BV9lU7XafLQ5bqbPcrHMffN6bQPZ0u39mFIlKdqhGztOpn5+o1R+81sIqB83X/REXbOSWVIf3E4hbC7TiBoagSKgCCgCioAiDKgISXInn1t9tBGt3XM92T2vAhEOnXuMW50Jz/G9ed5YGCYTjjKgDONUhkFCBy9BQgd0A0eBVqAVeAw8Broxft1YKFROnNtY2iTJFGnhha1DLF0QoJH1rfX1lDH7CFuepTDFIereqRREFujCzPNNKMKhVRHtLvGiAYN5A38cDyqALyBm2K+IAs1AM9AMNAPaND/a5I/NgDbhHGYYQpd2l27kF2Kq8w8242JkuyXaq2Bll8Iw2/PQRXQRXRxue16XC/PoI/qIPh6zg6+LJEaZVtZGbygjyghR7Y6o7lOYgy62qottpCFRQpQQJcQhTpmd9rCeUKaO0FK0EC0cMGeDGqKGqGEkqRqUEWVEGYdlpr67PGEiuRq0cGiXuE8VJsqIZyR/2lX+tEENKAqIN8Qbdu4N0UGcIKrYW3j4uqITtk74mR7QQyfsLXd1YvgRazbXltg5Q++e215/Cj2on+TnVyb16xO7S/AF6k9M8lf+pb3wO1rO5Ven2tM943bqwZoPoHTaVn5HCj2yO8DwFLpkD4jdBr2MglTYhTa4YWYfWr+N8FAQFGTcu/hjcC1VKWX0Br2Z4QZnVAPVwKXgUtAbuse0mjRttvmiVkVYzOhsQfFo5WI5Y6QV4OWq6WbHqf0HlBFlRBkHVcbKpUUUEUWcY73NgHFek4JUeCwai8b2VZuKUqKUKOXY3SgxJzqKjg7uOIk2UUFUEDeJjqKjbPsQTXz5D//44qeXFds+dHLebD6GEeXq559UbmEdXYYmNsSW3xOhpGAQYIqLV8B5UTg/vDDZL2VqbvWTpVmAK13Kv3TnRwQlWOq0h+fxk6x6tQoC16laCGUoCshNf3FkCjwbw7qoCjY9y+MOrtgBPj9i3T3nbFx6TQO2fG2RzuFHu+BHT5Tkq1dup1YWwW6w7/WbTTXr3KZQ5fc2wOJC0HSnpsbhrUIC//l1Oq2/65VOE4Q4HFjq/8J2XtizimS8k5FLruWrT4mLUafwS35TofwgQU2iU/LWk7qRZBRZR1IOX793UH3F96BkKXj9UkVaBFIOk8xQnM0sB3EtWMvm40iUmrdd9YxRJys1hiqyHUC15/26bWoDsvbc+FEHVh3ZpSa/lBQYXGwbk/38/xoAgigfRRRX1rDdwa4prntBb6bS3beVb8fuNjEtajidmxivzS3ZPdeJFe7Y7LYA11bNTlWEvt581qF9VAvoi9rUpuparnsZzIVN4hcLtxNoytwCf+A/Dvgfavp3IryKm4BwEA7CQTgIbw/h2eyJpnLebT6dGDG/18d4vnZZlS+aHZPpvLI3AjR/s8SNXflGc2M+n7W94lCiB62mUNAD9CA6S+9b+GLpQfiMLb1PKFZYeqAP9KeWpwHxIH7mxr6c9AB9oD9CJu9ryolUwff8yAzgB/wYd/ANvqfM2+tLwtACtGDyFAfwA/4pUxzwDb5nSHHyPXXqCyhbLn33l9h/E0cHdfED7d5orzLeq0XLBfJZMXsA7TnodN/JTnXbCwjj8zdo2hR2oKBn0/V7PW35QhvRxui1sZcUA0qIEqKEfVPP+spygjw0DfLZJ/msr4PH76GN+L3j/V6DqmNUC9VCtQ5XrZqqZlQL1SJl0nLKZF56R/SG5kUXvdWXxxK7oYt4wY694GxVEIeIEvYY5aFn6Bl6FhfxZNEAXUQXByWeM1RBHCJK2DvxRM/QM/RsAOL5c/n5GPLTH+4omSmdj+EP4PldDyPnjIwez8i4U9XK+4hwZ73Qg/9DB2Yzeefv/WDHU9k8+AnUh78zuaqTkf/0+KV1EdLlu3F6gXRsLmbkeMfJ9BpR5c77W8pt9dy4ZS5o0pt+NYW59N/Xa9jtrzTuQhfRRXRxT8J34bieHui4lPn/RWnfF3l4Y3p6BONjYHnnW4f2qYzC2bd+OuxsyULchSqiiqjifrFXcqDmjUyXHn966kMtecJVcqLq5uvmwQ7bDKfhOm7qz2O8dcdwqjahj+gj+rh3znHY6DFsqJujWp7JQBe6bIJaopbDM9Y5qyIeElWMKZGDLqKL6CJuEVVEFUnkoI9EjOhjzImctENEmVqiiWgiAWOHASPqh/qhfkPFiGgf2of2DRoWooKoICpIJEiOFE0kEkT9UD/Uj0gQ7UP7iARRQVSQSLD/SLDXve6kZ1BK/CLaiItEGyNP0aCJaCKaGEG2BkVEEVFECCraiDaSw3FK+aqiY+FanmSl13gwX7zysJxS/0IxPFd2mChtDKNpY6jTc1mN80U+VtN/PPwubJhv9UUR36V9YYbAd1St4ScDfnxRv8zwk8zRh4J3SelhkjK5cnLayQorFFQmwSMNvUQv0ctdSUy50x9yPYnM1vpPMUWpcVt6FJF3uQ0yKK8qduPO3X2mT45+op9R+E0HwLn6TRQShYzYYUJnobNoZ/1KoNrvdw4LdrmFO+4o5DOrL6ZvvZUfnxZOY3lVUSnagLyih+ghSw+9pGRRS9QStYwrmgw6WUNbUUVUkTiyrzgShUQhUcgofOOABTKoJ+qJv2ziL1FSVkXQzjjyrv5MehYmUUFUMIqUKxqJRqKRw0WUr+s3XVzaczxOcMtFVvVODM/yIGy66HHTRc5zuMm2126ur0/Cjj6HsEXGuej9dIeRitle2gv3K/nnUS6+zvmxIuSbFZIGVMzZK41dNXBPE8iooLFoLBobb5bldbOMJ9qJdqKdaCfaiXaSjClPxmxpqirMmbbzRC/RS/QynigU7UQ70c6di4qRZHnRVrQVbR2a47588dPL4oJj0gcrPNUOtZT/03BYnvBURSk3vgj1CV82X2wMJlWb0wsDQAajZ/bi1wSjck/3XAlo5WHcnfNtEuVuyyaL9DatNviHzXc/ETJ8VZU/3MXO031mVUXza5PdaRhj9lGTt9IHE7k5dnPv9P7Gm1CXN8hc16C7CmjVx9QufMFQC1bWMh1PiZn2eM3Wg9jsBvPn37i15psC9wSzeWNcJvRkE4E+6/etqbgUrVhkOn8WBOwexin3vT3+EWIWLmgm49fAJS9FUN8ChL/o9BXKjdUjrVrCQvUdK6VaUJD8b3wtdP7dOBDwL3/5t7/87U//8Zc/N9d634HZpuEp9GC+8A/y5PvB+ofz8HCOJ/yi8PRajnRRKdiW1TwO0bqb6VL+eTqtBbuwt73ZT8eqmt2vN5+tvZqJaxm6i567/tt3m28lo1uaWK7UB2xuARgACwBLe7gnNizQLQtAPhpDkof7nFJ/lWd4wrvgA5J8wL0xnBUgA2QJyLIE2cWfCau2OMFIvV4hHZt7JOH4p7l8UyNYlbMjYIVzbMk5ArBZOcdHGdS7zaeTkMQIuZPE520tJGdSDC4tAqyAVf/u0AttN8vKZIicyczKthJMgRHapD0a7l22T2/gSqLT4otADIHZ5KyXb5C423oBM6zZodZsKT96o4IqtWZOhumqQHkOdBtbizSlepocJOjW1dxVk+nSWQJSk7JcQAor1ZGVqlig6R1SE1x0maeNigVQ2KiJ5eLDIY57Z+J1Kr/Kz5slHs6sfsKlKeRpCzg1PQBmwAyYwbj2Y1y+E8r+qVOAxbJPs2UfIAa5b4vclx5lGlEZBAHjmM0W6MJiYbHAVOwMvvS84IiqH8DU1Lwg6CK11V5qC4ThE7v1ifGXboGxaWCMui0ixu4ixthqbLBa4Il6CNj8LnxRb4PFatdiURIIb2+Dt8dZSQOqppIxBV94wfa9IDU0sPfu2XucKMN2jYxx/VzdbE+m6zxMYmzN9s7kigvt0znhdntlhy36c7eqDlu0npIPduMk5Zzvy+jYkd5lXY+DZEpKcRB3/739zvkeWQ++vmFR1r8jdDf12MgvggzfzqNd64Ab2hGi5Ro4y9C0g2yQ+lJIs7689HKXR1ppzLXSBsHZZbUP4A7cNaDYZ/Klr0X7lXPgcvPfsw2MP8mn525NFtSBukNJd2h37SdBb66TID+SaMr1Dj/VNu9q3RwKQwfsIoHRqX6YAPCmyLHmbe5MhAegbsiqGczf9MgeOASHWENQCBlMqyqaAfHoIgudnP0Ld4DdtIwfmMPUYerKaxSJeicWb4A6HGzfDjacNnlsfq/zmiFwNzFrNxbkQe+weOCOsKKFsAJni8nD5IG7aZu88u5ldVW8lKpg4PY1cCNAGeZsAjErOMOaYc1A2STJWWh5thNog7ajAnhTc6PgDrfav1sdBeoITafmZtP+aaU7WIfobwXIJuZSwRjus1v3GSHCIGggDBsGGduHjIVWa3un1ij3wJjtYczAGSZt7iYNfjaxKBOk4Txn7TzB2eid56uqRpMCh3N5oPOaosiBu01qTz15sZpdt0l56rRf7XZbwUXe9a38fa9d49F7K224rgdBMhWiB3KHdK7Ldt5F3XPSG4HZtZ7sAiNlvbAaQaS+SCf8sPUjCBPRX9rT3uGn+mHeN+KX1moHlmkr/5xtCA21U2Gv1H8V+reDOBDXkBl5a2YXlaHeG5Nd6ihPlTApkzF2Lozd5c0zo8+TcZmORiBsQI/AHthrGXtelvsawAELeFom6aBxOxehM/wuiMuW8xR4q3DkgL2fOeKicJyKXv6hEeyamrzhzgPGBAI6TBwOty2Hm5RgNEmD9H+MIuZuMuYOpIE0v7KUycvl52C5+SQPfuXPVsym1lXM9yfJXC63DlisgluNdwVl5OuOy9cBMkxZ96bMI7bvnPDei+VECeANvBGVHh+V+iNme1qA2PekWfzrpEgcYMO5dpUBKe3yMoLFfcoep+NZyzAY8do+0BupUwVn4CwKEze2EhIwOSGOB/gAX5wGcUTFTUBx5HZwLIv9AG0CwQZgw6p1uzxWhrZI1/wB2URcJ/jCiHVmxMaxxA/qJsXTAB2g69WVRr2yT/3SpHxp9PUjWLOJpHdfV/Qz0sGfaZ/HMfQzOtEUsI5mwo2Ncv1n3KPZa/dk1yfy8aOLvlQoi0yLGsWH3l1BYy/thfuV/KPp9XWuG049QKp7HQUpjK7pUXdYiqnt0YAIatiWoQZA8W1eniJQpk3oASJAjIf4v264UaYpFgeMOEHgGBNq9QC8NFP7COqwe9g9EDj5LEhJkZte+8al4mrzIFBBYpIjYpKt9O9euMP8Qfv2pX0gDsT1TPnKILdzgQG4we+O53c/v/jpZdWpHSKRN5uPYRYzJXF6A3nehWW637rDAdb28ne1vHe2e96LRGW+tMHeJ+sVoiy3ek6NnTvi3nlvqfWz7Hvy7o/cd77YTe7Sy+g1lzpN8sFV5sScdO1tSxzeebxR8Vv53VU4uk2FeunY440Tly656Ozlj6mR+V42WdpVR+TWqWU6bEFA0fB285v9+WthUmUODRC/q7G41eN97EGduD17qhljArz6xbv86tpulfFrI3LPtUzZU7Iysna0O3tIhBk7MTP6xMmQ5K0nXf14b5Lxg60HX1I3qYr2fWuhsRx8OWS0AL8Uehcn2WmRMEQXapOf5hFZQKMDYG6OesNZ3jT+Xc8nO9nWn4QTZdCXN3dFKHYAw14wVn72Q6l9azBbu5Hlv5PCys6F3IEp/6PGZs67fO/PnvIuf7fV85J5Mk6ycuF1z6ZuCLCVhQ/G7t95hiRPfS/X1jvaqX7+XvbiJD8GYAbMWrZpQApIVUHKh6HrzWfFgBLd4jgeTKzJ5SyACwU9H1WcjeBVzr2AFxbrYIsFpLBYWCzg1S68sokyxc27zaew8nTmnkimZ1kYmhf+Dlz5SZoG0bIZkYjHvdQp8T0uTXFO9LvZVNOiOPI0XZSkTogU24wUQdvs0dYR/QJZIKt7Fub7Xk2DhYGyuMhY0nVopEYsU/GUawqSt+ry3tlJOZQym0zvXY0bvm+37wM2GJ3jjc5YfRpGZ1CjA2zg0wfzaUCE5zrccyX1zxOI+DW2+ipPZC+22yRkAYXlacHygB0MzoEGZxrJH0DT2xJI6YldFDZVr+MSh9XGYeAJPHVFksAW2GqdRJUe40Yh0+xA1TfJAmOQrDZJFniCZLVPsihcalpSAtfal2tRrjRzbPVHuYAalXGdcC+ANXf/2DEFo34O03SIaQI3WB4sDwgaJLajdA6ndYzTAjeYnD1NDjVzJImOShJRPwdPPognAxyqdXd6q5+r2/uK/M5Do1Ta+/ov3hnGZ9Xg9077gBd0bC3jWIXm4atwM3kclZHLysoHKqLkGA5/hsOd9elW8m2r6VebdT0ekzMz98HjFDv+Nj82eBo9f/uGXVnnsMRmOOxVHfFALUuP9jEWrl887yFFmdoCpWcnJt5v8hTB3MqUPdpBRB9AH+jDGE67q+KRHjv2uFUloweKaF71+Y2M/koGYkfFvJdY7VZH5eb0PExngXTuAF1ykNwEQdd1qQyOuCVHDAiPqNfCAGIAMYCT4oJ+JXQqqGx3QR2v24rXBWMzxFg/ThVo1dUDTZWvDewzk3OCp8fjDl6XxVW24iqBFh6yXQ8JomaEKBxjfAVLkLC2sFbelqmsjIRFK5zngc4TkLEy2h/5B22gLRqPGnrwTAJ+LIaOw+YBOlZB+2JzYA0DN7SbTbsdjBOFrH4CMtZBZ0jVwBS1kC0xsdBDYQo8jEWouFwf2MLjteTxgBKODkcHgiJxdK+qWntYlyKdtO0yi3n391AByIsV/T1WTu5VoFzknKj94+WiS3j3ZvWu68GY9PVYy89XmckvQ2VZ4GX/jKLvR1MA+jvQ7KM7DJbta28EwfGl+/2ztHxeTQJRv3gwj5DhRpjMWllLoUmbQU1EqR9VddgCdaCueXSRj00fbb4tNq0KSEMfW33xUadZgaUu8Vxl0AiJNXwQAGL22jV7gA2w5dpXLm1Yd3pxvfCFRkhG5lyY+0mk4uSaj3qTeoZCRuVVeRuFObjbtg/Gwegdb/QA36EFRb0kY4bkevp879yTyJW+qKTclLgknwdnkjB1V35QINl1t/qGAz4sX+TxBoAEkPFQwumGIsAvViYI5sDcACYvKcachOtt8zgrYNYBzEZt5UBX7IGEL5OafhjR/IgszFiLZsyfnDVZqgas+iP+YGl2vrCDxG5p3w8KSPZfUp3VTocj7RigA3RDcrIy/FE+Auz6snVgDaz1ld8obTzDOunBiwbYvkNtH9ijYmlInsc6KSZvEJMH5IBc35k8kIePHT7QAH9Yvv6pHjVJO6tGyKq0Z+yoTZodyvqzZVQkDdRNZ4oBKWCaEZh6CjUpQ8LtteD2Xlf0lFOZ3Th0lR7fR185Z7xO5OaKz+s5NZjL9elyz2qv3aNe6/M9avdCJ4FFppWXqrDh5cq/dFTfffFcfnWq3REzml4P1uqec0Es820+1yZKR9d+bkCENuwNVgNQalEGMbOTiDwAIACMIVp53bhVxHRx2OFaGXBsF44qppXfzAIGZ47BbsPtRhtfp2sUD0oRQv8OpH/ga9b46tiUlZSe6JOc6aFWuFJcaZd0rhx7tTlr8If968z+maedOALxrR1ztzJATdWdAqbuDdXP//CPL356WVg1MwE9bp7MicgUXhRglYWQQ7b5kisdT6jUW2UEl3lu+cbD5qMdgRYeW6+zsFsu9Uvv9TduFhbOXlYt6+sKTKPqkPx8BzAWZjw75/l1Tv/7hZ5tl07jQmnJewPw7dYCYklmuWzC/FKUAGX9/EbmOyxErR3pya9A2tR+UbymznwpQ1lnhpHlQeWi1Zl6p7qkme6PQXMzi/YNhu2x/17GrQbjcyaXXhS0HVV3Kfe8cuD84tNo+WvnDwOUKVnuL9YdarQN4YxI8xN4EpHwynOSx8uuXhU/5OVWd3LjYcKKTAd9ELLefDYw27XP3MiNVPsSAL3pbxaahDfliqIBz29L13uRYZ8yzPhHUaULMXJy3Y/qQfwj+2BoGc7g9HHlG9PD1Cgoi9F1vkZSLHeQSPFQKZZRZnnWq+d3yiZUC8+z9PVCqIZPDjwYf0Vq09c95btL52qPsaF+S4UWerltIsH1X54056DoXRO9Q2LT0bmjbCcSLGGdvmDwPuQvkrAqn2bInyxvvid7tjxim16wkORhjjOb9UkZHfzC0xSfjLNPLPvmtltmhHhqqbtz/N24xIbJbGgyd6Q+UblR2U2EOGbWafPUZaZa14zCZIh4/MrUKjPsENRf4AT3dYIIbzLmNFZREsofbFRbSIGil0MZ1fiER3zRNL5A/cZtS0s7J7OWG7cNjVloEyljGkLvYlnHnYgIu40oEOCkdDCmNd1p6V+75BOZTcRmxrSWOw3hdUozEdeY3RtLuOO3mMhwUpoYzVouzm+X80NmI40QYl3pQ+V2qhySQ/EQXwR8hSXasRvR6GRHrmzPyA8dHLE9/bmqG4U86w/X9iLCbhT7nS4ReUcKkV+xA77OkU6jWVL/h9z3m05XaDclH2iDlw+ha1e++4iGbIvNkzZVr5d32qKiTN4xtKg4kxlaHFIsM1CTir7lWbbrOumw7YRafWpI/0UzB4szfmpUOG/P4d/aKzk/nDZmynvjD+40BD0CQchH9qA9ZDwz4zwyQU/FC2f7fd1Yo6/PQcA5OZrgVEffZhp8hSNs0gm7tYk8c6zGPaV3dCh2dPJO+rsFG3znTbaT+I01u0uvmGbCM9esFWuyOt2qYFvbJz4NFR7QH8ct3ymq7HAmGl2eAe9CyFPzwSGt1a5A261WITA+0hEj5LlYaCQ9M96FwCfql23xsIOER+triXjnY73zaETtT3XBRx/no1HtWXpqxD4xf12+n//oagGWoBAjyxDH8StkOlEihWCnzZiqGgUcIWHWC2NSWoQ6epIUmQghSEcSJOQ5WR+6Y9fCMOsBE0kjDqawUQqVkKYFdoRksccIeAQcONkp39XesCP2dkKHj/Ou8YqW9dc2fCzynYWnxUKP2t++qtx/v5Y7rPS2D3bRVcn6eSS78QV6V9ZfeuLRUUYTyiz3Iue37R8d+PWJjfPe9Om6XvhhM746dcHNeUc1E0fuyA+IHPWO/C6EWXr+eRNFHqAJe6KzU05T3Zjo1Uulnsuh540VJT3mrHfGlSHZ+FoZ6SS/cwMv63hj97+VIZ37AaXX+2T3uU/GjHQjp1e5oDexuB+019HlgdFvlZjbcrUtlVYc7ltnb46R5JTMb1TSxOq2ZHUza/Dtudd2jm1AxG2L+HgVRrLDW+S9MlJDdJtHvK2ItwVtRarRmeOwPtB2MNv2agFxz75xzzgkix63qscdLwwg5EFcMLKdpgKX7uKKPK085bqq1vwwgp2waR6PcCeUZB7WKEeabMYWH2iLkef0TDAynaABHsN6EFp7gNZGvAqExh6hseNZDULMbYg51lUhjPL+Rpm1IIQbTTYZ83yMeR7HigH5i/3yF4h1iqr7uvkWPxHXKuwyuoz05N3UOyfDHf1uv9xeL/cA9tqN//pEPlbprp1sFpntYHpJ3e2rx53bS3vhfiX/6IHL6+qTtF833ntSg4xh1x0mAoIObTxCngkh3yXoS7+zFumO3Z83rI8+Xp/bbYGEQh+l0JUhdlt2u7tECl56Ty+NrGdkzkuWmzUsOjN7gbceoSoj0bkobHre0I3Lm8V30hCSPkTSL1/89LKQOdPxyC9VCjrTMn8XhWdQ+Tm2J3c5LXmI5AqeXMtXP2tmJxxX5fp3PYbE2UPmpUzkUidHL/X/bJZ+PZEfh3xosd5AU0J9LWHJzRSL60NFXyZ4N00+PyZ/rMUGPyXZMY/5rHVTuyd3/KKp6yT5KG896ezmmjfVC/kPHYp1aZc7fgz+ISdi+ehSvvfNzXP66GqBQ4+rC/nCUi9kGCyINsyNDvnOvMy5n2S5/hv7WqGZndqYHhpeFR9nYa0E70z13oYugYc2xcqAvxe5lmdDysXaeORJ48RqzU1l6llGIlPNcn9KxKSTLV9fu5u2Ie8Y7HRByj5Eftw8Pb/bfFIOlDQkzJq0pOfk0+Y3PSokM7pUkRBwtAKWVxfP7/Syj3KzB3ffU3Wtz2eJXcxdMuRE1CKttDspChylfLNky/o/n+S/LrzXdPiyZOY+WVtauU0jyVaQKiTbjWRLQ2C/YngfAgY3CGHQIUmZEAREOmNj3IAk7xMHlbJjiX7OXDFAsvBQFOUHdHN/3YxSdqc28HM8ZiOPGUTYUhoCEQ4WtUQpSTzi3h4xc+TQkeGJzlwm9efy/Va88esBeUC08gCtTLefHEtfWxYmceUeXjI5m6SVfEHVqkx5+juf/IWh7sVQQx16O7FjK4LDih5gReMTI/Zzh/0sbT4Tf8K119XOMZlV5Dnh+KO0TQkJ18k405HKF+WdsPJOSLidE6gYE+2TU87uTS9inIKNJdE+2sAlRtHhBxv7wViXRhDh/iJkQWT0fCa+ZRE4KTKckzGNbl2E9HkZC/25evuXPN8P23UW6/av3ttkdb0FTDfmXhW2s67lw5X79oP/Q271TXfC2iV1Xh9sA5PuVPKtGOQSckOj87ZTdiGmWiRQL/k0BVAp9/73hJ3JpCwOWZOOfFdY36IuK1wPI/XyPmxbb+/LKgcjYiSGPNcnLezcvcttyk87yW3HGZVmHgREzKVvNS2z+VrUaJmexeajJgfP5YZPwcS+0XGu5esLhDw2sn1j5PlzMPM5a56dU53PszDuMLU10wcSxoaE0qYOotTySBJXLx2Tug1M6kYV3hHiQsZ2upIfdRNcXD0IiMsLBGvSDAlDLRbC71tQekQ9JSKPNLHVUYp81MdVD03NxyFiOPhs3DFke3YGfKoi78OAh3qh1iPr1suHJuSmB7Ph45E2UVWjqAqBztEvI3Vcc0xSnhIBw1jDqI9T2+ScgQ5WqlrqrcHyRAtcegRynlJqs0vDjMrOiz8jb1zw0O2tWJKYhQtmPeI4u13eF6t0cwcln5PQcCSOro9N8njzuek6Oc/K0BqhYsCR/LTD7fK2a63staeUNx6fjGgnb6cRMQaZOk0MMnsouo+GUEzcKSIemTvNdEU9MpKdW3nltlyzl7Cw3o3hNxuBfCnTZvrK29+r9uwvkuxXkhlFlVuXq+rSKevEFTVy83uQeMs4sAwhcOCrrjgwYsYez323WRv2uHdujOJO2/2GVtetrPc0Lb9KGnT/YeeRrLMSGWlZ9Li88WikPgOK3b9JH430YeBz1HkI+X6EHMFizJH+ROn6q5pjMtYCmZVe9sFAtGqjv093h2YIQK/sFNYZnJ2xcgKqOlBhkV92XvnBXztJ3Rt4ruthkJzad6bnG+lhFuWyrzs4I6e9tcdnNDszI+AwCHa5+UOFlyLpPJXAiE/L6EK4ZY2Tmyl4XDWZh0BgfGT9q4zr9KTydKoT3dAWhpCcZzVNkadWvZCgGbnkE8JeHpn5Y3OM2N3IV27tlDlvodbpg5dHZkh/nLxO/vgkf17Jf9euVsXz+CxRrqHuVXKvc+KIe4JmHoHHYt0fckbWmJvQvls7ytBHbdXBU8qZa6XelKsfVmNWJcoPuOmW3TRyHLnDTRez2yVaLZ+cjtE93uimZ6q34mqRcERa7FPeXQRLnSXAoc7HUWeEPltL7g90bzFkQuAR0+wxyXtyCe/uPHhpm4nx5jtnVJrUii+fhPi31X1axUldufMy4Y8lBTpRmfet6+PLeE+6DLEjHofk503sko30XZSmHZwqR5OP02SkOiktHdsqCII+VtBxr4FM2zx3H1KNPDWOdz7KOyP9mRr3US6LkDY9OJUy7nURvPpOr/56n61eIrdV2FUS756vLA6SIU9i11duj497CHvtnuH6RD5WX792MlpktgGpIHTPknzqXtoL9yv551Euvs7tOCqCpHbrwKWB8HFMWfUCMCiIKfcGrxtvGqmzDYBgEo4CJBAJAgQqa4oQqMnttgOBtru44QEO9AAlS626i//M5mm8Wk5GYAcHLJe7ft9cB7Kfp+IDgLkwPgz/HEles/X7kXE8DH69wf/5xU8vi0nhbyKKd4qeC5HY9yC+Gimrjtryi7cwam5udfYfUnX9Q1sNujZQ4SllLA9hpWGReaBLa1t4b9ZAnmQh37jYsgb5xm963HuTdYCE5S/ti1dhmmrPHDn08R70ewEoJpWQLM6ZslN5EpuBT3bf++e3mv19NCv4i+q7S7ZnVdcniGWm1jIfT0l62Bv9bC8pM6kPcguZ5vCGXuFJrW+uc1UtKGy63lkbQLnjxzAZ+4MimZ1HEeG3IHhDpTkpeeP95ovrRBrcw4MK3Q09M+VPZgqSl7pCdLfdEjCLjPKAr6YTWLbLV4KYqi5fB8Ako617AaQX+ZfnfdoS/27dL522xnqfEI2OtFyn9ZuFU2d6qTbU3kl1l+KXR34iwCvvGD1sb+2SGTeV8QriIuXrK6ctH2WAHxD+KISfMgHl8Wcnzhp5vdYHsKU9uelKKXsuEri1xr93No414h6HuHNkPzX3XqT3nvKK/T4zyho6VGrrTZve+/BWI4EfS/gQ+IiNO8KPyLhvPm8+V5hxi/RvN38/celb/6Tyy5VVTj3tEPetdoV3bPE48+4/M1lcyBeS7reXB/N7INCTwU9BcKTWA4Lx2wEgME+enzl37ThHsBbLswo3vrcTRz7Yu0GuT5qnSdnKqYnsIVv12yCXc2prFecQwo4JIbCAJ2x1ODzSRQCFSVqIccACEtkVicQ+QCUBApyhrItqC2sHNpJVceU/WxXgJtDeUA+muNPc48L2Ltq2szdudyjC78Md+O2jLSSSuxE9TADRY/JbMfmlzTbjWS+2va87OuYSDB4aDCL8WRn60paL8awWo+t963rEpQKz1PZW43q0fcZUbiTVIXj47jw8EJi92R9JbQiuoENXMK4yAGKAnmKAkVWHEB10xxSAAowBZwFvqIDCKEoB4A198wZgMXsLEXmFCJmF7ihj7MVB8yWJPWp+tFUiaH6Lmv9zVVshmcsfrmdV9G2Fmh8lManGQncyPVf5NjJZ3vXg/5CffrMB3JlKi37p/Oow3htkNItsBG3t2JdOzZOCrBYnmU5Dx+Gk505DZzJti7SudGK9hvqGRFmLgvD0HhfNO1H2UoZQkP+sdx/l+1J+lV9cFXrT7bBw3qW4PoEqh++qloBk5PxCrqtwsMe8tOTjevtcoIyFzcx+8NhgYAoBhjWk/hx8R85FZFM4Nz5lLVdYWovPXwI3LQs2QMNY0ZDpYhuaGF+7ZJ8jDdvPGfh7DYkbPzZq4w8sxcwsBWgYxFIkxVAto6PzvjkEJMMGJACHIAVcQEf2pyMgBIoyC4oCpcWigJD4LEqo1mobLX1V+hL6DBr6AB8CoOmi49Kyd3eQlo5JC1YE6nIAdbEawy4y+V1VnEJWhiUrAAZ6Ah4gJLsJCciAgkySgsw0y9ahRylvkdhSQXsXhWdz3erUleMAAPiHUcGh4APmvhe+p0gUXEAPEDv0AABAD0oacB4FiL7LvbAR3dkIQIHdmIzdINQYOtQAK4QfQAG6ASigG4fRjUzL1+MAMlDZHqSjb9IxOsRAPbqlHpgQCAi2AhpyFA0JHWWPT533VISFG2nbjcQPAbjn0NwzfozANmdvJiARvfFLwACjDNB4VdmpfC0/XulIFF4L+/PwAu7e+paH0dK3XOZJZiKIrKxJ9cJNsrGRX07sH+3Pfe3YyL05nutatCT9yuXmXnpttAzspWl5ESkzaFreBR7Kekm2bDzaPEH7h11/vjvZk9MuqsKQyifLiuGTzMZVRkVLKejowLHLe8xu05gzB45TXtkBMfZsgYw86Z/6jY/pQybP3AgK7boNzENHKYsSXxJ+rxO8CMdlPsgtvucmX2++dX7mq6oGXe2aBj+vS50L5/xbOHYbgAAQABInwQAmMI7d2GiDcwCJLi3HQ9DX0rP4yjlc7lDeOiSkq+ut2oh+juaFffTPPgAMbqapm0lP+m7DyQCRKULEr761ngQ7ai0OQAzsZGJHxXxzoz3RUswCiY16bLSWLAcS46EOpb0yxrOANvtqz/ZpQxki4l1Ho7KzH38xBlTM2Tz07StGuRaCsWg/yCgHRfyLIPRJ6ZNIgAwoBfiAY+zDMaaxMAZaekbLGJfGICM9khGQgjnZbU7Gs14CJHqFRMTLJLiRPt0IcJh3ugsAkMkQULxuvsNdYRU2vI5pq3sy8Jntec9tV3aPa6/d016fyMdKKNZOpovMjmZ9CJ1tHaC9tBfuV5qKkouvc46pCKnana1aDrHylRGRrbvVQoWavqP4x+vGG55bMTQgZASUBEzAUhqylIabTtrASV+tQfE7A/gdsINHau6RKhOprfmjLrYgAImWIdGsznhEHIVsGqgAFb2R1xKk6IVvXPbVd4IGGzOjpeWoUEyACKzFriqySUQrWJUurQrogcXuw2IDXlrxQqBjauiYQi4EUBwFilcvfnpZrBjwOxMu5M7fw6J8thN4cG5hJ0Puua9k+BcuBFqktQfBINzKSK9Sl1je8duhTmZ483t4tEw5yb17hN1r/+6eOuwHPTTGT4Idw3C7+cPh6txAk+t5/kXHltisjLCvUsuWNEJ/b8C93dKSSzW3hcnyx1rUIcWv84udXYuuPCWr/F6yOVKxsKMwvmgwEN64tUrCdWZY+bX8MmEnIrqRO34MWpCquxr+cN+FlSqUwj0j9nNDYF5ptiXqRPHgw+XCeRjqOg5qVK+jUNkGtcncK9O9PtXfAO8gpL2V+cIU8MnhJVXo214kmW/5aBzymzLIKmE6VJaYwF0QzUg3TJC1wficBKJqrfTcX715tSznvQ623nzWs27eb57cIUdpcCA3WGlh3Ek6jch7jMdaXeq0hZLvtV195cTsdgBaSXj6hNlx2RFHZg0R+ygL/tUNfArj0+88GrHRDJFl7DQ1IO/+qs5LhKZjbSzpcjKGpHtXcJ2khwJnUGt96X59JTN4pRGPRiinNgbHQfRnihckjkl/WVUkV27OXYz3IcMd/Yw0oq6p3GXwd1almyXIJ+kYkXo/xA1xz8ysI/A5W/UKR47Up6rmCHzigZk+U4sJUzsDWTPuW1lyuU/VoZgZGevGMN3fhVJ3oNTIei76XGG2kfF0Qq/kKPgybd7PCx+9yjV3q905AQ/9EHYvYyPsMbvomORMVD0jpSa2aoeL5RqvRri6ma84mmG9WevmG4nP0pBXiT3Wpc7Z72U4OvhC4qh6lIKfrYXvlL1FuNCJK++SvCHwmWl2RGubcxV0H1wNcc/UkEdcuwA374Cbx7W8jUnvzqTHtciNNe/SmiPryTPymEoZcNRdanNEksZqd03IUOuZGO4YKhhQ5/bV+efyZioyoT/8aWAxNVPZPpRnkg1VSnqyZZtZPfg/ZNDf7OfGktcn8sGthFcfwp0MEtr1au2eRnXjSeO0egSkHVbKMDBMh5Uz+eoiLUgcc4+VvoVbtWM7GAkv5aousIOscdfp+NwqyjMdP802P1+rAt446DoDtjJwPwWT7LTqQ0GjJoCLghWYXbnqmfV8vcrrvmNxhcn3tyjYIyAwraNaq9clbDqXStgLk6ytula4CHCwEweZNvENMDDQits8zcGQTAFYzJ0ojAIB+Af8A5Ek/gFY9O4fbDW/ofz771YAZ+zfJoAIzAHCny1TjB0BkEQcAojAIZA66MchuJKiZgjovYaM6KBnZwAaZuoIohb8pa2D3uEE2nQC1X10SivNIqgvmG0R8QxFX+B9s9/O15XzBwpz9PxIHduf68BSKvY46kUw/T2YfpAwQ8sfp9Bhfqg/xA/1h/d1xvtC456WthS2vuyPze/B5gOCeZl75I2lj249H0s/R0tfWM/D0k/c0sPpO7f0Se+nna1ieun9hJXv28oDgPlYeGQ9eev+qqIVmPYZW+ktHmRoC/uztjxriMZggsory/jNtj+YiCbcpKyF1MIvuqtL+OXE/tFHunbTbe2pnq/r4RDEpiO3RoKt1Gsfbw0CLqfaHKwLyVZ1fGmk7QMcf5So90zrMoOLz9I69fUX2hQyazL9SJaZSV7K3b5p9083VM/6GiOiTt0BAkAACBETwWUujyI2XeZC5dA44ntV3t6hmZ8Y5NydmQOjIh3giUVu2i+F9T7KCC0zcGejWLkXa7UlYWzFgzqqIFFnH4ZZ2S8yQ2xDp7bBJ4GbWIb+D/XALPRsFkADNBIs4C3qMdFuMgkojMtJhFWFfVPM3R81AhJAAkjIUYWHRBrvLZq7ldH5s2fO1Ma6kMs7kWC0LwtnhSF2GGI1DmrYQN9rzHPNHSB3ckbdRgGVO8EjX3qkwKg7mwAmsBf72otI1yMxE/2YiRGtRGIl+rUSsa5Igoh+EkslO1MiX3oAD/3iIaplh6YlrMh/mvLHDPTNHQEBbLG4sym6JYg5u4V+7cEIVqEwCkMYhWjWJQBC70wRCMygFgF5z5kFvK7f8ayVHytfBBLZfucsNzzZ3Ot0i4Gb7o7n3BZX92j22j3Z9Yl8LAZfgaMbXxeZXbB6K/n5vV7eXtoL9yv551Euvs5tuC0ipFEhcxBBdPmkWnBQvngwVwAYMAhQAK+o4hXAglRDVarhdcMa6Bp4DJeJxG+07zdAAD7jdbOyhbG4DJJSh5sGcAB7qGUPWwDRC9+4zGU052gDiX7SEIABAlEDBQUCMJi7mxh1hAGXbIVLggH8RAUo6vwEEBi1GXj94qeXxWVut5r6ScZwoVTxTdogPiv07Ql8lJsWNseJ6B42H/UZ31uj8du0qXzwWfZgj5uvmR7MYTn7xl5eui7MT5vf9HCmsnbvitDa8ofMqvaHQLsvxaN+Cy+TJezzqk7QxSdcyFTrwvOvHrPpIy/lk0sb6sKtK2//dns21rbUbNe9NFef9HyWCZARvdGDGPzKdrIlKe0CbQ/+II9x5WfP+j4vZdLWmSX3fHxQInpTlnfK0XRE30M367yuN3g8h/snLUwJtkaGID+7CiUECS5y5qPhxDTFho1v1aDXe0nVQ3L8hR9jBjBu/hP5fyiYlr2AkOiafHRxcuDE9QKUksa/u0xEMvZkUtV4X8mXP7iQIGNA0lnZ/D/bUvshJ9qMC8v0Ps+YAZXFOj27bTvtPHIZt6IclUkHjdM2vwffcRHijnSm1psv4Rf+2cDHJPGRkov15vPmc9gJ64nZOq3ISqq03K2ebJDnyajsuYTfNIZJrcsBJrHBJJ+n8HVy956Z+2Nl7nNHZvghXLknqsVFehB0qelYyiV0vjQBmkQkDfjo9gTqOL8EOp8rXiw2hbhKk1xV1BOw7LQperTJJ3f/7RE6jU37aPiLuPElw20EnApjAnAgK4AG13SEa7pVwLnw6qDUiJ+NqxRXhuMkr5aZjByPcit9dmjfClhEDItqHgss5hsPAw+oa60FSU5QHTDfThQccbIEgEA6yrsjH+RRQMSE+QbIgGqMBB0Q0WipBuZj1lRju7F2ROu5+dKOXUU/4KIHXESxgAsuBiei4APC0YBwlDbrH9V6P+gZ2LqMAzaYnCioyjhX+YHLQAmTHIuJbM0fixIXyQUeWJCmFiSO9X8gEgMniWlJF0TE5FNABu5kHOggYIkypQZEoBsVmIhy3R9MxGQ2gMiszcbP9R1BNj+sJ1XEHUHONnduMXCiPUF8i8DcGqcE+hrj+9XTcI1vdktrICaAeNDL2ykcThEu7IaaHbARqIV4UjNTi4akSUg1EsbUJGT7BJ2pNwrpGz1VW/7DBHoYVfSj7LsDwJb1oOJsr0RIvi/Zyg7euQu9So2qVBr+yuQIIJo+udV2pJuv+hzv7aJ2WpSGr3e6aOuOndIWaZ9zbOJh82XzBazMkuVqu9nPQTo515Rt+3djA14HCK1cw6tKfuoaKG5WYGqWmMo03E3JzY48bnXadoS4qeXC4Aby0wRElzbIO0AE+cHgTI38+ELKhniKp64SRhS7ZwNZuLuj3B0AwgfiAwHauLICYwUTzD2WKC9UlzeP8XpuNofdiT6rFD2GMDeYG8zNRBfUgBTM+YD1NJwWxAfiA4ai8mbJoZktwKn9mnocWeQWCfgQhe2OwkAJLmsuLotyovhir7gRA2WO3/5U9xeu2VY2XAU1208j4crgBpJcQ5KBB95pBt6pwHCAEd4J3OCdgAfeCRiRtCmHStowvxQm0dYpg5/hvNRoMIPNiZ8RAyYMEAYIzMTCnSFEEOpjCHX26I9D2mJ2X6gMUmJMDAIbnNfxiZ/4UAQFwvgAm1EvSoAOXBOuCRT1E0El59QMeKgALHjEpiYyAGFloifAIAbuCzDwRfgiANQL431Vd5yWntAmeDyPYduUlYQtmp/1Oolzs1b6teqTjwJQlZKI/Vj5J7o+MXugTkZe1Io7PS9LglK5QzrP1f23ozg9KzkA+IceKcdBWZ3Bpapl+z6IOaC4s7aIMxU6u2+Pime+yl1OfU2APfMqWDlzGxdWFrAKP8oe4Wmc5Y289aijKHMrAGda57s+BEHtPuI1zXM2BsUOqgEW4iWidoDH/dZo7DkL9MtPWi0qkrKnBmbCHyRsJHK4EiiQFJNVAT9zwk8mI6uZlVtnitLk7FU6D43W9W7smZ52EpqAshq/BbhwczXkJ12FbsiHd2HXEkJfLA8iD3jISjRYGZ8hSnF0RLYO+AAf4IOnKoNIWDhqwUu1vCgAYCKKu+KFyfbaEfiIwKDEvLgIQOJZR6hsJxLDMgJlDMPbliqA9L+ksH+VArYkClsCVGbFW0t32Y9wuQDvE5f3GeGiABCKyQgBHLK8LWV5K3Y8RrjWBJJAEkiaZDQe4+ISIBmNuRnTmgI4ijXTE916A7YoqugLfEBoqgjN6+b75Tb3NhHXI9k4l/VgydjnsXUutwvOPaW9dg95fSIfK6tZO2kuMhvl9Co6yTpGe2kv3K9swKebdS7lXwTTHpuiduOpyzWJWkiwID4YtXndeLdDDX7iyCUCt2FZ0OvaAq5LD9CoQi1gMgqrVBm37/BpoGqeFLt5iVdUpIhwLCoLVIEiFcKNC+4rDwAHN+DmX6dLpwFcb4y6BEy7DBDwAT4l8Bk3iQYzsfo4hys1EmdBKKAIFIEiYvp2Yvr/9OKnl8WuojcyipURHBnk9wC4DFTe6mEKVldiCytW5COO9NFPt86DTd29fpRlOI86qOe34Y3cldz3HuzPJ79IU9CAzKxlV2BVdqsGrSQ9yJVg3dnD2B0rWovKXGcewSnlorZlqUBEb5X2Ll3oQvVCwKNKde/ka2zCP6S76Hl27vyal1x0Ldr9lKx4eWKSDV9NVx7kRldev1zbYetErN2s9TndcRe10rahPOqttO31x2BrcoYhFa0Ptx9DbZdi+rtTjbsASz/yjzYAQ3gGGosq+JSKVudbDVftmnqpWPOSKmhB8nBNRJaFiLNjoYfzV9cuvFqavpfvDtj3IvPydahykaeSK0r/TszYmRdYhjDXqKmfyVRIj8HBtCHlAZW3cMOC3M3uaOv48+Az9raGuXjloy5y66r1j/RxrkLb8Qsb/aN4sxSeTgJ5XgASJoCE9eaztqQvmIFib/nE228XboKC8aIgz//Ea28+bclkbTP/QQ+3WOTY+4NLmTf2DhX0DzREgobymDKlEZ4/3Pswy6LF29wzK7ewevBHQIGj2MNRgAIcxQs/mM+WrirFw52/R8jZFALJ7I1VIk8pRF1KpB5RCQo0zbPecdYe4UMX4cMf7ocV8vflODbuVdDeSon6iuoLy67dZZbB/Hd+D4tg7lsrQ/UHzAFAAAhRsIN+M4luTDKdSD62YCEKIEAKBvIFSB8HgOTnGRImCKhcOgYBM7D8SH+ulh/Jz8jyl9bix7GEONqaoCnEguACFwEQ8BjNLEMka4kAou/QIWIwFNPIwKF/R4FdwFH8a77MoII79FNmABCGdBBhgbkcAn0vMIMFsAAWBmYKMSw3IfwBDQEAQPsR/pxjgxjWnQBBHEsNUaxBkjeKghBgDmZMCBD+nAjBz1XdS+SPH649StTdS7YPjphCB5O757Otdpvyw6DRD/4Puco3m21rrLeW69qAZSjvQ+7e8YG1S9XoyVFqB9a1EMiEBhUQGLalyZlceHFIodLompr0DYOyzaqhX5THQlVj2QGWGA/GwSyDhuyxZkvr23XlyGJOCoWlHwechwJxAClT45Ny6eXmq0Ljva7oyVfepGfXPWbaP/9hFG1dEB3omAHh1LMQPwfHk/Mv+WMSH2TyP9exhNC+d6lRBuCZBXhCr8UcFbEJOtM0xpM7WaqiAOFUXq62wtfRQaXJAXfwFfgKSIGvgA74CuCZNF/xZVjNoDJACxiYbSR0JXagXFrO/g6gDMFWsCKQlUPJCtiBq0yDq8Bqo7UyYTW5YUjUU5kZpiUOcgs6YLRjQAQxDg4GEzJG7oo9gX/k0VHeVqe01HH4ggKKoMEH+BicoYIJOOqeHBXIwFJrWWrcABnvrhp4CPiAh4AJeAiQgYfsx0PS3mBlABm+BgB8xGZSokMMFiUm4go84K1AAh8zLR9TWL4DMYOy1n4bljRd0wUUQxKPSDCBawETYCIyBoq/gHY2oJ2YC7imgOJVZYfEtUzJSm/1IK8X9mdJPWFX/RKzfTN/aEPIGfVClOkOM13WBG9hquRIxC8n9o+bfWvRZzd/vq4VctoN9cxOwDnfs1a0k86HAWcz7XzYhdDLmjc0U+zqBIOnJWt9otCZ96KEwe57klai5BQP72qPnIkgiuxAPv3sir/Pdx1f1QgsdQaid4wcYyPmGWt+lYGcKvn6oq2nU4t2Luq20K8s8g3Ux4cJ7MaBHFK+dao2xORo258/F2URHJTNkX9KmYc6kKRRRTP6WH8cX8iMO/CkE73PyXwYjQYe5SGRj8Jj4RTqrY0tCSdOw5kbHhnu3A2NO1Z6m0Ln9Spc7Mc424cD9iIqe5EufjWwF70f3gdWYuKkQAWzsq9ZqXE3QGSOQQzAgKgCEHjI4Tzk2BB3ryw6KJhUPHuo7ElixKX6/UgdjR88qCjdXhb5AholFQMEGQAF29KCbYl0bQ2kDElBSqv2YllfAyTxmZNoVtu24xZQ0WfIWrrNLMLlE3AyPGsdx/IaTgZzAlzGR1zjXlcBJsAEmIwxwhlsEQ4sTCQlAhRmn/gAAuMNS14338AqI1+FPXOD7GTNpjmS0UxnL2tuh6J7EnvtHkTm9Enm6sqWKa5PbBbCJkbVcx21fOpe2gv3K/lH1yzWuf2SRQg03OlYh4BBt7MV0MACf4d5L+AC7TyEdoIbOOpBHPX1jgLSS3+9CBbpAMhgfqgmjq0nriBkBjEOSMHZtOJsDsVKG6XrIGI6tgM8jDeMaVasPJYohmRrv+6lBD06wDNTV7BCWANCcEUHuKJxhjXgpU8qC1wgK4eSlQAYBd+NKxAod0cNIaIPCkgmwVJijooBw9gdDKAYIUv95//z/wHyiB3Pu8oLAA==" }, { domainId: 2, name: "النمو الشخصي", dataGzipB64: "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", libraryGzipB64: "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" }, { domainId: 3, name: "التدريس والتقويم", dataGzipB64: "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", libraryGzipB64: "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" }, { domainId: 4, name: "مناخ المدرسة وبيئة التعلم", dataGzipB64: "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", libraryGzipB64: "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" }, { domainId: 5, name: "القيادة والإدارة والحوكمة", dataGzipB64: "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", libraryGzipB64: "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" }, { domainId: 6, name: "عام — تنسيق الملف والتحقق", dataGzipB64: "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", libraryGzipB64: "H4sIAAAAAAAAA6tWyslMKkosqgxLLSrOzM9TsrLUgQkpWUXH1gIAWpM9XSEAAAA=" }];

// src/platform/comparison-data.ts
var COMPARISON_ITEMS = [
  {
    domainId: 1,
    indicator: "1.1.1",
    occurrence: 0,
    school: "حقق (49.4 %) من الطلبة نسبة الاتقان في المواد الدراسية",
    schoolShared: false,
    committee: "يظهر معظم الطلبة في الصف (7) متوسط نسب اتقان في المواد الأساسية للعام 2025/2026م للدور الأول بصورة جيد مما أثر في رفع المستويات التحصيلية لدى الطلبة وثبت ذلك من خلال جدول نسب الاتقان للعام المنصرم."
  },
  {
    domainId: 1,
    indicator: "1.1.1",
    occurrence: 1,
    school: "حقق (49.4 %) من الطلبة نسبة الاتقان في المواد الدراسية",
    schoolShared: true,
    committee: "يحقق أغلب الطلبة  في الصفين (5+6) متوسط نسب الإتقان في المواد الأساسية للعام 2025/2026م لدور الأول بمستوى ملائم مما أثر في انخفاض المستويات التحصيلية لدى الطلبة وثبت ذلك من خلال جدول نسب الاتقان للعام المنصرم."
  },
  {
    domainId: 1,
    indicator: "1.1.1",
    occurrence: 2,
    school: "حقق (49.4 %) من الطلبة نسبة الاتقان في المواد الدراسية",
    schoolShared: true,
    committee: "يحقق قلة من الطلبة في الصفين( 9، 11) متوسط نسب الإتقان في المواد الأساسية للعام 2025/2026م لدور الأول بمستوى محدود مما أثر في انخفاض المستويات التحصيلية لدى الطلبة وظهر ذلك في جدول نسب الاتقان للعام المنصرم."
  },
  {
    domainId: 1,
    indicator: "1.1.1",
    occurrence: 3,
    school: "حقق (49.4 %) من الطلبة نسبة الاتقان في المواد الدراسية",
    schoolShared: true,
    committee: "يحقق عدد محدود جدا من الطلبة في الصفين (8 ، 10) متوسط نسب الإتقان في  المواد الأساسية للعام 2025/2026م لدور الأول بمستوى محدود جدا مما أثر على انخفاض المستويات التحصيلية لدى الطلبة وظهر ذلك في جدول نسب الاتقان للعام المنصرم ."
  },
  {
    domainId: 1,
    indicator: "1.1.2",
    occurrence: 0,
    school: "حقق اغلب الطلبة المستويات الدراسية المتوقعة في المناهج الدراسية في أعمالهم الصفية وغير الصفية، رغم وجود أدلة محدودة على تطبيق المهارات العليا حيث أظهر غالبية الطلبة الكفاءة المناسبة في تطبيق المهارات الأساسية كالقراءة والكتابة والحساب في مختلف المواد الدراسية.",
    schoolShared: false,
    committee: "يكتسب معظم طلبة الصفوف(5-12) المهارات الأساسية والمهارات المرتبطة بأهداف الدرس من خلال أداء الطلبة في الأعمال الصفية والغير صفية بصورة فاعلة مما أثر في ارتفاع مستويات الفهم والمعرفة لدى الطلبة وظهر ذلك من خلال الزيارات الصفية (جولات تعلم) ومتابعة عينة من دفاتر الطلبة وملفات انجاز الطلبة والاختبارات القصيرة."
  },
  {
    domainId: 1,
    indicator: "1.1.3",
    occurrence: 0,
    school: "اظهر اغلب الطلبة الذين لديهم ضعف في التحصيل لأسباب مختلفة مستوى مقبول في الفهم والمعرفة في الصفوف الدراسية حيث تمكنوا من استيعاب اهداف الدرس بمستوى مناسب غير ان تطبيق المهارات العليا ظهر بمستوى محدود.",
    schoolShared: false,
    committee: "يحقق أغلب طلبة  ذوي الاحتياجات الخاصة ومتدني التحصيل(د+ه) مستويات تعلم في الأعمال الصفية والغير صفية بصورة ملائمة مما أثر في انخفاض المستويات التحصيلية لدى فئات الطلبة وظهر ذلك في جولات التعلم ونتائج الطلبة في الاختبارات."
  },
  {
    domainId: 1,
    indicator: "1.2.1",
    occurrence: 0,
    school: "تكشف نتائج تتبع الفوج للأعوام (2024-2025 , 2025-2026، 2026-2027) عن تفاوت واضح في مسارات التقدم الدراسي بين الصفوف؛ بما يشير الى وجود انخفاضا في تحصيل المواد الدراسية للصفوف التاسع والعاشر والحادي عشر والثاني عشر رغم تقدم كبير في الصفين السابع والثامن",
    schoolShared: false,
    committee: "يحقق أغلب طلبة الصفوف(5-11)مستوى تقدم في متوسط نسب الإتقان العامة في المواد الأساسية للأعوام الثلاث الماضية بصورة ملائمة مما أثر في انخفاض المستويات التحصيلية لدى الطلبة وظهر ذلك من خلال جدول تتبع الفوج لنسب الاتقان."
  },
  {
    domainId: 1,
    indicator: "1.2.2",
    occurrence: 0,
    school: "يحقق أغلب الطلبة تقدما ملائما في بلوغ الأهداف العامة للمنهاج اثناء سير الحصة الدراسية، حيث يظهر أغلبهم تقدما مناسبا في تحقيق أهداف الحصص الدراسية وفي تطوير مهارات القراءة والكتابة والحساب.",
    schoolShared: false,
    committee: "يحقق معظم طلبة الصفوف(5-12) تقدما دراسيا في الحصص الدراسية بصورة جيدة مما ساهم في تحقيق الأهداف واكتساب المهارات الأساسية لدى الطلبة وظهر ذلك في جولات التعلم ومتابعة عينة من الاختبارات القصيرة والأنشطة الصفية."
  },
  {
    domainId: 1,
    indicator: "1.2.3",
    occurrence: 0,
    school: "يظهر الطلبة الذين يواجهون صعوبات في تعلمهم لأسباب مختلفة تقدما مقبولا في استيعاب المعرفة والفهم داخل الصفوف الدراسية، في حين يبقى تطبيق المهارات الأساسية كالقراءة والكتابة والحساب محدوداً لدى غالبيتهم",
    schoolShared: false,
    committee: "يظهر أغلب طلبة ذوي الاحتياجات الخاصة ومتدني التحصيل(د+هـ) تقدما في مستويات التعلم في الأعمال الصفية والغير صفية بصورة ملائمة مما أثر على المستويات  التحصيلية وظهر ذلك من خلال الزيارات الصفية وجولات التعلم والاختبارات."
  },
  {
    domainId: 1,
    indicator: "1.3.1",
    occurrence: 0,
    school: "يُظهر أغلب الطلبة توجها ملائما نحو التعلم الذاتي، ويتجلى ذلك في توظيفهم المناسب لمصادر التعلم المتاحة كمركز مصادر التعلم وأجهزة الحاسوب وخدمة الإنترنت، وهو ما تؤكده كشوف الاستعارة وبيانات الملاحظة، مع انعكاس إيجابي ملائم على مستوياتهم التحصيلية.",
    schoolShared: false,
    committee: "يظهر أغلب الطلبة مهارات التعلم الذاتي بصورة مقبولة مما أثر  في قدرتهم على البحث عن المعلومات وإدارة الوقت في إنجاز مهامهم الفردية دون الاعتماد الكلي على المعلم وظهر ذلك في جولات التعلم وتفاعل الطلبة عبر منصة نور و مقابلات عينة من الطلبة واحصائيات الاستعارة في مركز مصادر التعلم."
  },
  {
    domainId: 1,
    indicator: "1.3.2",
    occurrence: 0,
    school: "يُبدي معظم الطلبة مستوى مناسبا من التعاون في تدارس محتوى المنهاج ومناقشته ويتواصلون بصورة ملائمة مع معلميهم ومع بعضهم بما يُسهم في دعم تحقيق أهداف التعلم",
    schoolShared: false,
    committee: "يمارس معظم  الطلبة مهارات التعلم التعاوني بصورة جيدة مما ساهم في تعزيز  مشاركات الطلبة في الأنشطة الفردية و الجماعية وتوزيع المهام وتحمل المسؤولية والتواصل وحل المشكلات وظهر ذلك في جولات التعلم وعينة من سجلات خطط التحضير ومطابقتها للموقف التعليمي."
  },
  {
    domainId: 1,
    indicator: "1.3.3",
    occurrence: 0,
    school: "يوظف أغلب الطلبة مهارات التفكير العليا وحل المشكلات بصورة مناسبة، ويظهر ذلك في إجاباتهم عن أسئلة القدرات العليا وحل الاختبارات القصيرة، مما ينمّي لديهم قدرات التقييم والتحليل والإبداع بمستوى ملائم",
    schoolShared: false,
    committee: "يوظف أغلب الطلبة مهارات التفكير العليا بصورة مناسبة في التحليل والتقييم والأبداع مما أثر على قدرتهم في تجزئة الفكرة واستخلاص العلاقات واصدار الأحكام وابتكار حلول أخرى وظهر ذلك في جولات التعلم والأنشطة الصفية المنفذة في المواقف التعليمية والاختبارات."
  },
  {
    domainId: 1,
    indicator: "1.3.4",
    occurrence: 0,
    school: "يتمكن غالبية الطلبة من ربط ما اكتسبوه من مهارات الحساب والقراءة والمعرفة العلمية بتطبيقاتها في الحياة اليومية بمستوى مناسب",
    schoolShared: false,
    committee: "يربط معظم الطلبة التعلم في الحياة اليومية بصورة جيدة مما أثر على دافعيتهم نحو التعلم وثبت ذلك من خلال المقابلات مع عينة من الطلبة وجولات التعلم."
  },
  {
    domainId: 1,
    indicator: "1.3.5",
    occurrence: 0,
    school: "يظهر معظم الطلبة مقدرة مناسبة على توظيف الحاسوب والأجهزة اللوحية في الحصول على المعلومات عبر تفعيل المهارات الرقمية، مما يسهم في تعزيز مهارات تعلّمهم الذاتي بصورة ملائمة",
    schoolShared: false,
    committee: "يوظف معظم الطلبة المهارات الرقمية بصورة فاعلة في التعلم مما يسهم في رفع مستوى التحصيل الدراسي وثبت ذلك من خلال مشاركات وتفاعل الطلبة عبر المنصة التعليمية(نور)."
  },
  {
    domainId: 1,
    indicator: "1.3.6",
    occurrence: 0,
    school: "تظهر غالبية الطلبة شغفا في القراءة، ويهتمون بها اهتماما يجمع بين المتعة والسعي إلى تلبية الاهتمامات، وليس فقط من أجل المدرسة بدليل مشاركتهم في مسابقات القراءة على سواء كانت على مستوى المدرسة او الوزارة او المركز الثقافي",
    schoolShared: false,
    committee: "يظهر أغلب الطلبة سلوكا إيجابيا نحو ثقافة القراءة بصورة مقبولة مما أثر في انخفاض الحصيلة اللغوية والمعرفية وظهر ذلك في جولات التعلم وقلة مشاركات الطلبة"
  },
  {
    domainId: 2,
    indicator: "2.1.1",
    occurrence: 0,
    school: "يُبدي معظم الطلبة احتراما   ملفتا للقيم الإنسانية المشتركة، ويتجلى ذلك في سلوكهم الودي وتعاملهم المحترم مع أقرانهم ومعلميهم وزوار المدرسة رغم رصد قصور في تطبيق بعض السلوكيات كضعف التباعد عند الشراء من المقصف المدرسي لدى عدد محدود من الطلبة.",
    schoolShared: false,
    committee: "يُبدي معظم الطلبة علاقات إنسانية جيدة بين أقرانهم من الجنسيات غير العمانية مما كان له أثر إيجابي في سلوك الطلبة و ظهر ذلك في مقابلات عينة الطلبة و تجاوبهم في الحوار."
  },
  {
    domainId: 2,
    indicator: "2.1.2",
    occurrence: 0,
    school: "يعي معظم الطلبة حقوقهم وواجباتهم وعيا جيدا، ويتجلى ذلك في إدراكهم لحقهم في الحماية المجتمعية والمشاركة في الفعاليات، وفي التزامهم بقواعد الانضباط السلوكي والانتظام الدراسي وتحمل المسؤولية، وهو ما أكده الطلبة خلال مقابلتهم",
    schoolShared: false,
    committee: "يُظهر معظم الطلبة مستوىً ملفتًا في إدراك الحقوق والواجبات، انعكس أثره  بشكل واضح على أداء معظم الطلبة، وتم التحقق من ذلك  عبر المقابلات البؤرية (طلبة)، والملاحظة المباشرة في القاعة الصفية و التحاور مع الطلبة."
  },
  {
    domainId: 2,
    indicator: "2.1.3",
    occurrence: 0,
    school: "يظهر أغلب الطلبة دافعية ملائمة نحو التعلم والإنجاز، ويتجلى ذلك في مشاركتهم الفاعلة في الأنشطة الصفية واللاصفية وتفاعلهم مع الأنشطة المنشورة عبر منصة نور، مما أسهم في تحسن مستوياتهم التحصيلية بصورة مقبولة",
    schoolShared: false,
    committee: "يبدي أكثر الطلبة حماساً ودافعية للتعلم والمشاركة بشكل فاعل ، مما أثر إيجابًا في استجاباتهم في الحوارات و النقاش و نتائجهم في التقويم المستمر و المسابقات المختلفة  ، و الذي ظهر جليًا عبر المقابلات المباشرة مع الطلبة ، والملاحظة المباشرة للبيئة، واستطلاعات الرأي والاستبانات."
  },
  {
    domainId: 2,
    indicator: "2.2.1",
    occurrence: 0,
    school: "يظهر معظم الطلبة اعتزازا جيدا بهويتهم الوطنية، ويتجسد ذلك في ارتداء الزي الوطني وترديد السلام السلطاني والمشاركة الفاعلة في الفعاليات والمسابقات الوطنية مما يرسخ الشعور بالانتماء للوطن والقيادة بصورة ملفتة",
    schoolShared: false,
    committee: "يعتز جميع الطلبة تقريباً بالهوية العمانية والزي الرسمي والنشيد الوطني والمشاركة المبادرة في الاحتفالات الوطنية و الحفاظ على مكتسبات الوطن مما يجعلهم أنموذجًا يُحتذى به، و الذي عزّز لديهم قيمًا أصيلة و انتماءً كبيرًا لديهم و  تبين ذلك من خلال المقابلات المباشرة للطلبة و الملاحظة المباشرة في بيئة المدرسة ."
  },
  {
    domainId: 2,
    indicator: "2.2.2",
    occurrence: 0,
    school: "يقدر معظم الطلبة هويتهم الإسلامية ويطبقون مبادئها في سلوكهم داخل المدرسة وخارجها، ويولون اهتماما مناسبا للغة العربية من خلال توظيفها في حياتهم اليومية والمشاركة في الأنشطة المعنية بها",
    schoolShared: false,
    committee: "يُظهر معظم طلبة المدرسة انتماءً جيدًا في الهوية العربية و الإسلامية و قد ظهر جليًا في المقابلات لطبة المدرسة و المشاهدات في اليوم المدرسي مما عزز إيجابًا التجانس بين الطلبة المواطنين و الجنسيات الأخرى ."
  },
  {
    domainId: 2,
    indicator: "2.2.3",
    occurrence: 0,
    school: "يشارك معظم الطلبة بفاعلية في الأعمال التطوعية داخل المدرسة وخارجها، وتشمل إسهاماتهم توزيع المياه والعصائر على العمال، والمشاركة مع قسم المرور في توزيع النشرات التوعوية، وزراعة الشتلات في الحرم المدرسي، مما عزز مهارات التواصل الاجتماعي لديهم بصورة جيدة",
    schoolShared: false,
    committee: "يشارك أغلب الطلبة في الأعمال التطوعية  داخل المدرسة وخارجها بصورة مناسبة و بقليل من التوجيه المباشر بناءً على المقابلات ، والملاحظة المباشرة للبيئة والمرافق و مشاهدة إسهامات الطلبة في التشجير و غيرها مما عزز إيجابًا ثقافة التطوع لدى أغلب الطلبة."
  },
  {
    domainId: 2,
    indicator: "2.2.4",
    occurrence: 0,
    school: "يدرك أغلب الطلبة أهمية ممارسة الشورى ومبدأ الانتخاب إدراكا جيدا، ويتجلى ذلك في مشاركتهم في تشكيل مجالس الفصول والأنشطة المدرسية، مما يُسهم في تنمية مهاراتهم القيادية وثقافة قبول الرأي الآخر",
    schoolShared: false,
    committee: "يُظهر معظم الطلبة مستوىً جيدًا في ممارسات الشورى والثقافة الانتخابية، وقد برز ذلك بالمقابلات و الحوارات التي تمت مع الطلبة مما أعطى صورة إيجابية تجاه الفكر الجيد و الواعي لأدوار مجالس الفصول و طريقة الترشح و الاقتراع و الفهم الجيد للعملية الانتخابية في مجلس الشورى و المجالس البلدية على مستوى الممارسات في الدولة ."
  },
  {
    domainId: 2,
    indicator: "2.3.1",
    occurrence: 0,
    school: "يبدي معظم الطلبة وعيا جيدا بأنماط الحياة الصحية السليمة، ويتجسد ذلك في التزامهم بتناول الغذاء الصحي وفق الاشتراطات الصحية، والاهتمام بالنظافة الشخصية والمشاركة الفاعلة في الفعاليات الصحية، مما أسهم في تحسن السلوك الصحي العام لدى الطلبة",
    schoolShared: false,
    committee: "لوحظ تفاعل معظم الطلبة مع متطلبات الالتزام بأنماط الحياة السليمة والصحية بصورة جيدة وفاعلة مما حقق انتشارًا واسعًا لدى شريحة الطلبة سلامة بدنية و وعيًا ملفتًا ، و الذي اتضح من المقابلات ، والملاحظة المباشرة للبيئة والمرافق، وفحص السجلات والوثائق الرسمية."
  },
  {
    domainId: 2,
    indicator: "2.3.2",
    occurrence: 0,
    school: "يبدي معظم الطلبة وعيا جيدا بقضايا البيئة والمناخ، ويتجلى ذلك في مشاركة معظمهم في مشروع مدرستي الخضراء ومشروع استخلاص الهيدروجين الأخضر من رطوبة الجو الذي حصل على مركز متقدم على مستوى السلطنة، فضلا عن مشاركة المدرسة في فعالية ساعة الأرض",
    schoolShared: false,
    committee: "يظهر أكثر الطلبة وعياً  جيدًا بقضايا البيئة والمناخ ويشاركون في مبادرات التنمية المستدامة و الغطاء الأخضر ، مما أثمر ثقافة لدى طلبة المدرسة بأهمية القضايا البيئة و المحافظة عليها ، و قد ثبت ذلك  عبر المقابلات و سجلات الأنشطة و حسابات المدرسة في التواصل الاجتماعي ، والملاحظة المباشرة للبيئة والمرافق."
  },
  {
    domainId: 2,
    indicator: "2.4.1",
    occurrence: 0,
    school: "يبادر أغلب الطلبة إلى طرح الأفكار وتنفيذ المشروعات بصورة مناسبة، ويتجلى ذلك في مشروع مكتبة ليما الحديثة ومشروع شركة سديم للطباعة على الملابس ومشروع السيارة المسعفة، مما أسهم في نشر ثقافة الابتكار لدى معظم الطلبة بمستوى جيد",
    schoolShared: false,
    committee: "يمتلك أغلب الطلبة قدرة على طرح أفكار وإطلاق مشروعات خاصة ملائمة مع الحاجة لبعض التوجيه  بناءً على المقابلات التي نُفذت للطلبة ، مما أثر إيجابًا على نوعية المشاركات و حماس الطلبة في انتظار النتائج و من الملاحظة المباشرة ، وفحص السجلات ذات العلاقة."
  },
  {
    domainId: 2,
    indicator: "2.4.2",
    occurrence: 0,
    school: "يظهر أغلب الطلبة قدرة جيدة على إدارة المشروعات وتحقيق نتائجها حيث يظهر ذلك في وضع آليات تنفيذ واضحة ضمن جداول زمنية محددة مع الحاجة إلى توجيه بسيط من المعلم",
    schoolShared: false,
    committee: "يمتلك أغلب الطلبة القدرة على جدولة الأولويات وتنظيم الأنشطة وإدارة المشروعات لتحقيق نتائج مقبولة وتسليمها في وقتها ، مما عزز ثقافة إيجابية و حس بالمسؤولية لدى الطلبة و الذي ظهر عبر المقابلات  والملاحظة المباشرة ، وفحص السجلات و حسابات المدرسة."
  },
  {
    domainId: 2,
    indicator: "2.4.3",
    occurrence: 0,
    school: "يبدي أكثر الطلبة وعيا جيدا بأخلاقيات العمل، ويتجلى ذلك في الإشارة إلى مصادر المعلومات المتعلقة بأفكار المشاريع، والمصداقية في التسويق للمنتج، والالتزام بالجداول الزمنية المحددة",
    schoolShared: false,
    committee: "يظهر محدودية في التوعية بأخلاقيات البحث العلمي و التوثيق المرجعي ضمن أنشطة و تدريبات أخصائي مصادر التعلم، و ذلك لقلة الممارسات العملية و التثقيفية المقدمة للطلبة و قد ثبت ذلك عبر فحص السجلات والوثائق الرسمية (سؤال أخصائي المصادر ) مما أثر سلبًا في نشر الثقافة و غرسها في نفوس الطلبة ."
  },
  {
    domainId: 2,
    indicator: "2.4.4",
    occurrence: 0,
    school: "يوظف أغلب الطلبة مهارات التواصل، كالإنصات وتبادل الأفكار، أثناء إنجاز مشروعاتهم، كما يوظف الطلبة ويتميز أغلب الطلبة بالثقة الملائمة في تولي دور القيادة في الأنشطة الجماعية مع زملائهم.",
    schoolShared: false,
    committee: "يمتلك أغلب طلبة المدرسة مهارات أولية للقرن الحادي و العشرين بصورة ملائمة ، و قد اتضح ذلك عبر مقابلات الطلبة و السؤال عن المهارات و الابتكارات الطلابية ، ما أثر سلبًا على انتشار المهارات لدى مجمل الطلبة ."
  },
  {
    domainId: 3,
    indicator: "3.1.1",
    occurrence: 0,
    school: "يعد معظم المعلمين خططهم الدراسية وفق المنهجية المعتمدة، يظهر ذلك في الخطط الفصلية والتحضير الإلكتروني عبر منصة نور وما تكشفه وثائق جودة الأداء المدرسي من توافر منتظم للتخطيط، وقد انعكس ذلك على تفاعل الطلبة في الموقف الصفي واكتسابهم المهارات الأساسية.",
    schoolShared: false,
    committee: "يخطط  أغلب  المعلمين دروسهم بصورة ملائمة وفق المنهجية المتبعة ، ظهر ذلك من خلال سجلات التخطيط في منصة نور والزيارات الصفية وسجلات الزيارات الاشرافية أثارت مشاركة وتفاعل عدد مقبول من الطلبة فالموقف الصفي والانشطة المنفذة في الصف."
  },
  {
    domainId: 3,
    indicator: "3.1.2",
    occurrence: 0,
    school: "يربط أغلب المعلمين بين المواد الدراسية ربطا ملائما بما يدعم التكامل المنهجي، ويظهر ذلك من خلال تقرير جودة الأداء المدرسي والزيارات الصفية، وقد أسهم في قدرة أغلب الطلبة على توظيف ما يتعلمونه في مواقف حياتية متنوعة.",
    schoolShared: false,
    committee: "يربط معظم  المعلمين بصورة جيدة بين المناهج الدراسية وما يستجد من موضوعات متصلة بالحياة وفق مقتضيات الدروس والمرحلة التعليمية وبما يبرز التكامل بين المواد الدراسية وصلة المناهج بثقافة سلطنة عمان ظهر ذلك من خلال منصة التحضير و جولات التعلم و المقابلات الشخصية للطلبة مما أثر في تعليم جميع الطلبة بشكل جيد."
  },
  {
    domainId: 3,
    indicator: "3.1.3",
    occurrence: 0,
    school: "يراعي أغلب المعلمين تكييف المنهاج بصورة ملائمة لتلبية احتياجات الطلبة ذوو الاحتياجات التعليمية والتمايز بينهم، وتبين ذلك من خلال الزيارات الصفية وتقرير جودة الأداء المدرسي ومتابعة أعمال الطلبة ومعرفة آرائهم عند المقابلة، مما أسهم بتحسن مناسب تحصيل الطلبة.",
    schoolShared: false,
    committee: "يراعي أغلب المعلمين بصورة مناسبة موائمة المنهاج لتلبية احتياجات عدد مقبول من الطلبة ظهر ذلك من خلال جولات التعلم ومقابلات الطلبة واعمال الطلبة  ومنصة التحضير مما أثر بصورة مناسبة في دافعية وتفاعل الطلبة في الموقف الصفي ."
  },
  {
    domainId: 3,
    indicator: "3.2.1",
    occurrence: 0,
    school: "يدير أغلب المعلمين زمن التعلم بصورة ملائمة بما يكسب معظم الطلبة المعارف والمهارات المقررة وفق أهداف الدرس، يتجلى ذلك بما يظهره الطلبة من تفاعل مع الأنشطة الصفية.",
    schoolShared: false,
    committee: "يتمكن عدد محدود من المعلمين من الاستثمار المحدود لوقت الحصة في إكساب الطلبة المعارف والمهارات ، وقد تبيّن ذلك من خلال استمارات الزيارات الاشرافية وجولات التعلم، مما أدى إلى محدودية انجاز المهام التعليمية والانشطة الصفية واستثمار الوقت في تحقيق أهداف التعلم بصورة غير ملائمة للطلبة."
  },
  {
    domainId: 3,
    indicator: "3.2.2",
    occurrence: 0,
    school: "يدير أغلب المعلمين سلوك الطلبة بصورة ملائمة من خلال ترسيخ ثقافة الانضباط الذاتي، يظهر ذلك من خلال التفاعل الصفي الهادف بين الطلبة ومعلميهم وبين الطلبة وزملائهم أثناء سير الحصة الدراسية.",
    schoolShared: false,
    committee: "يدير معظم المعلمين سلوك الطلبة بصورة جيدة بغرس الانضباط الذاتي لديهم ظهر ذلك من خلال جولات التعلم و المقابلات الشخصية و التقرير التجميعي مما كان له الاثر في إظهار الطلبة أنضباطا ذاتيا و تفاعلا جيدا مع بعضهم البعض ومع المعلمين."
  },
  {
    domainId: 3,
    indicator: "3.2.3",
    occurrence: 0,
    school: "يستثير أغلب المعلمين دافعية الطلبة نحو التعلم بصورة ملائمة، يظهر ذلك في مستوى الحماس والتفاعل الملاحَظ لدى أغلب الطلبة في الموقف الصفي، وهو ما أكدته الملاحظة الصفية واستمارة تحليل أعمال الطلبة ضمن تقرير جودة الأداء المدرسي.",
    schoolShared: false,
    committee: "يوظف قليل من المعلمين أساليب محدودة لإثارة دافعية الطلبة للتعلم ظهر ذلك من خلال جولات التعلم ومنصة التحضير واستمارات الزيارات الاشرافية و المقابلات الشخصية مما أدى إلى تفاعل عدد محدود من  الطلبة ومشاركتهم في التعلم."
  },
  {
    domainId: 3,
    indicator: "3.3.1",
    occurrence: 0,
    school: "يقدم أغلب المعلمين محتوى دروسهم بمستوى ملائم من الثقة والكفاءة، مستعينين باستراتيجيات تدريسية متنوعة كالتعلم التعاوني والخرائط الذهنية، يظهر ذلك من خلال الملاحظات الصفية وخطط الدروس وتقارير الزيارات الإشرافية وآراء الطلبة، مما انعكس على فهم واستيعاب اغلب الطلبة لمحتوى الدروس.",
    schoolShared: false,
    committee: "يوظّف قليل من المعلمين استراتيجيات تدريسٍ نادرة  مثل التعلم التعاوني والبنائي وحل المشكلات والتعلم الجماعي ، وقد تبيّن ذلك من خلال  المقابلات وجولات التعلّم و تقارير الزيارات الاشرافية، مما أدى إلى تفاعل عدد محدود من الطلبة أثناء المواقف الصفية."
  },
  {
    domainId: 3,
    indicator: "3.3.2",
    occurrence: 0,
    school: "يوظف أغلب المعلمين لغة تدريس سليمة في الموقف الصفي، فيستخدمون مفردات المحتوى ومفاهيمه ومصطلحاته بصورة ملائمة، وهو ما أسهم في تنمية لغة تعلم مناسبة لدى أغلب الطلبة.",
    schoolShared: false,
    committee: "يستخدم معظم المعلمين لغة تدريس جيدة تناسب قدرات الطلبة، تراعي مستوياتهم وتبسط المفاهيم والمحتوى التعليمي، و يتضح ذلك من  جولات التعلم واستمارات الزيارات الاشرافية ووضوح التعليمات وطرح الأسئلة التحفيزية في المواقف الصفية  مما أسهم في تعزيز فهم الطلبة للمحتوى وسهولة متابعتهم للشرح والتفاعل مع المعلمين."
  },
  {
    domainId: 3,
    indicator: "3.3.3",
    occurrence: 0,
    school: "يوظف أغلب المعلمين الوسائل التعليمية والتقنيات الرقمية ومنصات التعليم الإلكتروني بصورة ملائمة، يظهر ذلك من خلال خطط الدروس في منصة نور وتقارير جودة الأداء المدرسي والزيارات الإشرافية، وقد أسهم ذلك في تعزيز دافعية معظم الطلبة ورفع مستوى فهمهم ومشاركتهم بصورة مناسبة.",
    schoolShared: false,
    committee: "يوظف عدد محدود من المعلمين المصادر والوسائل التعليمية بما في ذلك برامج التعليم الالكتروني و منصاته بصورة محدودة ويتضح ذلك من خلال جولات التعلم و منصة التحضير و المقابلات الشخصية للطلبة و تقارير الزيارات الاشرافية مما أثر بصورة غير ملائمة على تحقيق أهداف الدرس و فهم الطلبة."
  },
  {
    domainId: 3,
    indicator: "3.3.4",
    occurrence: 0,
    school: "يتيح أغلب المعلمين فرصا ملائمة لطلبتهم للتعبير عن آرائهم وتطبيق ما يتعلمونه في المجالين العلمي والأدبي، من خلال توفير بيئة تعلم آمنة تعزز ثقة الطالب بنفسه، يتجلى ذلك من لقاءات الطلبة والزيارات الصفية لفريق التقويم الذاتي.",
    schoolShared: false,
    committee: "يوفر معظم  المعلمين بيئة تعليمية تمكن الطلبة من التعبير عن ارائهم و تطبيق ما تعلموه بصورة جيدة وتبين ذلك من خلال جولات التعلم و المقابلات الشخصية للطلبة مما اسهم ايجابا في قدرة الطلبة على التعبير عن ارائهم بحرية والتعلم من اخطائهم."
  },
  {
    domainId: 3,
    indicator: "3.3.5",
    occurrence: 0,
    school: "يوائم أغلب المعلمين استراتيجياتهم التدريسية مع متطلبات ذوي الاحتياجات التعليمية بصورة ملائمة، من خلال إتاحة فرص التفاعل والمشاركة الصفية لهم باستمرار، وتوظيف أسئلة وأنشطة تراعي مستواهم الاستيعابي، وقد انعكس ذلك على تحسن ملائم في مهاراتهم الأساسية.",
    schoolShared: false,
    committee: "قليل من المعلمين يوائم طرائق التدريس واساليبه لتلبية الطلبة ذوي الاحتياجات الخاصة و ذوي الاعاقة بصورة محدودة وتبين ذلك من خلال جولات التعلم المقابلات الشخصية للطلبة و الزيارات الاشرافية مما أثر بصورة محدودة في رفع المستوى التحصيلي للطلبة وزيادة دافعيتهم نحو التعلم."
  },
  {
    domainId: 3,
    indicator: "3.4.1",
    occurrence: 0,
    school: "يعزز أغلب المعلمين ربط التعلم بواقع الطلبة وحياتهم بصورة ملائمة، يظهر ذلك من خلال تقرير جودة الأداء المدرسي والزيارات الصفية ولقاءات الطلبة، وقد أسهم في نمو ملائم للمعارف والمفاهيم لدى الطلبة.",
    schoolShared: false,
    committee: "يظهر معظم المعلمين قدرة جيدة في ربط المعارف و المهارات العلمية بالحياة اليومية للطلبة و ظهر ذلك من خلال منصة التحضير و جولات التعلم و المقابلات الشخصية للطلبة مما أثر بصورة جيدة في قدرة الطلبة على توظيف و ربط المواقف و القضايا والتجارب العملية في المواقف الصفية والحياة اليومية."
  },
  {
    domainId: 3,
    indicator: "3.4.2",
    occurrence: 0,
    school: "ينمي أغلب المعلمين مهارة التساؤل والتفكير لدى الطلبة بصورة ملائمة من خلال تقديم الأنشطة الصفية وغير الصفية، يظهر ذلك من الزيارات الصفية واستمارة استطلاع آراء الطلبة في الحياة المدرسية، وقد أسهم في قدرة الطلبة على طرح أسئلة تتطلب تفكيرا معقولا.",
    schoolShared: false,
    committee: "ينمّي قليل من المعلمين قدرة الطلبة على التساؤل والتفكير بصورة محدودة، وقد تبيّن ذلك من خلال المواقف الصفية  و منصة التحضير ومتابعة أعمال الطلبة و المقابلات الشخصية مع الطلبة، حيث لوحظ أن فرص طرح الأسئلة التحفيزية ومهام التفكير العليا كانت محدودة، مما انعكس على تمكّنٍ عدد محدود من الطلبة في حل أسئلة التفكير العليا."
  },
  {
    domainId: 3,
    indicator: "3.4.3",
    occurrence: 0,
    school: "يعتني أغلب المعلمين بتنمية التعلم الذاتي والتعلم التعاوني بصورة ملائمة من خلال توجيه الطلبة للبحث عن المعلومات وتقسيمهم في مجموعات تعاونية، يتجلى ذلك من الزيارات الصفية وتقرير جودة الأداء المدرسي، مما أسهم في تنمية مناسبة لروح العمل الجماعي.",
    schoolShared: false,
    committee: "يعزز قليل من المعلمين  مهارات التعلم الذاتي والتعاوني بشكل محدود من خلال تصميم أنشطة قائمة على البحث الذاتي والعمل الجماعي وتوزيع الأدوار بفاعلية تبين ذلك من خلال منصة التحضير وجولات التعلم الصفية واستمارات الزيارات الاشرافية و المقابلات الشخصية ، مما أثر على عدد محدود من الطلبة  من تحمل المسؤولية وإنجاز الأهداف التعليمية."
  },
  {
    domainId: 3,
    indicator: "3.4.4",
    occurrence: 0,
    school: "يحفز أغلب المعلمين روح المبادرة ويعزز التكيف مع المتغيرات لدى الطلبة بصورة ملائمة من خلال المشاركة في الأنشطة والمسابقات والفعاليات، يظهر ذلك من استمارة استطلاع آراء الهيئة التدريسية والمشاركات على مستوى المحافظة والسلطنة، مما أتاح للطلبة فرصًا مناسبة لطرح الأفكار وتنمية شخصياتهم.",
    schoolShared: false,
    committee: "يحفز معظم المعلمين  الطلبة على المبادرة والمشاركة في الانشطة والمسابقات بصورة جيدة وتبين ذلك من خلال المقابلات الشخصية للطلبة والتقرير التجميعي مما انعكس بصورة فاعلة في تفاعل و مشاركة الطلبة في مختلف الانشطة والمسابقات."
  },
  {
    domainId: 3,
    indicator: "3.4.5",
    occurrence: 0,
    school: "يعزز معظم المعلمين مهارات التعلم القرائية لدى الطلبة بصورة ملائمة، يظهر ذلك من خلال المشاركة في مسابقة اقرأ للناشئة بالتعاون مع مركز مصادر التعلم، وما توثقه استمارات استطلاع أولياء الأمور والهيئة التدريسية وأخصائي المركز، وقد انعكس ذلك على تحسن ملائم في مستوى القراءة والكتابة.",
    schoolShared: false,
    committee: "يعزّز أغلب  المعلمين مهارات التعلّم القرائية والكتابية والحسابية لدى الطلبة بصورةٍ مناسبة، وقد تبيّن ذلك من خلال حضور المواقف الصفية  و جولات التعلم  ومتابعة أعمال الطلبة، مما أسهم في تطوير قدرات الطلبة في القراءة والكتابة وتحسين أدائهن في العمليات الحسابية بصورةٍ مقبولة."
  },
  {
    domainId: 3,
    indicator: "3.4.6",
    occurrence: 0,
    school: "ينمي أغلب المعلمين قدرة الطلبة على توظيف المهارات الرقمية في التعليم بصورة ملائمة، يتجلى ذلك في توظيف الذكاء الاصطناعي في إعداد الأنشطة والتقويم الذاتي ومشاركة الطلبة في المسابقات التكنولوجية، وقد أسهم ذلك في زيادة ملائمة الإنتاجية وتمكين الطلبة من التعلم الذاتي في بيئة رقمية.",
    schoolShared: false,
    committee: "ينمّي قليل من المعلمين المهارات الرقمية لدى الطلبة بصورة محدودة، وذلك من خلال استخدام التطبيقات التعليمية والتقنيات الرقمية والفصول الذكية والمكتبات الرقمية عبر منصة نور، وقد تبين ذلك من خلال حضور المواقف الصفية  و جولات التعلم و المقابلات الشخصية ، ومنصة نور، مما انعكس على قدرة   الطلبة على التفاعل مع الأنشطة الرقمية داخل المنصة والأنشطة الصفية بصورة محدودة."
  },
  {
    domainId: 3,
    indicator: "3.5.1",
    occurrence: 0,
    school: "يوظف أغلب المعلمين أساليب تقويمية متنوعة تراعي احتياجات معظم الطلبة والتمايز بينهم بصورة ملائمة، من خلال الجمع بين التقويم المستمر والتقويم الختامي أثناء التدريس، يظهر ذلك من تقرير جودة الأداء المدرسي والزيارات الصفية ومتابعة التخطيط في منصة نور، وقد أسهم في رفع مستوى ملائم من الاستيعاب والفهم لدى غالبية الطلبة.",
    schoolShared: false,
    committee: "3:5.1    يمارس قليل من المعلمين أساليب تقويم تراعي التمايز بين الطلبة وتضمن تحقيق أهداف التعلم بصورة محدودة، وقد تبيّن ذلك من خلال جولات التعلم  ومتابعة أعمال الطلبة و منصة التحضير ، مما أسهم في تحقيق أهداف التعلم بصورة محدودة لدى الطلبة، وتعزيز مشاركتهم في عملية التقويم."
  },
  {
    domainId: 3,
    indicator: "3.5.2",
    occurrence: 0,
    school: "يعد أغلب المعلمين تقويمات موادهم الدراسية وفق المعايير المعتمدة في وثيقة التقويم التربوي بصورة ملائمة، يظهر ذلك من تقرير جودة الأداء المدرسي والزيارات الصفية، وقد أسهم في تحقق مستوى مناسب من العدالة والموضوعية بين معظم الطلبة.",
    schoolShared: false,
    committee: "يعد أغلب المعلمين أساليب تقويم متنوعة تراعي التمايز بين الطلبة بشكل مناسب وتبين ذلك من خلال أعمال الطلبة مما أثر بشكل ملائم في تحقيق اهداف الدرس ."
  },
  {
    domainId: 3,
    indicator: "3.5.3",
    occurrence: 0,
    school: "يوظف أغلب المعلمين نتائج التقويم في دعم تعلم الطلبة وتقدمهم بصورة ملائمة، يظهر ذلك من خلال تحليل أعمال الطلبة وتقديم التغذية الراجعة المناسبة ومن آراء الطلبة في لقاءاتهم والزيارات الصفية، وقد أسهم في تحسّن ملائم لنواتج التعلم وتحفيز الطلبة على الاستمرار.",
    schoolShared: false,
    committee: "يوظف قليل من المعلمين بصورة محدودة بيانات تقويم الطلبة و تحليلها في متابعة عمليات التدريس والتعلم وتبين ذلك من خلال المقابلات الشخصية للمعلمين و أعمال الطلبة مما أثربشكل محدودفي دعم التعلم والتقدم الدراسي و تنوع الانشطة المقدمة للطلبة ."
  },
  {
    domainId: 3,
    indicator: "3.5.4",
    occurrence: 0,
    school: "يتابع أغلب المعلمين تقدم الطلبة في تحقيق أهداف التعلم بصورة ملائمة، مستعينين ببيانات التقويم المتنوعة من اختبارات وأنشطة صفية وغير صفية وبمنصة نور في متابعة التعلم والتحقق من تحقق نواتجه، وقد انعكس ذلك على تحسّن ملائم في مستويات الطلبة التعليمية.",
    schoolShared: false,
    committee: "أظهر قليل من المعلمين قدرة محدودة في متابعة تقدم الطلبة و مساندتهم بأنشطة تعليمية إثرائية معززة للمنهج و اخرى علاجية داعمة وظهر ذلك من خلال جولات التعلم و منصة التحضير و اعمال الطلبة و المقابلات الشخصية للطلبة مما اثر بصورة غير ملائمة في تقدم الطلبة ."
  },
  {
    domainId: 4,
    indicator: "4.1.1",
    occurrence: 0,
    school: "توفر المدرسة تدابير الأمن والسلامة بمستوى جيد، ويتجلى ذلك في توفر طفايات الحريق المحدَثة وتعريف الطلبة بمخارج الطوارئ وتدريبهم على عمليات الإخلاء. في المقابل، رصد وجود نباتات شوكية ومنحدرات تشكل خطرا محدودا على سلامة الطلبة في محيط ملعب كرة القدم",
    schoolShared: false,
    committee: "تلتزم المدرسة بتنفيذ معظم إجراءات الأمن و السلامة  التزاما جيدا. والتأكد من سلامة وسائل النقل المدرسية وتجهيزات طفايات الحريق ، مع وجود بعض المخاطر المحدودة بمحيط ملعب كرة القدم، تتمثل في النباتات الشوكية والمنحدرات. وظهر ذلك من خلال الملاحظة والمتابعة الجولات في المدرسة ومقابلة الطلبة لتنفيذ خطة الاخلاء ، مما يشكل خطراً محتملاً على الطلبة."
  },
  {
    domainId: 4,
    indicator: "4.1.2",
    occurrence: 0,
    school: "تضمن المدرسة ملاءمة مرافقها لجميع الطلبة بمن فيهم ذوو الاحتياجات الخاصة، مع الحرص على نظافة المرافق وجاذبيتها، مما أسهم في توفير مناخ تعليمي فاعل وآمن",
    schoolShared: false,
    committee: "تضمن المدرسة تجهيز معظم مرافقها بكفاء جيدة لتلبية احتياجات كل الطلبة والعاملين ، مما يجعلها متاحة بسهولة للجميع دون أي صعوبة أو تحديات بما في ذلك الطلبة ذو الإعاقة مما أسهم في سهولة استخدامها."
  },
  {
    domainId: 4,
    indicator: "4.1.3",
    occurrence: 0,
    school: "تلتزم المدرسة بنظافة جميع مرافقها، ويتجلى ذلك في تنظيف الصفوف ودورات المياه يومياً بالمطهرات الصناعية، مما وفّر بيئة صحية تُعزز دافعية الطلبة نحو التعلم",
    schoolShared: false,
    committee: "تحافظ المدرسة على مستوى جيد من النظافة بقدر الإمكان في معظم المرافق ، مع وجود تفاوتات ملحوظة في بعض الأماكن لأن المدرسة في فترة صيانة لبعض الأماكن مثل الساحة والملاعب وبناء جناح كامل بالمدرسة مما كان له الأثر في محدودية الصفوف وضيق الأماكن بالمدرسة وعدم استخدام الساحة وغيرها وعزلها عن مبنى المدرسة."
  },
  {
    domainId: 4,
    indicator: "4.1.4",
    occurrence: 0,
    school: "تهيئ المدرسة أغلب مرافقها بالوسائط والوسائل التعليمية الملائمة، ويتجلى ذلك في توفير الشاشات التفاعلية وأجهزة البروجكتر وتفعيل منصة نور وإعداد جداول التعليم عن بُعد عند الحاجة، مما يُسهم في تحسين المستوى التحصيلي للطلبة",
    schoolShared: false,
    committee: "توفر المدرسة معظم الوسائط التعليمية الآمنة والحديثة في أغلب المرافق وتستخدم بفاعلية في العملية التعليمية مع وجود بعض الاحتياجات الجزئية في التحديث أو الصيانة مما أسهم في تحسين وتطوير وتهيئة بيئة العملية التعليمية للتعلم."
  },
  {
    domainId: 4,
    indicator: "4.2.1",
    occurrence: 0,
    school: "تفعل المدرسة دور أخصائي الأنشطة المدرسية والمعلمين في اكتشاف مواهب الطلبة وقدراتهم بصورة جيدة، مستعينة بمرافق المدرسة لأجل ذلك، مما أدى إلى تكوين تصور واضح عن مواهب أغلب الطلبة وقدراتهم",
    schoolShared: false,
    committee: "تفعل المدرسة بطريقة ملائمة  لأغلب أدوار مشرفي الأنشطة والأخصائيين والمعلمين، في اكتشاف قدرات الطلبة ومواهبهم بصورة فاعلة، مما أسهم بأثر إيجابيا في تحديد مواهب ا لطلبة وتنمية قدراتهم ومشاركتهم الفعالة في المسابقات والتميز."
  },
  {
    domainId: 4,
    indicator: "4.2.2",
    occurrence: 0,
    school: "تنفذ المدرسة برامج وأنشطة وفعاليات ومعارض تتيح عرض مواهب معظم الطلبة وقدراتهم داخل المدرسة بصورة جيدة، وتوظّف الغرفة متعددة الأغراض لإبرازها مما جعل مواهب الطلبة حاضرة ومرئية لزوار المدرسة",
    schoolShared: false,
    committee: "تقدم المدرسة جهوداً ملفتة لمعظم الطلبة لرعاية مواهبهم  وتنميتها، من خلال توفير الإمكانات و الموارد المتوفرة و تنظيمها  مما كان له الأثر في ابراز مواهبهم و  أعمالهم و مشاركاتهم للمجتمع المدرسي و المحلي  بالصورة الملائمة"
  },
  {
    domainId: 4,
    indicator: "4.3.1",
    occurrence: 0,
    school: "يمتلك معظم الطلبة وعيا جيدا بحقوق الطفل وبأهمية تعزيز ثقافتها وهو ما لاحظه ممثلو منظمة اليونيسف خلال زيارتهم للمدرسة.",
    schoolShared: false,
    committee: "تُظهر المدرسة ثقافة جيدة لتعزيز معظم  متطلبات حقوق الطفل وتوجد معرفة لدى أكثر  العاملين بمفاهيم الحماية و اللوائح والإرشادات الموجودة على جدران وممرات المدرسة وأنعكس ذلك إيجابا  في طريقة تعامل العاملين بالمدرسة وكان له أثر  في تعزيز الوعي بالحقوق."
  },
  {
    domainId: 4,
    indicator: "4.3.2",
    occurrence: 0,
    school: "يشعر معظم الطلبة بمستوى جيد من الرعاية والاهتمام النفسي والجسدي في المدرسة وهو ما تؤكده بيانات سجل جودة الأداء المدرسي وتقرير مشرف الإرشاد الاجتماعي واستمارة استطلاع آراء أولياء الأمور",
    schoolShared: false,
    committee: "تقدم المدرسة لمعظم الطلبة والمعلمين بيئة آمنة ورعاية نفسية وجسدية فعالة من خلال برامج وخدمات واضحة ومنظمة مما نتج عنه رضا مرتفع لدى الطلبة وتحسن ملحوظ في التفاعل الصفي."
  },
  {
    domainId: 4,
    indicator: "4.3.3",
    occurrence: 0,
    school: "يتلقى جميع الطلبة الذين يعانون من صعوبات التعلم دعما جيدا من جانب المدرسة، ويتجلى ذلك في بيانات سجل جودة الأداء المدرسي واستمارة الزيارة الإشرافية لمتابعة أداء الأخصائي الاجتماعي",
    schoolShared: false,
    committee: "يحظى جميع الطلبة و ذوي الاحتياجات الخاصة  برعاية متميزة  و  بصورة فعالة، فتساندهم في الانتقال ضمن السلم الدراسي، وتهيئهم لحياة ما بعد المدرسة مما نتج عنه التكيف الاجتماعي لدى الطلبة ذوي الاحتياجات الخاصة."
  },
  {
    domainId: 4,
    indicator: "4.3.4",
    occurrence: 0,
    school: "توفر المدرسة بيئة تعليمية داعمة تهيئ جميع الطلبة للمسارات الأكاديمية والمهنية بما يتوافق مع ميولهم ومتطلبات سوق العمل بمستوى جيد، ويتجلى ذلك من خلال الزيارات الإشرافية لأخصائي التوجيه المهني.",
    schoolShared: false,
    committee: "تهيئ المدرسة جميع  الطلبة لاختيار المسار التعليمي أو المهني أو التقني المتوافق مع قدراتهم وميولهم بشكل متميز  من خلال برامج ارشادية ومهنية شاملة لجميع الطلبة مما هيئ الطلبة لدخول التعليم العالي وسوق العمل بكفاءة."
  },
  {
    domainId: 4,
    indicator: "4.3.5",
    occurrence: 0,
    school: "تولي المدرسة اهتماما جيدا بفهم مراحل نمو الطلبة ومتطلباتها وتهيئتهم للانتقال بين المراحل التعليمية، وتؤكد ذلك نتائج الاستبانة التي أجراها أخصائي التوجيه المهني على عينة من الطلبة وبيانات تقرير جودة الأداء المدرسي",
    schoolShared: false,
    committee: "تمكن المدرسة جميع المعلمين من التعامل مع مراحل نمو الطلبة وحاجة طلبة الصفوف الانتقالية لبرامج تهيئة ونماء وتكيف بصورة متميزة. مما أسهم في مساندة الطلبة وتقدمهم الشخصي عند انتقالهم من مرحلة تعليمية إلى أخرى. وتلقيهم معاملة تناسب مراحلهم العمرية."
  },
  {
    domainId: 4,
    indicator: "4.4.1",
    occurrence: 0,
    school: "تسهم المدرسة بصورة ملائمة في توجيه أغلب الطلبة نحو ثقافة البحث العلمي وأخلاقياته، ويتجلى ذلك في مشاركتهم في المسابقات الوزارية كأولمبياد العلوم وأقرأ للناشئة وتلخيص الكتب. في المقابل، لا يزال بعض الطلبة يفتقر إلى مهارات كتابة البحوث العلمية والوعي بالملكية الفكرية",
    schoolShared: false,
    committee: "تسهم المدرسة بصورة ملائمة في تعزيز ثقافة البحث العلمي وأخلاقياته لدى أغلب الطلبة، من خلال مشاركتهم في المسابقات الوزارية، كأولمبياد العلوم ومسابقة «أقرأ للناشئة» وتلخيص الكتب، مع حاجة بعض الطلبة إلى تنمية مهارات إعداد البحوث والوعي بالملكية الفكرية."
  },
  {
    domainId: 4,
    indicator: "4.4.2",
    occurrence: 0,
    school: "تبرز المدرسة الإنتاج البحثي لأغلب الطلبة وتقدره بمستوى ملائم من خلال عرض إنجازاتهم أمام مجلس أولياء الأمور وعبر منصات التواصل الاجتماعي، غير أن عدد البحوث المعروضة ونسبة مشاركة الطلبة في إعدادها تبقيان محدودتين",
    schoolShared: false,
    committee: "تُظهر المدرسة اهتماماً ملائماً بإبراز الإنتاج البحثي للطلبة وتقديره، من خلال عرض إنجازاتهم أمام مجلس أولياء الأمور وعبر منصات التواصل الاجتماعي، مع محدودية عدد البحوث المعروضة ومشاركة الطلبة في إعدادها."
  },
  {
    domainId: 5,
    indicator: "5.1.1",
    occurrence: 0,
    school: "تشرك قيادة المدرسة معظم أفراد المجتمع المدرسي في بناء الرؤية والرسالة من خلال لقاءات رسمية لتبادل الآراء والأفكار، مما أسهم في رفع دافعية العاملين لتحقيق أهداف الخطط المدرسية. في المقابل، تبقى مشاركة أولياء الأمور في بناء الرؤية محدودة",
    schoolShared: false,
    committee: "تشارك القيادة المدرسية معظم أفراد المجتمع المدرسي (طلبة ، معلمين ، أولياء الأمور) في تطوير رؤية و رسالة المدرسة بصورة فاعلة ، مما كان له الأثر في تعزيز الانتماء للمدرسة و تحقيق المشاركة الفعلية و المشاركة في الأنشطة الداعمة لرؤية و رسالة المدرسة"
  },
  {
    domainId: 5,
    indicator: "5.1.2",
    occurrence: 0,
    school: "يوظف فريق التقويم الذاتي نتائج التقويم بصورة مناسبة في تحديد أولويات التحسين ويتجلى ذلك في بناء الخطط المدرسية المختلفة الرامية إلى رفع كفاءة المدرسة، بما ينعكس بشكل ملائم على تعلم الطلبة ونموهم الشخصي",
    schoolShared: false,
    committee: "تطبيق القيادة المدرسية جميع عمليات التقويم الذاتي و تشخيص الأداء و توظيف نتائجة لتحديد أولويات التطوير و بناء الخطط و رفع كفاءة المدرسة بصورة متميزة ، مما كان له الأثر في تطبيق الأدوات و اعداد التقرير و تعلم الطلبة و نموهم الشخصي"
  },
  {
    domainId: 5,
    indicator: "5.1.3",
    occurrence: 0,
    school: "تفعل قيادة المدرسة المجالس واللجان المدرسية بصورة ملائمة، ويتجلى ذلك في استكمال بيانات تلك اللجان ومناقشة الآراء والمقترحات لدعم التحسين المستمر، مما عزز حس المسؤولية لدى أفراد المجتمع المدرسي، غير أن عدد اجتماعات اللجان جاء محدودا",
    schoolShared: false,
    committee: "تفعل القيادة المدرسية معظم فرق العمل للاستفادة من ارائهم و مقترحاتهم لدعم عمليات التحسين بصورة جيدة ، مما كان له الأثر في مشاركتهم في رفع كفاءة أداء المدرسة"
  },
  {
    domainId: 5,
    indicator: "5.1.4",
    occurrence: 0,
    school: "تفعل إدارة المدرسة أساليب تحفيزية ملائمة للطلبة والعاملين، ويظهر ذلك في تقدير إنجازاتهم ومكافأتهم على جهودهم، مما أسهم في تحسن العطاء والإنجاز والانضباط السلوكي",
    schoolShared: false,
    committee: ". تضع قيادة المدرسة توقعات فاعلة تجاه  معظم الطلبة والعاملين فيها، وتفعل أساليب تحفيزية جيدة وفق المتوقع منها؛ الأمر الذي يظهر أثره في التزام أكثر العاملين بالمستويات المهنية، وفي المستويات الملفته في تحصيل معظم الطلبة وفي نموهم الشخصي، وفي انتظامهم وانضباطهم."
  },
  {
    domainId: 5,
    indicator: "5.2.1",
    occurrence: 0,
    school: "تلم قيادة المدرسة بصورة جيدة بالمناهج وطرائق التدريس المناسبة لتحقيق أهداف المناهج وكفاياتها، ويتجلى ذلك في تقديم أوراق عمل حول أساليب التدريس وأثرها على تعلم الطلبة، مما دفع المعلمين إلى تنويع استراتيجياتهم التدريسية",
    schoolShared: false,
    committee: "تلم قيادة المدرسة بمعظم الكفايات الأساسية للمناهج التعليمية، وبالطرائق والأساليب التدريسية الجيدة لتحقيقها؛ مما كان له الأثر  في اكتساب الطلبة أغلب كفايات المناهج، وفي استخدام المعلمين أساليب تدريس مناسبة."
  },
  {
    domainId: 5,
    indicator: "5.2.2",
    occurrence: 0,
    school: "تتبنى قيادة المدرسة أساليب إشرافية متنوعة بصورة ملائمة لمتابعة أداء المعلمين وإنجاز الطلبة على اختلاف مستوياتهم، ويظهر ذلك في تنفيذ جملة من الزيارات الإشرافية خلال الفصل الدراسي، مما ساهم في تحسن مستوى الأداء الدراسي",
    schoolShared: false,
    committee: "تتبنى قيادة المدرسة منهجية إشرافية في متابعة عمليتي التعليم والتعلم، بأساليب متنوعة في متابعة  أداء أكثر   الطلبة على اختلاف مستوياتهم وتمايزهم، وتحسين أساليب التدريس والتقويم لدى جميع المعلمين  بصورة فاعلة ؛مما كان له الأثر في تلقي معظم الطلبة تعليم  يناسبهم."
  },
  {
    domainId: 5,
    indicator: "5.2.3",
    occurrence: 0,
    school: "تنفذ قيادة المدرسة برنامج الانماء المهني بصورة ملائمة، ويتجسد ذلك في تقديم أوراق وورش عمل متنوعة وموثّقة على مستوى المدرسة أسهمت في تجويد التدريس ورفع مستوى أداء الطلبة",
    schoolShared: false,
    committee: ". تطبق قيادة المدرسة نظامًا إشرافيًا يمكّن من تشخيص الاحتياجات التدريبية لجميع المعلمين وتلبيتها بصورة فعالة ، مما كان له الأثر  في المستوى الملائم لأدائهم، وفي نمو أغلب الطلبة دراسيًًّا وشخصيًًّا"
  },
  {
    domainId: 5,
    indicator: "5.2.4",
    occurrence: 0,
    school: "تتبع قيادة المدرسة أساليب جيدة للاستفادة من آراء الطلبة ومقترحاتهم لتجويد عمليات التعليم والتعلم، ويتجلى ذلك في اللقاءات داخل الصفوف وتعريف الطلبة بنتائج تقرير جودة الأداء المدرسي، مما انعكس على تحسن نسب اتقانهم في المواد الدراسية",
    schoolShared: false,
    committee: ". تتبع قيادة المدرسة أغلب الطرائق والأساليب المناسبة لإشراك الطلبة في تجويد التعليم؛ فتستفيد من آرائهم ومقترحاتهم لتجويد عمليات التعليم والتعلم ورفع مستوى أدائهم؛ وظهر أثر ذلك في التحسن المستمر للمستوى التحصيلي لأغلب الطلبة."
  },
  {
    domainId: 5,
    indicator: "5.2.5",
    occurrence: 0,
    school: "تفعل قيادة المدرسة مجتمعات التعلم المهنية بصورة ملائمة، ويتجلى ذلك في عقد لقاءات يتبادل فيها المعلمون الخبرات في ممارسات التدريس ومعالجة التحديات، مما أسهم في معالجة أغلب الملاحظات التي تعترض تعلم الطلبة ونموهم الشخصي",
    schoolShared: false,
    committee: ". تفعل قيادة المدرسة معظم مجتمعات التعلم المهنية بشكل جيد، فيتبادل فيها العاملون الخبرات في ممارسات التدريس ومعالجة الصعوبات والتحديات التي تواجههم؛ مما كان له الأثر  في معالجة أغلب الصعوبات التي تعترض تعلم الطلبة ونموهم الشخصي."
  },
  {
    domainId: 5,
    indicator: "5.3.1",
    occurrence: 0,
    school: "تدير قيادة المدرسة الموارد المالية وتنفقها على الجوانب الداعمة لتعلم جميع الطلبة بمستوى ملائم، ويتجلى ذلك في توفير اللوازم المدرسية وإجراء الصيانات اللازمة مما انعكس على جودة بيئة التعلم",
    schoolShared: false,
    committee: "تنفق قيادة المدرسة أكثر  الموارد المالية فيما يخدم الجوانب التعليمية بشكل فاعلة، وتوثق جميع المصروفات بما يتماشى مع الأنظمة المتبعة؛ مما كان له الأثر  في توفر الموارد المادية اللازمة لتحسين تعلم جميع الطلبة."
  },
  {
    domainId: 5,
    indicator: "5.3.2",
    occurrence: 0,
    school: "تهيئ إدارة المدرسة المرافق بما يخدم تعلم جميع الطلبة بمن فيهم ذوو الاحتياجات التعليمية بمستوى ملائم، ويتجلى ذلك من الملاحظة المباشرة لتفعيل جميع المرافق التعليمية، مما أفضى إلى بيئة تعليمية متكاملة المرافق.",
    schoolShared: false,
    committee: "تستخدم قيادة المدرسة معظم مرافق المدرسة وتجهيزاتها لتحقيق الأهداف التعليمية، وتلبية احتياجات أكثر  الطلبة بصورة ملفته ، ، بما في ذلك ذوو الاحتياجات الخاصة وذوو الإعاقة؛ مما كان له الأثر في استفادة الطلبة من أغلب مرافق المدرسة في تعلمهم."
  },
  {
    domainId: 5,
    indicator: "5.3.3",
    occurrence: 0,
    school: "تشرف قيادة المدرسة على سير الأعمال التعليمية واستثمار الوقت بصورة ملائمة ويظهر ذلك من خلال استمارات المتابعة وجدول الزيارات الإشرافية وتفعيل السجلات الإدارية، مما أسهم في تحقيق الانضباط وسلاسة سير العمل في بيئة آمنة.",
    schoolShared: false,
    committee: ". تنظم قيادة المدرسة الغالبية العظمى من الجوانب الإدارية للعمل المدرسي بصورة متميزة ، بتحديد معظم المسؤوليات، والإشراف على سير الأعمال، واستثمار أكثر  الوقت في متابعة جوانب التعليم والتعلم؛ مما كان له الأثر  في المستوى المناسب لبيئة التعلم، وإنجاز الطلبة وسلوكهم."
  },
  {
    domainId: 5,
    indicator: "5.3.4",
    occurrence: 0,
    school: "توظف إدارة المدرسة نظام تطوير الأداء المدرسي بصورة ملائمة في تقييم أداء المعلمين والإداريين، واستخدام نتائج التقييم في تحديد الاحتياجات التدريبية وحثّ العاملين على الإنجاز بكفاءة، مما انعكس على تحسن بيئة العمل",
    schoolShared: false,
    committee: "تعمل قيادة المدرسة على إدارة الموارد البشرية لمعظم الموظفين بكفاءة ملفته  ، مما كان له الأثر  في رفع مستوى الكفاءة المهنية وتحسين الاداء"
  },
  {
    domainId: 5,
    indicator: "5.4.1",
    occurrence: 0,
    school: "تعتمد قيادة المدرسة نظام تواصل ملائم مع أولياء الأمور عبر الرسائل النصية والإخطارات الرسمية، مما أسهم في تعزيز العلاقة بين البيت والمدرسة بدليل مشاركتهم الملحوظة في أنشطة المدرسة وفعالياتها",
    schoolShared: false,
    committee: ". تشرك قيادة المدرسة أكثر أولياء الأمور في الحياة المدرسية بصورة فاعلة ، وتتواصل معهم تواصلا مناسبا بوسائل متنوعة لدعم البرامج المدرسية المختلفة؛ الأمر الذي يسهم إسهاما ملائما في تحسين تعلم الطلبة."
  },
  {
    domainId: 5,
    indicator: "5.4.2",
    occurrence: 0,
    school: "تستهدف قيادة المدرسة أولياء الأمور لتمكينهم من دعم تعلم أبنائهم بصورة ملفتة ويتجلى ذلك في استثمار اللقاءات المفتوحة والفردية للتعريف بمنصة نور ومسارات التوجيه المهني، مما أسهم في تعديل أسلوب دعم أغلب أولياء الأمور لأبنائهم",
    schoolShared: false,
    committee: "تقدم قيادة المدرسة لأغلب  أولياء الأمور بيانات حول مستويات أبنائهم وتقدمهم الدراسي في لقاء أولياء الأمور و الزيارات اليومية ، وتنفذ برامج توعوية مناسبة حول البرامج والمنصات التعليمية المعتمدة فيها؛ مما كان له الأثر في تعزيز  دور أولياء الأمور في تحسين أغلب مستويات أبنائهم."
  },
  {
    domainId: 5,
    indicator: "5.4.3",
    occurrence: 0,
    school: "تتواصل قيادة المدرسة بمستوى جيد مع مؤسسات المجتمع لبناء شراكات داعمة للحياة المدرسية، ويتجلى ذلك في التعاون مع مكتب السيد المحافظ وشركة عُمانتل والشركة العُمانية للغاز الطبيعي المسال وعدد من القطاع الخاص لتوفير شاشات ذكية ومعشب صناعي لملعب كرة القدم وتركيب البيت المحمي ودعم جائزة حمزة للإجادة مما أسهم في توفير التعليم الرقمي وبيئة تعلم آمنة.",
    schoolShared: false,
    committee: "تعزز قيادة المدرسة الشراكة مع الغالبية العظمى من مؤسسات المجتمع بشكل متميز، فلديها تصور واضح لموارد المجتمع المحلي وكيفية الاستفادة منها؛ مما كان له الأثر في ان  المجتمع المحلي يسهم بفاعلية في الارتقاء بالحياة المدرسية ودعم نواتج التعلم."
  },
  {
    domainId: 5,
    indicator: "5.5.1",
    occurrence: 0,
    school: "تطبق إدارة المدرسة نظام المساءلة الإدارية على العاملين وفق العبارات التقييمية الوظيفي بصورة ملائمة، وهو ما تؤكده السجلات الإدارية، مما حسّن نسبة الانتظام والانضباط في سير العمل",
    schoolShared: false,
    committee: "تطبق قيادة المدرسة معظم عمليات المساءلة الإدارية الموثقة بشكل جيد على العاملين بالمدرسة وفقاً للوصف الوظيفي، وبما يراعي مبادئ الشفافية والعدالة والمسؤولية والنزاهة؛ مما كان له الأثر في ان العاملين في المدرسة يؤدون مسؤولياتهم بشكل مناسب بما يخدم تعلم الطلبة ونموهم."
  },
  {
    domainId: 5,
    indicator: "5.5.2",
    occurrence: 0,
    school: "تتابع إدارة المدرسة أعمال المجالس واللجان المدرسية بصورة ملائمة، ويتجلى ذلك في استكمال بيانات السجلات المدرسية الإلكترونية، مما أسهم في تحقيق أهداف الخطة المدرسية بمستوى ملائم",
    schoolShared: false,
    committee: ". تطبق قيادة المدرسة الغالبية العظمى من  الأنظمة واللوائح المنظمة لعمليات المدرسة، وتراقب العمل وفق هذه اللوائح والأنظمة، وتضمن التزام الطلبة بها. بصورة فعالة  مما كان له الأثر في الكفاءة العالية التي تدير بها المدرسة عملياتها التنظيمية."
  },
  {
    domainId: 5,
    indicator: "5.5.3",
    occurrence: 0,
    school: "تُشارك قيادة المدرسة البيانات مع المجتمع المدرسي والجهات ذات الاختصاص بصورة ملائمة، وتشمل البيانات المُشاركة إجراءات خدمات العاملين وإحصائيات التحصيل وحقوق الموظفين وواجباتهم والعهدة المدرسية، مما يعزز الثقة بين العاملين والقيادة المدرسية",
    schoolShared: false,
    committee: ". توفر قيادة المدرسة جميع البيانات الدقيقة والموضوعية بشفافية فعالة ، وتشاركها الغالبية العظمى من  المجتمع المدرسي وطالبيها من المختصين؛ مما كان له الأثر في ان  المجتمع المدرسي على دراية ملائمة بمستوى إنجاز الطلبة، ومستوى عمليات المدرسة؛ الأمر الذي يسهم إسهاما مناسبا في تجويد التعليم والتعلم."
  }
];

// src/platform/library-final-data.ts
var FINAL_LIBRARY_GZIP_B64 = {
  1: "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",
  2: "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",
  3: "H4sIAAAAAAACA+193W4jSXbmqwh13RhgWpKB9YPsjeGLWXhgDDCwgVnfLBZ7oR9KbLaBQT9CWVaLxSKLTalUataTUG+zcU5EZEZk" + "RmRGkhkZfwfGeKYkkRl5vvMf5+f/fvjrX/7X3/70t//zP//8t//9l3//tw//+D9+kD/68I//9E8fzv/wxz/88cMPP/7w4U//8i9/" + "+Q/2J3/664cfPrwvDt8O+7PDw/vN4fNhd3Z4er99nx328P/fF+93Z4cvh7fD29lhe9i9zw8v7/fvs7P3+fvV+7X42/e79/vDmn3P" + "p+rDhxX7/1v4wfLwyj61Y//z/erwBF97+HT4T/iCxeF39jn2wN/YZ27Yr98X8Pk79tlr+B78ssMb+8/TYcm+iB/mgf3BV3Yg/iw4" + "1OGFnY19H/vliv1qdVidscfcnbEv37IvvYenzdhxns7YI9dwAvhDfD/9EexvVuz9bvE/T+8/n7FHbd7n8i3v2R/t2H9W8i1f2Enx" + "GYdPf/jwzz/0URjp8rt4qBcK459sO+m7wldYwtPYQ9nn5PsISrLPzQ/f2H82Z4JkjAjrw/P7fYNW8G3vN0BL/j2fNDLv+XtpAML7" + "/gQ/uwEy85+ZKHt4wN++wOs26fqvf/63P//tT//x53+JjnHzI6x/fi1JI0RLYPapr/AejHs+GVhRPG/+fv1+xX/9yj82VxkOT9jL" + "dBrdt+xgMxvd5ZM5mukwK6lXYlJBy3//21/+9S8Tu1j9DgARkjypmKmaibVvUzcG7z8L4Y8ijMqBTc8bYSpqNNRnHMvv7P8vkVhA" + "OTdys8/3Upr98QMciP3iSqOO4hLMGG2XjFh9TsGePfuqyczsk0jGe0YU9r/Yj9nXLs/4qYAn8MN3KAtvygmMPMsOsjXybJv92wx8" + "bsu1cOJ69KlmeNRf2W+62BhEdacZLfxxbc/Y91wBHeF7zuCvuN2pSKGRDIR/f9iObazOdb+UfQvS8HgmPZKgDhwZLUFRVs4OG/bv" + "NbzYI/+OR6Y4btjfznrdmSgRuYPXYz9KTUeY0ajcRXTEluxFGszzfp+qXBzneJhoPdgRsdAabCiw+x5+9sDdXkESAROQpXL1OeHY" + "A6NEIGVVn6dmckCENFMkKJShmXaYZFu4oiC/HiBeiGcL0rPj1hyD7wJ/uGEkWkiMbiCnxz6HemXO0JEPYz/ZsH8u8J0rotSsb7cr" + "Dezw0F8wAGJx0gvjh1uhxRTyAVNUag85BOQEtduKvQoA+Rs/ARKYc4mQO6HmVgjvogXLlr0qfA17nZc6Q8Ph0qDR3rBkjDCRJS0N" + "RsjwLU/iOCBD7K8w1XDbiJ5RwrccT+busZf4mX2PIoLsGEzF8HdkASgD51bCupTCt6xQ0mkIGK5ROWwlAWcosi+9YUjOcLGTg2L6" + "hsLDvniFVNkriox92Qs30Bw+fE0e3rdUOv/AHNXxLSGXMnK6gtygVlxXbtvq8J0dCl9uh0/fy0htBTm7BoW/gv8DzyG4poGL7FkP" + "bnpGIRxu4gczGbL9BpAt2Cu/8bwhKkf2a5S8O3z0R/Tp2T/QuZ8z1Xjfpwff/w6G9f2XYa45WF/GKz3YVFlnR6B8uR2Vd8cffsW+" + "5lbCsMWr55UkMjD/N9VfrOKKQIqvBHzwFoWRQyF7RR0Jyw6/bqEoiWc8x47HnuwjwV2KEqAaLcoi7UaBb2lIeQh/ySKliRQJV1Ix" + "FFmrJEImcgCPw0+/JJkmlpoaKr2KbImC2VGE45yCqC48dSTahVfIwVHHt760XMakTzZ0zRiT8Z03EoyiU9qpwTTAnI+lv0hCgpF+" + "mhxAakC4hyS+gCCtdLRopJrSzBiSDEp3CJ3oMss6JCKGtUPSiQMX3yxKEKfxpojc0kqE1URR4hAiJRjSWKcOQsrRROq09+WuEvEz" + "zvYR3QNfkWcFR5rX3zoEVamwFQSq6iZI6PaaYAlboJ03FmndCBH1I7yLSAKUARdEuSSachOWPK6JckMlu5uizNRZZiW4WQtTDo3c" + "JExp1rnhbKeeKYWF9gGH1XGJAFNI/J8fGpnUtOcHTGL1JYkAECQRQIadyt8Il8TuiLMDKIcrSgIl4vzMRXv4vdgvANK95e+6BS9/" + "+gUDjGXAZjtOdf+O/PhNPkkdyWuaGWva/aBNjP3GXvIKjvkKj25wjhwD279d4MKyZ/AaAihkJp/zdWsSuoyf5q/ssDSnWo4xwmTe" + "jcJa+kjqmtyDVhFctFZkiU4CV44O21dg4/qQDeYVY1RKtyG7qqlGL+srPJiA8XVdLE10I8phhFecW8AK7EatI7ZmC2BEpU9DxQJG" + "0Gtixb/FX346Q2jm8nD3ksGf8NGfhI9T07EHCiHTrgIyeQnkUTCMnuUlFI5AIUXNlCUQvnJWEyDRZyMK00dE/2PoHyTH4cujrW7P" + "HXVU6Lv0oE5tIGx6pCZJSBINAJODZIBZ8Z5b92pgMGs7KAcYOocbSSxS57Psi72sK6HMODglC5Mk/+iVDL5DQYIjtpgwb0R8V5T4" + "MuxZozJpTem4wmMcsZRx/j2BlK8JklSS7xlGKIXAkYSpN06ASCD7G76ymnBIoNDKk86KPjccch6EZ/OdE+2TNRF5kD+Ne0FL82DO" + "1x9perJFQJNYzt2MUDKXIfEMrfEkMylfgoTsJ/TsZBEssfpfhSCTTFa+RHSyyc4neIcSNLI/6eb90tQItYL3FAJzhwju/DTsyFd4" + "BcrY+qKkw8pg1HvXpCjDV63xoz/3d/m8ouE19kHBgZBT2IPgZyJlLSmpEX0FzT/mXk34mlv4qxl26ux4TvvbYQPE3KAQ1T097/dN" + "ODprf3vQCDAL2AZCYkLgWHEtX5EA8JpfJEDiuw8pD5MEMpHFgZLwhdWl5ujyTBaO9ufOrn0bN1n1Y626id5AbaK1fwNOvB7cXucN" + "QRrmOVsVlI0lJk/2mHLQEU0zea2x5mYv3VLpfShFMusqeaf2xw8//GgdXPXwfoND5NoX5zOk0FxW4M6QdbYN4ot8LMySYv9RWHOD" + "tMX3/Qw3c1imyz4BJ76D/7mHF6sv6NkxnrDeQJvSJZ+pzx5j37XqHM30hG4pIysmUnVowTp8VgwpP+iKj+J6YL+6w8FtqlnQcICq" + "iGt4zn0LgttalvZilNMdJIXnktyYikbZvGZ/0Q8S+7Pd+y9cKPcgh1ZdZsFGkawWRCjoIq+9HIZZnYIH11+QwRlCTOxvOwFcoXgt" + "pHmuKGym75Wcr/fER2dJSBcNEVrDx2zZd9Clu3pamc4XT3ivNOfatQlaI5WyYV/z2iFYSlm7FMKlC5Rz+dcN67XsAwsxqvSoipN2" + "16JJ2RVW10TQ387eZc8O/FKRbS10MTs2zlqT9kCiqoxSaxsnAsxLAQtQ+QtS5fArTwEILJgNYSd7RmrUvoQTHh0qLzM8PCUF9ozu" + "z4C2OEpDlc65lcQ/fIIrTMCL+1ngMd0zis4IqGnrJf1DtuUDau26zsVZ02FR3Js59w0cIL61eA5kkQil0wr2ppKhDrWXAzo+WoE5" + "sfH1Gc4w15d3cc5lYyeYt1cs4DJPMS8XDo9b6Eb23kqAY9LEnH+F1pcKGpPgiCU4uHNDIrbXwQvsYPtWZUkCoSfk8nbMcpcUX5ej" + "U+mwDrOTuOiM7wAEFiKC6hhfzavhyRaSEEUH/gUJ3/mqyxoNTby5Anhsfu44efIQio4a8pSCQzIxaCGATLRZyws23RfasWITIOYM" + "bFxyxyn1TI5eZ5XDTbZWHZLJvWnJKKV4aWrCK+1rbne80svREVoR1fLoYCR7ke2OQMQXpcVhEXGEWhoWeTnWyV5ql2P3CaKIKqaa" + "oxrzvtZO+W4ufaTicA/8+GxZ45HLrZwJsrSuUgPk3CYRnFxRSN1XyxudhIqoNFhSvjadXoMFkp0iQMoqeZD0TWrSZTrZwJBfBrQI" + "NFIo0DlvDJ3gMyHE0w7fq1E3lu0atiEhp80EcZovAcg1dJW+lNQ8WuI39jXNmSBiCoY2P1qd/6AcuH1hxo9oGQhyq1AIx8+Id1AH" + "OBtQUEZ/SBSyGP3hiBGf3/IFh+3MDCNAlAEgyvgPHP7RGuqiYiVHfBgngBjGwdjHfpzr9VLoKmJVh5vcJNEZH2RDpmWCm5xOxc4H" + "5gxvzx7ZqWc4rKcaNImkW7NjEloT+2rs6SsIlkC4lkCPOtZacoB1oqlGBHhjjbpgK99whmzxUiSOIRaeN2Kieqqr9r2MxlsYfsVD" + "4xfFL8FYVJtBZk/WkTRO57STWAYAdNL0xQblc13NLVsdvoPRhBfe4dOrOY4rdZJj00b3ACoKVhwBPeaqnfsHI4d7R4uk562VY7sz" + "BM8opd8kSwmBNbGPUhpqvlxLkrGU0CIh8wqb9+YYkrbU/XuSwOFQhtzmHCjirkNhF9zGvVGrr4yOv2Yuzp9MHbABWUqSseRkzFOr" + "wTTuSEE4pR2lFaQDM/H0y0EsyKKysfPCqcM1wJHP5UpbFvg6YhZ17WghGf1CIfPkI04bhxWK3WjachpDVihK2RWGEI5+nH/Smf5R" + "nKianwTzLZMYj1zRyYK/qSZwnO7XmEdBWls80iiNDHDfRvj4wSfdNAohl2YJUOm4ZRDkFQ5hDm6keT6lFcJol/iFyWCGFbiU0Rqg" + "KGPvycgHlAH32mnd25DcpFMvVyRWidXzEEbJBlqFgJVq3VWJYGXVV2Ee5GsFMM4R2EWMFMkCqdL8wfxhyiQ5QUDF1StRGjpJR1T5" + "w5OHf549Tml2Q5gnZ3fN06Ryw3DVMIkDVEbSPHGQwrt1k4ZJ5aAVfUNDobjkVt1CyCXTtFAmbpm1KRCISVaUXbQWGkgKgmbY8hfc" + "grs77WYJoT1c9xUwPgPnwXFtwZ7R6rmxWmIP387bMhZ84YltfQGoVmBuuYFg0ViU94196Mq2ZwJIdwc7JsQf10+4a6yauLCvmmDP" + "v8U9e/ZukcT2TdT46bJnxo9TWB4UfMDP1sUgn1prouwbQsCubS1bJziDOG6duNDbfepaW0ehSqHy1iZyIbtKBGMwf4SJyAI8oAd2" + "GNhOcqVvc5OvdfjK1745odcndrmC5t3BlDFbIyKUe5D4YwFRoGD91aY1fG3sREmGq+RFu308pLgRXtPg5esOjABLRjVObNk4eH2W" + "jYSse/9lnSHBX+JqvzdOgjrliH72Gh1VsXCuonAPSMMisiiXMldAhRg1RTh5xSlJq5UTVmF9+Wmlq89UZQJUkDoOT06GzAa7ylrE" + "G4VDmjEC7diEvjx7DPfTBNeocCWdm5LL1fvT+YRVBMFy8nAdY74muqb27DwSdL4vp8fVk8ZBNVlensVU6OMfw6yu0OKZpjeawTN2" + "M+eT2Q86X290E2cCK/1MfvjKb59qsECU0kgPFw9TetGZsbUvi4R+5P1+XhFMOsEfYrrDRP5FBuhkd6dZsvykdJNpbI6gVH1SDkaO" + "t5jRdSuR5FE6+MVNEEu5NUulfCAvjMI6jYSVd6xSuky5bDdp4srelh1jWh244eeoezVV9VeduLNbcwts9MjZi/1Y78t7tbb+tRv8" + "NvwkXwV8esun/rWyMRM6/Rqtn3Vjp9IC2gSss9z0DjHfJRSi2UFL33hdOhcH98gXATdVdoogSzJlRbDllMC/dC5C7UMzjVgthCz6" + "BlCJBPhlOY7H5LGAfR3puCCtuDdLzskAjAAhwie0D1Ky9KThbhQqO2l7FRpo1SyxPrEiJyICJ4Jcen9jg71pRgItgYLfS9fLzOKC" + "rfH9xE11JwwlxtvWHD91tClkg2ugzj/88GM7Ww8p7F/gqA+MfJ+VpyupeaCXomsr8sk5nqJ3HOz5BlPOYNcre17lrX8D/uI/M/4h" + "P/WitvboGrB/PPO0toIGUG5f3aYYk/NAHf7H94f/xkd+bI3Nw46OR3Z+OMWz8qYr6zu1Evc7dph9hUadlNfMFLpbG3b+BftnPyrv" + "N+w/v/BZj3tQodZJilX17gwOMSr9Zyhpe6ViXcIhpLOJCghbbR6MFyZoweE7m8MPhx7uVifuI9yvIUnwTBxZCSf7/7oEvaD4SDxs" + "DNLEqJUefOL60yo4RqIZxFUouI9oKa1CdgufN7Jjh2QE7PxhErRnlHmp5GwttCd7tzkqvnVDRuqi9LZjQBC4LehCun3BFz38ys26" + "oC4zYOxkz6hZa8/MkcLdeihmCnu/TN8zmj4DkuJQraGuYEdW+IfsB9w+oDMFH2D/XLStQQOEPZ+MbWfy5rlrq9Cm/KqWGh05tLdm" + "+jdUdWBWJ/IfQ34PMcS4qoaTuUPRlErmF8Wn5M4mKqQV+lh47tqVGeC/5EFvn6X2xN8Zm9PEgZi0Yto7JhjvXvX48T1AOBEb43AL" + "YuagdohwjJ/tGVUFEZW7UthTMbl7SidO8o8fsvpxcPIg91TNTT4UDZE+JhPLHz1zV/99WZnmEdWEXPyW1ZPSSZrKvupmiLnzU/FE" + "cYeOYb86xtm+xqRjUk0DJ031EDV3Pu7/moVBMV7/abfg2eXSzAjEdT3ojkB6N+BEf6/X3zp54735cydxxBdS+RE74tsoInZ85jMD" + "FFJPkpkAifFqMIBNJdrHYGzHVPsRXwCG9Bm9+DM50DqRzCTRPWajGvFloLvSia6yg0gcrqyj2esW2UVI9q5iwiTPMhEf39VISMXu" + "x5tMmMQJVRXkQvMkHXci9yT1BOeNbuOmR/dw+M7p2T3OpPtOaWA7L/vHHTT4r9CTlRNPVY/1tnX73Rypa244Vpq7LW3gRzV9vyC+" + "28qkdnZ/d5JfafaWpE+i2bs1ot9Gf9GY3deGr00ZkJTTaC5GPaxaDdythvpzvXjDC4eP39Qa0+Z2Oc+FnQ+uVHDXIhMl1Gsf6wEh" + "+P5rdsxPRP8T/Ub28BX8GfD1Esad1E9Z8mBLn4miDuiAZ6xRAreSCjMM0V7KA8bzOlMSjDA5hXpekRZEMJJt36/PhJS9KA4U5gW0" + "aTidLlHusPge2FamXAh/MWQUTIJxmmB4LNkhkx4tRCRDIwI06XXlBgFC68Ij78N3sEHwyjt8ejV5cqXOnmy6IllAFHYlZQhc9rUS" + "dUAl3CCHImPJLMFJLJ4kDNxjSlJZ4cNJ0llRoxPUT84SG3LEJsZmgJOc2KVKlhiMXt4dxrDIMmT3+DHQPJwwkUoAlZUnIllct+QJ" + "TWJXLgRCvK5wnthkltfPEqSJShvJSUsFMfLcumCKoCBgGkiqFpyjQBlauU1RDQFxPBATuwE5IZJLNiYnTMhwxILE+AHMRKE+gRDb" + "hUpOkATZ8E0iUmgMHz1QA2LCPLL50SMy4Doy3UIX26zkrh7TwuvAPVn6RJDIqFCCKB5NjXB+UMReEUwUj8Qtyg+I6EsaiOSxFDDk" + "h0QGnaIESnQ1JNlBkkP9gXlMvxWSwvoMpzHeuVA92SvUhOAYkGLNJJCOGo5sg2mieoiG2jwxyOVmgfCIKdDOBY0s7nqqXSSuc11L" + "66IhEEJcAREGRd9EZANGWrcRRPaYHKVs0MgrAR43LO5ppsxKLrMUnewuKpS9WI7Q+N6gUkT1a/wYFDHYLX4YCon1iPQhmlDJEkR3" + "Z5o6Ckln/RLXQum0lhLZo7t2SBuENNtHCYE4sxcXrX2LeEf6C0o7E9gtf9steHeWBkVtNaERM9veyNN2Ms5rVNtwyjN3bl+EGbHo" + "Rtp2X4rUTLUA84p907WlHpRhiJ4Z15OcCOp+xm/sp1dDVmFe2FdhwlNwjanbjKcI9mEyOQefyHEtqaDVln3lFTwFHmnbj/mAT57V" + "OMEvBm0r3VSs7bA880Lv51UVjaO8hChRrskfIMyw2BQpEIcNY+cFyNUDOwxiri9cl+9++Mol2hEPByEJB0PI/SdKsI1fjKUsb9xo" + "1rYcDRpEOJ/EXvCadoUB4CvQk05V41vlOnB+DJANMP61H701m/EUQRigjLyHHl7REHVnrhYiWBXaUdB4bpzwZSc4Jn3ykRYU499P" + "eDYW8rZ0gO8U5u40qGQYfVUeSBh0tRSIft81b+p7ujD1aSjyBiRpGy6gGRh6FyIi05ruHKGYtNzGq5xUyd3jlJjvVG8khtyzW5Uj" + "CKNfexMIISMMUkknZaU8zlsZO8qQ5B9msGNk/yCXr6N5UZZhKkncW2SVMC8EiDRsRcpgxFS7MwUqUd9mxDPXw5PFSO8WI2hpv2ez" + "kcz9RTyTk/3IRYJJ29xVVdaQJJwqNIGUQBo35CTyk4Px/GmexEVfojDEtIDCJyDJpAgj7xTwZM9jTyEGtRBe44ycSB//DVJapM87" + "F5gT50d7W3TZbkBqpmDvELrd8Tm/gd0t0L4DfVN8s7rcra46YrddDUdn7JvB3v3c0eDyxJ7wigBc2Ttb9mpzlexqua22x/V0tTBN" + "xh6nd7KcwRlVoEC83m8OuyYknVVp/XiEGm9jAyFle3zpXCMoXzkXYBIwGZcDSg2GweO/4zWosHiNHgiV2FVY5niQ5ooOk4STIZda" + "XCLcUp48dN0aTF7Y6SrMhAFwjTwnOV3TqS4di3qcyDA0/O/SztrHIhAi0keZkT9lNTTEMMdJ/mycpYKyJZEVHpSKw0TDwY4G58c/" + "/PHDDz+2k+5gnT6jTCI//F7JmXqc5wqjShjrGVabwyvXxI/vN/CGYqxbnc+WvAY3cFfV6yKwu4o+eKu04wDM2Ze31QDqYu1CZA1z" + "zjoHSj0ybQFM8dygksiu82lc8+rmQxT5wp++olH5JBhvDkPZWqO99oYrh70cYNijzXpwYYd6huldD4ymnxWBNWLCEZCP1q9xasC6" + "qMp+WSH0fo//rPFhP2ggNAwEuPTAG1ipruqqUVOtqnwdfmWBp90Be7WZUANjByPDzrCjZ4VqT5pxFXUT3aTItAEDEjRxagwTEXPD" + "7DA9wldxShmkqPGSlUxpJFuqOqGilKKwrlC9HbV2Vb3klqevxg7iY4yTBnXKM5J/wb88/MrdW8FxTCWysz1zka58LaKojaK6y7pn" + "lHs+E8y8b8oOGocXtHsgt0uuyjB0gA+wfy7aSsZI6g69Hxmp+QvPauquUGQXUmc/4HE/SjO/OBPV8vdwhaqWfcyR3mZ/lP1qD4as" + "0qdr4QowT2GO3tTaYgnb8QLR3UR3JTRWxmFy/Y3FBiu0JPxJ8hrbOOU9F/oK4wpiXAW/+4at3EDFDczG3LFve2ld+/tQwqlRkFd5" + "/F773NKJE7+fM0/3urL4TT3N3ukrL80gHp3GcSDSGmu0GlG7YvEfoGAL36cZp3jUBXWE6BaN6HaxpnVNEuAmePqmdSUIUdbP8BI3" + "6H8v+D9u9UHW1vCjCOchFzj8aWxf7H9MgiQaekcf+PG/OiHwW7KHLg6f4WDfGVEXWtZIiek5dWfiLSNxNyYO/VIi9nicG0pnl0lt" + "v3riePducj0RUWCXEvHSTaylROWRgo/AqrUkUpNqGJ+SfjIRJZLUu6rVh+HEcFtUQA6CiO7x9iJp4ob3cNMnX9T3FimTN+ZLi5Tp" + "Gpsna6Jl2PufpBOzRM67AK5s1Bc7iacQbZSO8EqniIKoXPGI9lJTr8kPfB+RbniRDuWStYPpkDi51HnZdC5dI0SbNC+cnkHUa7A7" + "iZC5MaJ0PhU2xZN6HHN23ug8hFkF9eEeDt95k629rb3dhig72w9feHvqyA2Hrb1d9qbDrwxMU9OhnK2ogvzG+1KVN9FoDAMcZtZ+" + "Upcez/Ou3ltJ6WR6b1tTSC39t6Lbetai11ENty/YUr0do+X2XL+sR1flpcpB9vP9FD0Ew7afjXzNqRvLDY7NWIMECGJ/B+UOB95h" + "v3s1T2OlTtRoDlsmCI6HoJ4jow0xgW9lPC/GO7woL4T+szYQwO6G54fF0Zkjy5gSOUGGnQgcyhkXhjuE+2M9yAdd0jU72Ceib09m" + "DlQ8zCM5qz0eOc5kKSXI7P5wbl+j1dnKs1TZWyK8hfCk0k3+4zTUJu09nMlHjP1JqQe9NCDuP2Wh0jiZRXLhg5F+WvaXKfRxMDi1" + "Bj1oBBXW1UwZiKS8TCI06ZhwviUBEdrbnMa7J1KTeh+aP/BaI5Q7g09PZ+JuipYCk3/YRllP5cYUL524Z/PU4rqpADB3oVmLEabJ" + "1wwRgRRvvYnoIe+5k6d+dDfb5VKU9PV0pCbVnFM6MQ9CJ3BDHSWhB0T2yd5Jp87hSaVUiNghMinmzq1jqT5pwjD93ElsxA+QNyyd" + "5AFjdiJ9njFPoaQlS5ltvUTC7B1/hQQRl9R08lUQCSvndIN0orNn03fRuez5GraE497qvrb+qLrO69XcHV3n31CR72F59zPXAMa9" + "v7AZ/IHFKbuuvn6lT922h7vuOx86E+DCuve5tS7defzCCVug1YkW39EutsJ6M8Fh5M81fFfjqZVYwJfcKuMAMKxkv3xhj/uIn0fr" + "u5eGeNYYcfGNHf/qzMZvCq81RkyoMyWalG/s+RJjL44gvDJvY18lDUHfbECpHD3ytEIgpK9uMbkCj96RC/KJ7P241BIIJ02BVLQO" + "+/C2OVdDswygskogtzc/XvqVmm2u5+jwcwD/K8vmLQOLbKQ/xgx7ongEXVqKP8TM8hufZfSGRmdX+/Go69cIJZ/HVROMaH5kzRWx" + "uscBtKVxdYCwypOBlDGqq4F0jVhv+WGPGjV3vEcSMxfnQmnvGVtPnrecoNijRWIl+/izbafg9tKp7dMH0QuC4g10IrjCH53ZifZB" + "3e9UyJ+4G54hmaNzx000jijSibBefDT/MHLSBx34QfydahbWeAUdZdAZUm17NZVE9UBRUIxRZ04+YIz0janYcBzX5LJd1qL73nco" + "GbuIFlbURStQkgJf/XNX9Qon08AFFtruE8MCC6aX2BOsFOcdTwo27CO/MebaNWnvFvXI1wzmw9iJnkGK5dLVovbBMIEqOhaIpMIl" + "AuSkTfUkG4OgSMdQExLDt3mRNAzDIK6cJRE8cNz7I24HbEYIYkWefamodDC/obS+CXWIvv0CiLyFmuo2G8Cfsz9+YV80f7/hr7mU" + "tpCXRFdv3bFU3LbCDgB/NqxPWwJZ6p+LenbBs7eolD5iMTZ7jmFUETyQ72r9bwiXKwOurlS7a7wVcOMXGYqw9+mjOKdMx0ZG8e0m" + "qtrp953zdj9aC4mFcUWjrYrdvAkUelmAdFx780Wgcx6u1G90z3tZPqNofNRwwYV2AjBN06zlwxpvUj35TkiC1BNiCSl8GraQQo7j" + "G/4Sj7HQtRHHxVzxaxcEIyzsEA9QeI+8sgTtt8O8DTLOI77Jk5jV2GIU6DjoYP2At66jLoDNgdojJNiO3kWaDf28x6zjbtMluneG" + "pievOCf6dtHXh7oY6nOkp24D64VUCJzWWnMi+LjLzYme5vSST4tWIGGnDilExsHuOiiJIwvNIQEgF6lXW9fhJ98Y8lyc4A0g7yvC" + "Sgx+8/YdevMVudN1akbe4zeue5Jy+BJPdSZI5qQW1Vv148JzMXjmnRhGAcyC9Hgu2LmQCHQwfcwIRJeuwPNe9WWZlfdGGaytnCs5" + "G1lG8W7N6Uzs+KsCcmyJEj119R0R2Yvw+wS9u1V1dPT2V07lJYqJiMghdUkohyRRHo82wjGWagbMOWtXsMmnRtOlboqhC1GbFEPk" + "GVGi6hRusbFjMmDaeYBRSy3QTpjU4VNDqRMvyXiCiO6xhoWI6ztEi+BuLyRRJzZoEdz45cfCEd7qJew2RHhDV1Cage7z/PsRdH0X" + "0kUm6nu0hYneJiWdpaAbvBCudJpUTybred7oruSUlHQU+7O4t2fuJR7e3Hpr6mzta8607gIepb21GlHDfglI3GOrMIyoYf+nN9CL" + "iKzR0So2mW2AR1rdr8p7dtJeidKte8sm7mxtTXmasrtVozyMLZh19LPi64ue1qqftUlutSYARiHU8unA6f6rzEMu7Rh//2EiJB+y" + "6sCr/zL6YsQMeX7k2o0C2HvaIYj+N7bnSvYUd2Dnh0XMS7GJ892TLaSH4tNDpfo3EWxhIXEIjwUZ5aORmGhe69i2WSRzHIk+QQ9w" + "AfkFonnoBEPiCCQbA+dA94xCgQjhCLpmnlRRuFwEET+8PprI/6lqJN2vb6cdwhHUHwpsEzIDJ1lXiXAQOISwCzkSPyO/leCJ+G4t" + "AXAGBBnJXbblJRve4gsSiufiAg9Z7T+ganSimt1iww2CJI6MOOEQ2W1oHoCQnQhG+0w8p3ixiGmzdDECkH9FBtE+wowTgRLuvtQ8" + "Vm5Y81k+7ThTy0GE1C8mIkic9qnY3wjJHK4EmIicTYYncZJH10ZZKj3J54jKzS7Q68gq1ULcHTayJ/oHD+J7J8hMUmmbu5NdOpWJ" + "s3N2CxOldD6WkwAgBZNhhxAxeYisaz023UrpACWRBU3FyA2OVN2akikfQL9nQu58vMo4AYmoK33a9G/y8pFaPpgIHqrulAxDBIFA" + "tZCji+pZV1uXR+aQxpWYuhzfkpg+XN4yKtqXmtYhEELlkYnywT36ZCEgl2dCW5tm9HrRXtIkFvkxYWRWArb3wfoo/J8jbcjCkxmW" + "ZPGAtmdDFuMKvj27gY1lURZ7zhtisJxkjdNG0qm5JKuxUOvOvjbrwrY2ixHlFjeEDhlr7W93Vg2E2wqtG4SB/fgLStraQBPT7jL2" + "pxu0pSt+AGlq1VVm3NLoq8y+sW+86lmoJd+wSX+1g68u9HMVCP/b2yvKR9PPJE2ApqHqZZ9CJq5RI24r22NctJoS/YOGYrO2gWCy" + "9cZ3r77hu+1q64sbE9doefjGxJpkTuQ/SvtEQvURW0GEWoFdiCA+17AA+B7OLjWranHxrF/54uHUiBxhu54v2gtXxFW/+K/bOY7V" + "Jyk0JgxIEopDweDfY7i3ba7f1YIuk2dvpHef1o+azCOU63h1Hqvb2AHx7KR3szEo+8l8yUzRSNa3zxMP71fqvuyvhKPPIiQkFScV" + "0k7F/lnQe8QEtC9/J0P+9ne57tMtEpcsDjhMdNMi7U72kW5klI8il+xN3Rsb9hPP40eb0cyW2Anlc0wYJJpUTui+KiOqpxPJGrtt" + "Y8xchuiA88nf8SUtoxvH4kmfp035tG0p0d7PjYildyr+fOS0LeWezWeedI8xI1YOv6eSGTMjEm+KMoIelIm0UR4YpBpSZYVCOleC" + "xmaIIcX4paSNCYi88/eX7UYIRk+gpgDhDs37brzGlFtTV0pfB4XpDuuMAQ0c93Nna4psW8CuCK1TZXArh4bCnrO9qfcHOKNqg9Ff" + "j/dbNBFwLMWX7xss22mnfh5Z5gKgiPNiqxTCx++gEhIRxc2XPbXjPbZ5itmnmWkhxR0FqRLLB3hwZt8nSIb3dEY3UR7oniDVibvJ" + "pBLhY7GgOu3rG0Y73clunqJZKIANl8rJHIYIC3cuXWuk+ogeudKJrKzh/MMPP7Yzlxv2/c+gw25wOo85W6kMQ7mVyclKzS3l0T5z" + "2dkdvjMKrpo5SvY2cM9xg3cY2uAodoJV14wW9tklj9paA2se6/M8cmkSADeeyM/xAMqY6wyRtWa8qU2wgxPw2SxfEIq306gL6dDD" + "7yhyICYG6qLdAG3WfDV2BCaWTVLX6fU1KKueyTbWqULWtDH79kdI2OPvcaxNjbhKUI0ln3Fsn46w8YnyRZpUawTsn6Wv18WSKuFA" + "xRv4cYXP/whsiDOTrhHxSr7qzDP7ol8x/d6YJCQJGL4sWNwv2CCdi8fj3SgjAIoe2j34APvnIlOij1C/JKaKgRn+lXsT/JVA9YNu" + "FGZCGrp8yegnKlTMwA5eWo7FmuPnV+hIsyctGjydI5l9VH0RfScYdDiV9u3wE/LSvubQmpF+zxjupXI61sLxZiEd0HglZ/NVKlrx" + "LluBhpHOw7zdJVNqn2WE0YkAEBRmXlb0lsMaNTLzp30BlNgvuvzg8OUqRYORtAuSEVn95Uv9q/QsYPBdnUgq303l75FUXLtg2gBB" + "XEliKnz7wP52VofvitB4Vzk97ku+mjwYb0Mu/AtPAlr5m/0DvUv+RredfuQq9bhzaiUfIwAD1ErCEVPirD+SQo9A89i1fsyax9vt" + "pJ98TIzkHhKxRhckJc6/cfuDqGb2XT63di3u6g1mcrNDNI9mJoMPQ6mXNkSTSNcujJOPg0xEjiB7PoDIqV0Xp0/x8D5IJjSM+qI4" + "eRrHfEtMxJ0w4aETO9o0ds6ORbR57WCOBiFxysV9bC5IRlRN6hYhOy2T4j1xdiDElhTUCZz4VVn0NwZ5UTs2SxkhPfNTDNFcxYTM" + "iEzsfCRN/XTD+cQvdJMrX9Bn5vG7sg5nL/RdWbiLBC86PiuCJ3o1ed7oTmUf/HpYS6fq4fAd2ru7RmvYGoGrhlFje7ClGff9vqF6" + "9P1mtj7gzg5TU3svqKY5dkuzf2F7+YJ95Q37hz5TQPSIyxdojEDs7ge2dbae2/qBJbVH7AduDZ0drSdYIxQMXpgd3ep7rhctsL/5" + "XJtuRw6cpFIhooVAGxy3sK5a3VeH76AhgPDwuHU9h2GlTmLQvlibepEWDpOs9bRMepEjL9jjQVfPOAp3CPXHetYIavs1O9inEph9" + "rHkixNfhlzizD6wO3/hICxEk8b/+wlkePmyOmM6QMGs0M1t5BK4CXwqSA39xfz3lSBu4A8YEssm3mBR8qSn0gCkpbT6JPVuYECQR" + "7JQIIyXvf4cw6/0XOaR9qIM+7WVddMP2R7bdhAYJTVCYIvdtifD2iygShVgQCRCBZAuD971FpKHCtIKRunKoTQsXlZAOGxEbz0E8" + "odNCZ0Dey9vl/jSpR6ViyA2W6a/7hyQhs4oTUwCnsBsoEhd3RCZODmcmLGndYOVI/Izusgie6BzizDBJLdFC5HeLQsiIz4InvUgi" + "jvBt80g4pgBKyFQWiUaECUWyGSeAQ/nEDI1IiIS7mLTnmGwPPnavgOqs5BApNvNOwpNI1jdvoJKt6sofleRiGMIk+hKJnBFKrhCP" + "wIgnxjQPq7Z2J5fhdk1t4uMFIfc6xzwoH11vSOFkJd4NmDAn5V3gvYV5VHYnCOW1ZgbQSrkgkWYQnCUWaUdYMYMQztmfxg8l2kcY" + "7eYCSuQxWPFkJjYPTH8ytuHrlkjXDCB7qmWu9rn1NkDKakmZRgiI7lGlhJKHI+2wN3nyJ1WumgLtiw14CY7waWnCIGihaW5gJBUU" + "Z0LufK6MCZAYbseSRyG1LBERPNRggMxwiHwUAFE7vqyoLEG3p6gjqDr3tM4Jl7ZV65tWyvJZ0/qsEZc/XbS2Ycmbgj1fzDVjam0L" + "S86GLiBr01+U4e2Yp7DU3rG5ikwjuXx+N8nFHjHLmz8yfwQ09ifb4jMHOn9j73PVu3VMvDW8XA+dxdYxxgi3uEXYQt5jV48xIQJq" + "O7KseLkjOfcaTWmTgTXqbSQDncCoasdKzU5D+HSSnYUV4R2W5yXBuEa69/EtkXskcp+ijie8xq1x0BP4meHgwvZhyZ+pGCg+uqMo" + "TL0fO3cBUJZjdwsBEX5Uwsu4yNUCBF/anLkqkmuzeywBwTA2DMamrnjdf6dUQaJkj8/7z5PayTn/OcMQv++fiwNkTc/H6fpnlKS0" + "UT4ulz9Xgqfr6mep95Pz9LNA4bJ9JfUV6kkMYsF+DAT+eejd1CNYSnl12rqxsrz4+71NBVXn6CA7EOOVF9O0znVnpikcZM+174xf" + "w7KfCvQfkSXv2Q9Vwq/guEPvjLZQbwjfuMDaid/hi35jb71rotJ5/3LHzxd+OX1xsCgqi326js+6Nw0SGL7B6DDnfXorfKFDMcCd" + "/+GPH374sW1ylrzo5YH97WdRR6NjJOtf0EnmcdvisMZqs5U8xBYr0V6qM7H/nkNlUmVd2bfcoc0WP9pUpZuHr+83snCZ/+ka62gE" + "8KLQhCFb1ZcjaCv2gJ80KMWNfqdP0GOpa/yg9o1zNVAfytm/1MWmzdIADb09hKfwffeNQrgz/eSCQaAeuwciOMf7L8DfDBeoMTVp" + "OjM6FTKyTuFG55oGXC2w+qDSvqjG7T9buKlvrlSha97dGot8jig4ghpEPPHHutz3qYkRZhLe2KOv4XtEqvjMgEjDx9tbPSyBsSOo" + "Dadizx70rUPsLN8KL7FitLuF//Cc9xs0X8iifxnJQrFgj8zWyHGuz1SYjHS3SxLR3Qvdq5pHq5lxoFmXUlGxQm9BSVCWQt3h9oGo" + "60JdqEm+OpF3ZUl+9U6u5G6U5TIqr3Kl8Gn8OwqF8+FhPcEdt7vh4PqlS/RYfY08iR6Fo5E1acN6GZmSNhYXI2vyRuBfZOLBnTeS" + "VPD3nIMd96r05avOnCltySa5FYn0NekYE7rsKWreWq1WMTWsmYmskLmTskr6r2umXfrpP9f6zVNSgBo8L/A9zfvh4am99qpU4Ws7" + "r0kNmW9yInqUUpI00R3qFxIg+vvfUcB/GbQU2EJ49l/fQNuAatG3Dbta5pqTM7EDSRI7E84etiVuiuxqNnwcI2kz4dpRfHAPMU8m" + "nBsreVN14cwp6o7BNOQpF0DmVHWxnnG67h+z1O+cqZ0JvL6rXG84EfJmoST6J1SRx5scMfPQq/Ki5BRiktsVJ0GT5NALa0m1a3Nb" + "KgXWbr2Ibj1ROk5911X8O4+/rrroqKnu63V2uFk5qtp5UC8b3FTwievm+wrgb/Y/5nz25ROfQicOdYtuegPXaphdfaHSMcrORHg3" + "spurnt27m0PWxwyaK5IXQv1d0ATMtMAM7ZieohSnYByONBtE/lPJLyp5Tif/KNVSgwaSJAuBMYGYmA3P2ssylh2nYcLLwSVqC14c" + "DFEZ8IKoL9JNIwoBGXI3KC4Nk/k1MPomm/gv2R02jGGJkw4+tighiIw7OvT8EB+SoOcQV3xMgmECw6B80xmjztthA1R5/7lJdzcH" + "qmdYRuiL2fzA+dEyEOMFXr2jVY7J6A7L7VcGQYbfPrGzLWDiE1938oon3PABJGe4p+87f7sqrcsxEVuXXvDbFu1BJgM7CcQ8lE9m" + "JfUIWWQOJyw/28hMbHV8OOkNvt6TYdEFzEn44pAsxxpDVashY77f98HwBVLHnGesTRsaaQZQVQyexKU/APbpkA7DxUA0w1Or7Vv1" + "ZEyJlJj2AhcB1fat5qn0PUdwFPvek5no6xK0VSaVSXiaSwLYOV67+pUEk73g5ibciifg0e8z2LHEfTxuBxWXG7DL7Nm68cWlSXds" + "1h8bkNHFx4hPh+wQPkHxUTexWQ2NERH85wsGL7N6eCG4md/YmT4RROND1NHB7RGiAAY+MYiQcM+dMlS7BW2I2PNeUVUqI0CVVxEe" + "JHqr1yRY46PWYZ0ItehQ6+tQ71CFChoYG1ooRFCNCtVRVmtUqMiCtaFq7FsIGEb1j3ogcILFUARODzihAyjSbe4IBYmfSIK68Ykw" + "eCLIHCGLJ3IiyHogiyVsInvlhlTwqIkkSsepPepHBE2Obfg+LzrcOhRPve3jF/kV+ZWaGX7Tzn7xrRsQ18YmMyBdN4NtdNRpMm5j" + "arx66QRQ5AC5dFEWBVDtmDtquKmT5SRUKWLm0lxbFmaDxvlM56eTQkwEKJIoy22GdZSAX1+cBKcjR24dlEPOXVmQkNay5sGtemt6" + "b40EJwWUSJYGDhMiL5qgKV5qLqw9R8499TF0IA3rmdwf1pIr9J3JEi/1gkId3dXRglS1RMKfslN9GTS7y4xE1XbU1x8cYe/RMESk" + "cLSnc/UdqXkCffcGR9Rxflfr24fLkrkzybXB2GcN16ABLVnD0SdNhIJfFJSw09XGeKzMIjWlVcf1DGrxmQ1wmuiYJwJ1ROk+p3Pa" + "0ipSXErFW48BIWymx2bYKJfJ4suSdZrTdDxCwgcSxquwqKIQlylTOaMRRRBSLghRxSBFK6cYYo8yg0DLnVb0EUixWiv+AKRcaKKM" + "P0ivxRWFFIjH5aD0b9/UyWl8MJeRkiNdIfLLN8S5Xt7SeRXcOXFSmzlpGzN52ZM86R69GiBgzx8PRWVpTTFiEi9Jw3TUVwxG+LLu" + "MlA4N85cfUGSiGHD1g7zyoUVOkuy+wt6orcqbaFqQSwkW0I9BPvYuvF7/s9HoCm+FK4145UPd/gMMKdi7rZleHd/x2zP1rgVIxDy" + "EDRq3yPoVw24lNdbyaR/NZIZINbQ2RuKRHh6SSDWO7DbCFBvN/kk0CDJUFkCNS0EG9R53ppS3fSGut+ge/MfO/QVHzbegIi5hG71" + "XQr7rCrxVNuUz03zI7ecol1zpAWDt+dvG+TheDq0Ni06jFDLGJGODn9CZGJEXKY4jajTRjA2BFXPRHaCKjRU1cJpq0Rxj3shbPZg" + "xAbpSQKkWjlklxsCZFpAPPjRLEbA0+MLc/qdotnIg+6fyBQXSsXIkn6ZHG2Y058WyBeOCGOcMuFIMMApxtoMH1dLSEWAVLThTZEa" + "LtrYpkw0kgpsSoYolaimDBtz3rhqgyvmmnYO8/x8XbMpdLFuzXXrQera/Ng4uaB+o4RJcNBRQxI6ia1dPHfNd4nt4tlxlsVpl88a" + "vV9w9/T21Jvl9lDYQdwe7p7Mba7Libf9loK76g2OHBSSCwL+WT4QAoMHI0cXDrrM5U0RGhnyOcIS6jYlX+2UDAC5KqdhM3BjCyGy" + "1UtJo5KPsjLfSFkn3QV0nvKRhHRoniufu8wSju/GIhsDbb6UsAJBTmlBJM+Vy/uGyJLjSTgY7xDykIeLzpapvgkB0fVNDZkhUDXn" + "daNkvMeBeTnY7cwefSt+pb73ska0gVI14dcIlEOm+8LaQ+U6cyPGjiqn2TVLpv2qyxuFZitsZF9rM48a7yQ2Pmr3enzYUcVPptsg" + "0dJuZ5E5h7GC0i5m5s6dnokCwUrbhswYSFeQTp4pG1sw4iJGGcLlMNo8HpSKlC0Z2rjKVagSqyFTUDPDpk+ICJIJIfHu0nmsgStS" + "vzlNiIosiM3bWzCm89330ZDjPRk2qfvdhYOWlPddlNZLzuvOOm1n7DKJ3ekuCJGEfe6ytFp6vnYJHsJl+ypJd7q7R4IGbTgZNiLx" + "CVt4XuGZLRi0mYkK/2ncgwsXzLd4YgriqeP9xH3HA18WumDHvznsmnCdMMA1Wu1XEn6DR44SanGhdtog63gDqzLgvDAONL1nf/hr" + "17iSW33PLvtrvmdX4PBfSHL4CfsfN4xIvPJDDl+FmbpLdCb4VN7/wqW8v9Yjd9/g19BJWtGCPxsQHdqr/BlnEDfXJSsdrHgI2b3X" + "e7Q1zjhe8qMpB3OdNKvDP+PYfGFvLJ7SB80c6gS6Wsm70GC8tJYNI5ZzuQFTvXjDC3Ea+rvkktBC5ZEf5I0PilafLbn4C7y+wkhA" + "tweV8EwW5m6gt2ommoRvXNSuwL3sGqh0q8kmXzQ2nNlVjhLasItbBo+6SlwajKA46ikCZRpQhI7pHHZxmvY5GRSX8QlZgYJm+Bf8" + "kBMsx9pqkpRjQOmeOkKgTAoK9307JycCCa/Bz17VckVAhQGqc6YiARUEKD07EL/nnH8UaUIkZre5NES4z+zoB5DPPAUmCbjMhUlJ" + "Av5yaYik6SyXiVJqnnLmKBmGWy55CZPj3JrORL9w8W4bQz9HvHo5dYQB+5z2cGs9iKFBuB/4TlIriss6GSWWGy7HQaKjSYLzYMuh" + "zN4Y6yeiQsfBiuHz+CdOLXDmdjgXgLmSJ3DDEPqARxGU5GGaRilFBpNyr+s28Sx4MEkwJQHTSSNCEoVJOgfOQ39jTDOXaa8yga4M" + "5Wi+JnDyyMkHJGAKtFOmS4PucWPk5xEwJDHtKx0naMj4EzCFS0xvnpRcaAKLJKsfrAtrl03P+MRoWm2GtP9C9xJ2ghlalvqOxbs8" + "9J6xdqeHbBF26PSYa90qfVcVF9aeG9em+rAdOINgemTvsjbsB8Rnd1yIul7XVQ3Z6sm1Jymv0YTB3IHjOv0ofA3bkKFvaQuMuS1n" + "gGIjgCYFSCihAVNCwoarBdkeI1IOY0IIoCAA1V70McIUoqqqVKVXV48OECYCaEKARPjqPt4yxqLFYhWhWzRLoIUFzXi1l2BI5ZAx" + "yg+ohCKqwvBJN6AqEqiE4qmy8Ek4nCoUqGSiqcLwySuYKhK8xGOpvDEzTAoW7XuDR2AGb+QbNvTyFbYVmu4LG0d4wq2GdzjuRN6w" + "q5eKKrkNky9tN4ZtBhXTAfkX4BUkUq496fKy506xe1xwDHWuxSLV4Rg6TJgNW95SEGjaNGclaxF1y2AR+Fyapsniife8uso6UQOn" + "5i/Yf6/rHRzVm//G560+4b8Nf/iF/c9XPrRZ+dNH9rQntMicpm+CdFjWskUCVUb5AbqQwRFi1IBlt8MmBOBAZHhFeNb94b/xnB/b" + "q6XVicx1pdlqQGs6+/WefeQF5tgukARL1Eoyf7Bi5Hnl7pz5HD1YMf23YBrwqmsezRA64iJuz+gOnHvGPsPnAtuQErQEyUL67lv1" + "fZwkdaUgfG9jfsMOGAJc5mu++cnGFfYBwZemsadSlLrGBfklNq9g5GHB4SPfWs2XRe9w+PkC5UXZoyM4ZPB4uoSFygJaMP1HoA0H" + "jXmAfN6+Xc4c6KeSHJzH27h0YXZ4dYoY4RUPXuhoXJ0sX3LpyoI3YZ8RXF7hOlW8CK6J4JrztOgI9is6/z1DlE63WoTSiCjpl/l5" + "hFx5ZzHMiKUdb5WEWPLBVnlgJRxpFQRW8mFWeVilG2OVhFWiAVaJECUWXWUMkWEaOTgTv8gVvA7jSpULxub1Y634RE/blCHx8Fkw" + "3VeCvUMPqqnZEomTbhrP7bf2XdOS4r21d+xsHCpJphEtg2WgMa+3IrTrxN4E7gqHD7EcLg5nWE4j8RNazTNWIlB1RiryKyeCKRGY" + "hs6uSgImGZyOCVPAG6YpXABCiWTJjFIVkI6r9Ka9WMrUHuUCTib6zXa/FyjOGcvjzhIdeTPUgQ352ARM0Z6A+cbnNGCCemg5CkwO" + "uGQpL/VNzqmqjHzlouHIwf+66Oje65vBEXEL36DRa6KZ3+VqgKE044Ot65PBr85EU6bpEqrViqmOrz4Nq7p7z3WwTcS9fENHVO7x" + "Gr5TqE5r6RN8cdpF24W9pc95GFECtYuDsJtA4MTgDWCR+vbbwg5jCaetCzCoHiV4PcErqiJ7wY28NDI2SxkeWRm4uavnuIv0CGFb" + "c9sYskvAxgRsFUyOKrxRO8JlATuSvQ2EZ8GCarmDyzIGIpj/mnEI5DKBsgh0xY3gyKaWQqFoEM42EiIR/qv3QAjfAw6xjE9sBQsI" + "U6C1mChJ4vbZLDRmz+OFXuz7eGMYe+ZCTSEfNozGOHXxgX0H8pSWMhZEhysgPjOyINjchXF82Iwi5ZTvN24YNWHlMSQlEfMnYuMH" + "nCRZp0mWYTZ61UzoNGo73l7CYbOCn9gZX4HlADj7TNO7MwU3IP5tXWmhXPT231fL0cFD70HlDGF0Ul5gmPDCMD/4sjeJ14NqfBIY" + "O6AjSqRz/rV3njqh6ISiVytIgMYllsNkURuTrzkwYzSeEEqjK08CLF09acaOfRvGC4RflGqxI6U5ijkLlUwpU2cSmmkJ5MUf/mhZ" + "F7M8vHUO1uI/wFrdq6p4F2qUOYT8+eIDnJYbPH9zNxu+JMxG4hp6zlfdyVU6euvL+xV7h67MCeehDTMpT9LIaBcCn2szrj0HeAz3" + "w/EsjWGPmkbtPaTd4JH3LULfDqNLHw6vPVMeB6MgX7tx7LlAZ1W9kgLKsMFYYHl/r8cVVI+4Z39173BkceNSrzyUJ1vwx1YorOHF" + "zjTvQJF9USzPsPtJHEx5wybZG3WkG76dys79Yt6TkBLNRzmVwk6DnW00bm/IahCT6wjlJPwh9+/ziu33h+fD8xnKwxOncOM9UMjw" + "D59AOYn+F/bNsKPxHja4EXmNSto3w3Yoikwp+qKM0ePbnthvgDvn0n2oL2NNN7BETmtYVk8dFC+7Ft4PY1DQAavDWn/zKtfMvolf" + "j38iMk+sB1zctqE05O/yBX7J54NXbtTcYqUHu21pm7MIiZ6fSuZE7naFcydyMEUdIfGnVyuTqW+is1dN8tq55QJP9439Z1/Hz5B8" + "mvPkkxPF57VR0AET/6zW/RapTIj+U+kTPO5VH7GVIw4mr5jy0KYy5ktBUn8qyxmMj+TFKBYivQfbqXeXhEzcnZB5JloGpuV0KoH4" + "dVR/wkTOMPm6ycnp3XEomLb+WTW+nFwpOpdS0MTgWTholIyb3grGR/PcuLq7oChQ9q0U2xgl8XM0jyIX1ENrynyOp7qjo3ghOqV4" + "uo9sMA3rURV92r82qFk8fN98R/43df2rXq5rKtVtRe9H7NjEHt+Gfn1FL0hpJq9qtE0JA8Ncc0sBdKWyTXXUncSubgftY+enLnh2" + "bNkfztL9DM1OveNd8Qbr2Ppk4x2adG4sZxSZUcdVWD7r8BxHi3ug72jeR9zkDcW+Hsk7SCMHidNdhrIQ0UcmeoaK5NV9he4o4aOO" + "s2P4mCGzJ0H3/DS7rOEYQPnhoU1N6+FBfH6sHj3Jc9Dq5rIEa5Tj1yHMgYejImh+HCpvF7vicPKp8yRzDl5F+9rFTuRw1y756Y1Y" + "KZ0dT1fFzp20nvaCKzt2jpHIyXPyhXXYjPMw5ulHz9TDfzrIvmc0ejaN+Knx6L/isk47EUOBu69chtKmD5lXl3V6k8+gOWZngLjs" + "qt0h7d7L5UQaGrAKYGuThv2Aq5kL21SEHqr7LAc+ZtcV0TcB+voawGih9HC9PnFt3zHbZdJhdFFM2a++iepE9WyUzuuA/Vehyl1L" + "MQCERWhtRAg4IXDS+FQz1XssABGbiJ22bpHZsSHaZdJcmVPSJgUWJ0oTf7fr7Atx6GWDg4OGL4L6fljfWE/hmriZJFeWR66X6Dy1" + "NjFWXCSQksyR34n6MUlBxDnKHJk/qVRMOABODZ2I6NFxfezZmbyVPSFAnJ+5mqdUTTg+p/zMlCweGZmzSf0SS4fyVy7d64F7NohO" + "P3pl2E7QPdcBj0j+J/bj0caxgKZhf/2VTxaa6TXH+lMUfSNqj5VXbQLTWc8Hd5pbcb0ZR+tSLHCMppgunUsqe5frloaGb52l7RpX" + "EmpRTcTIUSCI8DHxvjXF1murA7UCxmSyjwsOfjQuit68X0HzkX0e9AoWisMi8hZRV+xhN0BL2fcEu8d/FRLFv1hyPnOX4E+qT3Cv" + "aQFu7LC9J+yLl9x/aHVlPfJbTo6hPDM+/Q654it3aNkJ6iXffFJie0W3etIWeXvm05npDEz6C2+m65pRrGg349vwH9SHU4mOEsoO" + "eHiWfWldhK8GRjKaMIllXC8I+orfgdvtv9cUkD8dNrHxjf3hpt09p3IKCOct5yDlVRqvKTvBQES0SXfw4DMQBANDOJGwiVvDb/oK" + "/Yt949IHgiZ/wA69RAwVhmISLbvxcM7ntubTJ1wzP3ywN2GQLQYeR/V2IDGuCiNpOEYaosXAZXeZZwxGGOhrpLw4tl0PaaaYS+Mp" + "jNCEBV2uGfvdXR1rCFAUh1JxZyMAZYrp1h1gdYgJgRXenogn2DcvjgjIUKUGpCcACcC8bBgBlqzjJ2yUfWEDQZeGa0JApm31GG3w" + "RteuRG8rSutDoypgCwqNQ4kZoRSnHUsRl3wdQoFGhzEiKfGJhn4lGnemO8v7npQAyJ7zY81qF8P5BMDksYUOQ7J3DIUhlODFQjCE" + "posAdaSyzHUSioRiQtoyy1wnoUfoRRhDEVpJhl4JJkRzFSHKhibgERJIMauxlGDJRY2dN9pN2Mf/fvjKvu9m0NrtRpNLV+/I3N52" + "gsDshLtphnT4esZN07l1I7WpyUUnPzjOkkuawrDiLI3vpLY6ddJeafXp2c+YUquP48gXB2m54q6OdgxhCTRkttCJ5aKtjMqpvZhb" + "3OwcIQ4hrIWLTIxH7LFNQ+rUd5m6nhL1lbM6UD/awvj8xCIbYKY1Dv6BEZk1x932SdZr5idNRYCWmaTJ5JcjaDFG9pl5CxkgkryM" + "mIvSxowmKVpJmN6Z8besebLSO2LHN3nlnw8UmUmFrHuxQUFRB8HkEaa8FFt1x26FiSILwiA/X+vCOvDPdZfSdOP/hs2pfnq/EYVv" + "HxtU4mMcH5kT/4SzAlfyreAfX/mjtjC0T3u5B6yrq0cFapdRcgLmSUMBLzqGAjpsVJruuvDYjQ9imqrbnbkg6QlX59UkzDGlxTxs" + "a3x4RixiGCI2GUIkXsVVn0XbnTFk5/MkMPqbBtyBY5+oEXwEXxHwTatERRTrugcpyUJygpggzlwJS43avX8obWhj8XKnhVYmT1zF" + "N75aawJwJt6sSzYJt9Bm03gXPGTzOGUCwkCVXSIglpSbb0VJMOYqjOmnA8qUwaJixVL8UeOwgKxDxSI1LwGbqchSCiBpwaQEQBJS" + "Z1grLjrp3ddXh2mkH7qhdC2bpZobdW9du+uxaKauGeYfkcvfa9lacfpZqmfqWhyohlkA2RbspDcNcbp0vtDo2yCbZkFmtOietJCW" + "UI0d1dHsYR/U3XqV8B0DX9+WU9+xXkciuXXhZquMCcAc9a4JVXYejEQI2Vw0bkeGoM95irDxogQVS4ilqFPPcfZhM0mwZFB2Tj/E" + "NADSbtUW8cNv8HP4AgnInv33nH+nCeul0kzEXkukQ7V3WbIX/2z89j2kUPlv1kAk9oMFvyybY+6hmtS1ReB3A2cmglabtQb2cYK8" + "MOLOhd0BloPpiWcdh8IvfGSvCt08z1UypYXx3l5/UX/aomR7oO2dzzsGmv4Ac5o9qjxaZzH2STGico76DiR/JtN11dNsZzS0tuHA" + "xRX+gWXsYvOpFfHu1WGxNvAaMSZMP990zlbWdDej2CtTW09nAjUg7vNw2a1/p0FfnX2LjP8yeMfcdJI1xWxfAmxMVehxNUAHUF3j" + "fgmo6WwWgTMyOKcPZj4/av/6SDQ3exmkuwiF0Lw/YoiUA9VDOVr9W0c8orHn5ZnyZhwN0FZOIq+jh0+EWwa4ucSfeblfJFtxW6L+" + "VSWET0z+Wnp4xaXzgtmqOXvvq85txvVErOq6eRovsECrFDEa5NspCHXtliZ5mcgC6U0VyWSlC7ieI2Ri9LBNqCSQf44KlensDqGV" + "ng2KI2lNAhNNJpukgSCY0KhT5jkpCUkOLrIsCWY6CTRKTyeQJiC5itmxoGuCSF0IykdHpMLiBaNEJ+C80Scip3WMsOTerZFEaxoZ" + "p0/EZd+UwsSaslFA4Ltn5COwe+yZHRzARUvcFJktnPtMf3FtaoydCp2QVF1ZHSunMunKcgRvPCnUvQJs6tmOofXaW73FBY/rOuJY" + "6tqDAjKaEcoIDpdFbunBMWzn/VSumcsCN6L1SG5wjnw9cAl9fPmVLJV/8qjkKSsifeIYd4QM2TOxC+YKJPtaW/JJCYC8NNDAHeik" + "X3Kgbo6827+UnHxLwiFrb9J8F2fDIaj/mAPnX1hnh/VMhs9lgNiQefLqoEQXUPFx1Xyp5uR0SU/jVYYUf8uwP8u9h3VuozY9q4cB" + "Bm52iHve2KAlrPjHeKSOr7YM1neT24qBBEkMd+RmfumAzzxsp2+xQyw19IPwCSJ//oamEn6h9OfQYamEVBaW7rQl5NNUr5BDkhZM" + "ZLeGbHojGQoBztBlbbGVH5frZBBymVkzx8V7hGPsOIrUpPNm8HCJynoVAmFGmCXmuYg+g77V7cGaDShcM9c/OO8Fji494nKRlqXk" + "EY6pxQqEWJYqlPKSCejHKPNdJEEETuSCk01Gi2Qti4RWUnHbCG5i6niR2KWVy6IMiWV0RqwpraITxoRUCj7lZbtqWYw7Gbq6OsLB" + "J8M2Vy+xXPpjc/6JAHDLX9IAHzwDfiXKbnF3dV2Wyp712/sNO5AqcqvDjj3WCpj4QoUjKrLNGpRugulY8NO3hnxyoYsCIN+SRuCM" + "Ij0nOfF9MMCt/FZc0BPtO2g/nrNwqTkLteW/Bg+XgJhSQxEOUysjE8XZg6+lC0lUD6OGOtKrAe3zcR2t5SoxQjFqFXiB41BbAagc" + "QGwbiKoR81F9hyX33kTsjT/6CiiyM39S7s6VFtl5Fbc/CZqtKlDfb9jz+GhW+YAVT8Jxrhg0KfWN/eGmpaSu2MngfDjDd668wYqn" + "C7S3G/4qKk5SEr4evsAk55qxW6GkGZavjOv2nXsHFPI3ujGVw6+UUdNuWAgc+Of6sXAbIWziVDQOOiLth9fDMVcghuL75FusmlNQ" + "mS6bwx98Zg/8ZOrVlrbIAH8TkUbg0geILSMTUE5csLHzkVUa5lK6NPgmGhpM2ByHzZjT5zswcLUjcWDgsDB1VAw8Dp43YtK37Kwi" + "VstvMVEOKCTNWj30Q8fvFp2de12KEZlr3bFcwPcM38/tRSSG2mqicgpGoW+3WeHMH0YXERxxSUnvfrNO6v7UijwUThoWRmTO/sXS" + "eRwbGw35MvPaezd6ZcqWgdVteHqH4uMT1QDTtIdfu7dxVva9YdtXLu5Ci8L1LVEqitaXpiDSR6dMCJJo3DsORedmTFJMPhUTkX5E" + "q6s3pSWYXe+/IUxL25gASSrVPi0g01lkAiawMTBveUgjFZ+3liIs4lNQaSXhA+mm07wlInF0bB9L9piITSnOHvVRbIJ4WuckFjKn" + "aOGKv8PwE7sklM3NKmYkuvvVFumkZ3Nka6J7LG4x4RHE8ztvtNawz/79sGFn+EU2MTps+46yfcBhLJF2Gsvut56jNbt0dM2FE1e2" + "HdNIut+oE6mqN61jjWZ8vWmOk77G7E/TINnCFJczVBhzR5N9rl+psjcTN36ZS4c3EAY5TFlSP6QInEh9YYAcqT8wmetmyo8uWk+a" + "7dMmfLocLz/tSPiJSmVSZuVYKZowj4okjRtFI6r4SpqN0yW6y7avWIhuLrZzC3li8feI3uRfu9FbVgVZ6R1XG2jKrJ0cqZPl6qrm" + "wUrqya5EU3I3YqVhsiJf3WXaaEhOWnlkTkarXliH0/UMso9wQt2QtR/VyFcfl8vVuMBBVwIX1oF0zuuPYhlP57RqYAUzIVsXWXBL" + "/MSf0zeEjr+WctYWEHLg5gCfqwmJeeqZ6yaVCHtPhqxY8SAl/kaj5o6Xg+mOU6uZh9YNsS8kOV6QGLY7NLImiuzkIg80opGNY0Y1" + "20DpU1aEhU/JGLgFdKo2AiLztGQOo+en9VfdFm4S6X2QXiSY3HcNx1I6nJsnJMu2e7fOEgBjAWC8n6UkR2SIpBwzh8nJ+jYhhFKU" + "4pJHKJ0VGImG0IQBYXBqSsltW1vRyYxJ7XSkQXYeqiZS4pbA1uknMDIRgWTzF2nS/7JdOLN5v3LeeB5ltfmwVahP7ACv8DVN5429" + "zp0Riid4OBJmz+vK8A97AVrBNwx0FMW+Vf4lfGoDcDxuWW3i6Hgl2rPZNrYi60jBPFraOu+NeoRtqoLiomjuLhlFkt+rG2bZcF/Z" + "yRQ6qXMTFg0QJSIJ3w9cAqXZc9D1JWqH0kLkOk0lL8ekBC9dU4JkzD2BcImz4ppB45IBsejZuQLfhFGMVIzsyTuMmhd1+HfDnvok" + "G/d58LcREeHCho/W3vBJO/fgAaz8SB8NXSDiZFX/RHUu8Rj8U/Z5RH3F2OWpHktX9Rddw3OhEws++nKmKaj2sDMu7LLPY4tHewE6" + "9MHxxh7zCwYSHeP7dDB0XTkOMoOG9FWcWE2T/MlGlhok/Wz1yfYItmKDlaNqgtAYYGl6ZDepJJYmWBoh+YZ9x2uXkIgEinAGOMsO" + "Q0mHRNh/9g+muj5DSoW97acWDbuRc9kCdQJ2fVBNMf+S0BoLLRKsdKDyOMi0A6WOOeyEUpdAnT52mVBJW831bqgaRE0lAFVPyN1Z" + "FyDbXirh071KifAJZHt6l/ycqNN6sgbduC+OCVQJnFDg5O0P9G7LIUkJH5smBlJhtmbO3u+qy01TU5UGC3+8T32SR12oKHG0Opw2" + "QisS/5qgilP96ZenaebivF5PTO/TESRpKDgTTqml4oLiNJ3bQFCRSJWB08QOQ0JZ7QJxSSKbXZxeo3x2/D5CWhiVpNoox03Y5CA1" + "ftMGieaxy/MFCKfolVqamesSMjvtfev4Z8vT9xmf3uwwfP0MqPkXMJLHtTEMXZYusO9sFjm3dyd0LqSZtDvBce3MGB0Kpu3nfV/X" + "KStNajfWFIvkvyM3x1ns6cj8SZv1XJHzK1dxIjdsNfjAPJrRQRipKrRMQUsYrgKla9i2ch/pAlfP2pTKcdl3SYBFBFiBClFmFBwV" + "YqxVV0WImrnSx7qTlvx7woo8+sFY9a4mj6izq0jFlxZA5Wm73m3psV25lidDyUFUnh2qrvqsai5WXzx/jXdhHYo1YBdU6BFZg4a+" + "I2PIG+ejpjSJYwNDf0YW+agR3LSPfNTJWRcdk7N6J5BPOz5rEDDV7nbraLeRp2jVMzD9SJZ53o+rYMVZ4z1k892RiB53xz7GWM0O" + "2PrWWxBasYnbwJVgEdWFx4naMTM3j12vHSMY/kwYgZE2GJPos4FrxOIqOCbcxvbMp4GrFCePQIrKMMmMkavvFmcdcsaeQxYAqWPu" + "c9dvopS/x9MjmMJ5DcZr9kxyRS53Hjnil3jSKBxsvrXjScvjKR7242JkB0p5ai/dhFJUWI0hQHnkiwoxQZTci1mG0kwLFWd9KCmR" + "NnCUnYhF7cWMR/DyIln+xZ7DFwwfHuH5+Mdil2U1TqH6Nt8OxWW7JkwMhBi8Y3Sq0RDDdowugR+g0q6nfO/0U2pytYKdpQP0nFld" + "sPdE0cQ6PWTZBXu5m8OuiaFjCUsfhHZlZg6mjhDV7l6BWLGFH31Hfbp0FdvG0J0VnmvJt6WCXtjLUuHfwdcSRvMan7GVAJiHuFz2" + "XPHf8f2+frxOFw+TIB0bUmcRJnSPRte3nSWAQ4vvOF4vQRkTlC84wmwPp/kimz0qbwnAE00pT4c1Ot18kl2NQhNaJaCpggrhr5PT" + "lLaF1aCt5xVjtOprQMfAyJTAPAXMTjklIKP1jEgwU3WECLkM/R5KIGUjpf+A05kbGd73v8NMYW6JbROatTSkiQSHHZPymczO4sRo" + "xohA8JkE9Q1eHSms4byQNWtzOVcXeNX0xYKyV4CvHFP92/uN+rsZ0n1pOdag0c7madiMKtL+VbcWrVPyGWIL9k04ZbhZbgJPwB+p" + "oO7tWfPq63pJ34JeEAkfvejjg76VHb1PN19xjYu+G8JOayMMXKryeP+h2QMZG7DnqCsILC387JRzBRzD4wRKgmTsRV5Qp9w2XrOJ" + "4sB14seAKEXiDv7H4TflO/gQbf6Mr+xb5mhiVkcsQM5f3KIHym3VyjRAeVxR8A/H7BQvG40Rd60kQn1SWpMpLVzHoJ6+YXgrw393" + "eOU/aNpZQs4VuXFFrATkEtJ4I8NB7gBJixs8U2wrIpjIkejz+DAn9gX+xatNua9XJRXYp+D7tjwhGSlGYTQdAZFHzEOET4zwETlZ" + "WVnxvCQhvL0etmZV0pg9TRXiekDBkY4ZoUQoJeJXERTR2Zlhe4hJOsaUDvOyhWjuvmKsCBjL/SXSp2DJjQMD6DqScEpWmjKwKePm" + "gsnIEBYkJylhM12oQhiRN1DapX5swMVxCUZeQtlUz8nm5HAtlnu0mb6aCuJA0/3x1OYirhuVcvk/rmsUCkQIIhKVxHCYyMc9b/S4" + "Yo/87v0X2XEpNol3zCZwnmLZ6H8ep+VVN/Quw0l7W1o7+ms7tmRr2g3GDMycGlnllz+9/9yJi9KD3rHdPa8edMfJ2kcLZGM6xBMM" + "b+gzScbFCMeZpHO9+qKeBuIud1Pfb4aVL8tQHTkliR11B88EFfgItMRBFdVkD5x+sWbn/ZQ6Ci5bCD1qOd1BqKeqaFOqGOm279dn" + "qD42MLBXqqcHjEw0MbEHOCQix5ogdo7V4Rsn8hLDYqEev3AxwXMrRFKHDQFmazz7Vr7+DEn4kr7sBIZHl50NCgyqK25mDt9BqcHn" + "gCDret7bSp34przklT6YKE1MXIw8iUyp8ORtbka/uyQXjWApT8eNjhf52IRW2V7d+FU1Qf2IbJIHx1+DUuxDcJA8RCoP2eXRTijX" + "oHxApMiE9bMmUlmiiMYRgGkbYstWWoQMCUfMwhHYchA2kUUfcQNSVF7fXMjfVUhDF8dedVf8gBSVAo4fjjzTh0R3EgMqlkjZTEQl" + "H578Wv8oUB1EJOYis7tZAoIsByFUpquVNz7Jmvp0b2wzdH6pfCEhkpP+KRoA4vmyfCI5zcOKxNQ3RgVnxKPDguSCsJjSLBDRY4oF" + "CI2pXdML+0AOdspbHNTlMiAl+akcjOUWoLzdMP/Gjnl12tAcIC/n4+FjpjZMsjgqjUyQKx4D5nkYOET40nuGJZwDjgPzesbt0hmX" + "QYYygZtPuGdPBtW27RgXpE8sGi4EGvCS7/on8CAB2Wu9IDffNl66ibB5L1u/Aph2w0GFjkuSJrCI1r4jg1vo9jc86672UvAd1/gQ" + "Pl6sJq8TQp5FcMyp4YMkKyL1es0oMzMyca08CaupsbIEB5V63LCvZC8PvtU9KturxttKcnzlg+ZC6UMSsnGFLCGI4rVhetQhA24t" + "BYKvq8QYIG7gB1VBl3EqIwkWaUQCLl+X8eiJ8gmgNLlSJKBSECcfMfLJ4ETrWkxspEQ62VWQJk4uy+MQTHxWeo8kETq+Q6gIcSg9" + "XDLWsPh0DMbJzyZwhTK2dzA1UuWlJUZTe7lAFa+U5aQSixM0394fAZiVkaOUe+y2LSGEojVpuSnF05NMBBWlAVPxD6OEp/ggmdKz" + "cXkLhEf06izqFG2ZHsFlqz4aoVxWgnSHOO/i3zNaS9jZYY10+LkDySU+92OLL/ZAAP5q+6oxyopmU0Np6m3F/vLGqdqZnRuESqOZ" + "8pYr6Ak47Jq4dd6798M2XbtoJMj4liPHOghJAoLG2io0og0iXMZRZqP60peaY1CN1xemkeg/mcoiFIJrJxME7HjoIxMMkyujaQ3E" + "2MOwokPq2BD/8g9//PDDj+3YBIhzjYEWCJspeISWQZSdJWftOcQTKKsM2DmfgLCSBaDyC7igsl+jz354rkIZi17lf4kxoIQDvoU9" + "9VltLDcGnGsMsTqiTCxRecKDfDKRaw/BahX7Ki/Jniza36vXq47Fg8q5+kI2zPb2yK7X4vTgV7XIs3f7LIzaEfg9HD7jKwrW3TDh" + "eJXh4hNTCbxVVkihFSgEccWAuQV8bBZUb6hnynHVmSF4xB8+SYNdEVBrVl7aXrOLM1UkNbx27FB7DRvtyW5A6U6y7POFI52IVR/5" + "4dDXQkcMxsCEAFiEN8NcB6lKQectkTgrJWNTidjc9MkXNCTITg8gf2hCG5+DTzKlu6xTOPKJ8Bebw++1KwB/85W/z61OxYZA8z9X" + "qCmtgShfl5at4hIzBa2eJPumPcxLqAR8LawHPvEJJmE0FJ+0P22HhjipDE5qeMP7wzMYPVtKdM6HBuAfArXwdfBR8AH2z8UAXXSy" + "3ScOioKDakdeSelzM8Z+A+wylwlfmFH1ircFplFUxDGkc7zoHB5nDLdYw8ICZKJvIj4SvOTCRuK1iY2OVjxjxjjEOqSBfGmg4fZr" + "GjYiQ5ZYGEbsRAbtOIPGj+ls0CwpSbsfDfdZZMdyV0DERaR3jtI7riaLOIb8Z8P0jBHDMAq58koTRsQi5P8mpVXGDKOIZQpxgIl1" + "SNt0apvzRrkMtLzUl+d8QwtulugqDJym/mn4BiKNn00NEa2aGHMNk+YXQA3g7KTKl3NbiVnXFg8/mbKFu/T2dyodW0PWKLOEHQHb" + "MaK7c10demTtsS9s9TZkUpan2dnjFyARG5UdBPpe6ZQ4f+k2mPjrSJ9u5CVVpLSIqfwtYkycu3Q3lrgrMs9KxEGnsdBU5QOkqdJ0" + "r4jJyMfy42MRZ5Gj5dnRSorFyNsib4t4qTxDKAvvjuGsiWqqyP7FrZyIhSgC9BUBEm+RvSN7RwyVQLwn60V9+eiUPsjUfSK+IZ9p" + "VJ+JGIocpdMdJeIi8o5K8I6oNIq8I8pyZ+wdaeN7tYGDQ2v4qZ6uKE2UDOOQCSPGoRpLsmHEURTid4b4ZNEoxh8zxtf5KVRrLCWO" + "cnCTiHvIso1l2WLnJfKSkvS7Y2cr8ppIRZGKKtcDr6aoujHVZPVsxEsRO97ENOQjjecjETeRa3Sia0QsRB7RaB6RHOI7nptNGaQ8" + "3SDiFPJ9TvR9YmIhslakbIhTSNkQC1F0FS3f0IVF/CHVhW0GOnuxW9ypMu0UGsdB6Iy9F/CSTWfaPH/+G/uCq96x6Er5020jyaBN" + "oT/D5/E/sM3LF0duDa3fMEPQet2hc+vbmEmx37OPwgPgObDD4qSZn4yPkHs/8pNsDq+HVyEo7KdfhDkUFnDcrQLy/J2o7pkEP3en" + "i/bwso/44Sf4uG37gH3LAGedE9Gybig/GTDgwy7VLf9gaJHeMfJVj1/ogIT914wfl+teOJ7B3jCW4XDA7zsZB451g2ih2WRne7/v" + "MixezQMTgq/syUK9vL5f2UOONmPZUJF25CuXCGIuYq6KuRqugoxjNUcBmUdxKIHfhHru2GHUxVlH+gbeGMrRYBAnxaimYmMm0k5J" + "aidRceXX5pljGPmh4UEy8dp4vDZrx8t4PmxgeUOa7upULhIGjljF5dXxnRjNj9Yam7/IMKbDWJL4R2kwc5nEbV+thPiDUxSXy/4/" + "4i8n/lKSQ8webJt5Ci2jB4914qdBiorYiPx3J/+dmIt0FOkoYqOoXSliK0ozjJxmGOuizTV5RSmFHK0eMRHZvNFtHjEVWTx/Fs/3" + "LQ2xU665g8t2hVlXjQJ7KXjCz4Przk4tQOJ/acvLG1Pq1WE7GG+JRYwfbbVH7JuEWyG5b1GzSFdhEr7V0MKk+nnyUnTBDntz2DUR" + "c0xNDwJr6ghrKFKkIgKqCGI4YjgfwRexFrHWRCEZsRqx2nSB2mVPAuAOv2IXT7xGfJWuO2bLLR0ZrBGXkaEk/iL+8mQdf/zww4/t" + "pNMrcDN2kcLXjT4L3VK6eSUyM4Ie28Ov8oMwSWDB3n/Bs1RPKDJA3V8PG9lm98hIDc/7yFGRR54BB8MTkQeUlOgaOs0786CO+SKk" + "KU9A1c10ovkd+JQ98BuQhGe4gKaMCqgN2BNe2TMW4iWYAGzgBW3NlJqWWQMcZ42m2vqM4gBcIWiHgB/14b8HffLwfoPdsW30q4fK" + "ZmMV9NNzi9MyApMuIHZ3Slzpi9TIrITS8J1DxcIO744dS4RDT2glbEg3wGWKpgluoya7ergdX/GDmk/lD1aoQj5V8vGGknzd0M6c" + "K+YI1zNwUy0na/G7oBCbADb00PNnzxmNYKTDNaf0NXZF38GX3qHm/RWmFBjizhd4FVS/K9Qk7DCLpomorMEGDlXRFX56BYeXf7/F" + "l32RJEGuYd7owkr3O/gi9n5Ah2oWwFFk9KdziC2JLcdhyxfuXOEhud50e1HiSOLIUTlSd9H3h2fwdlaSqO2BLPjuC9SbS87DGArC" + "BwBXNT3fyaEdjjpxKHFozaHmVBh7/T1TcS+VZ74WMTv6rE8wl6vhotd0tkWUxKnEqek4ncSWxJZxOJ1yGUqXy9l4S5hopoyv6+PU" + "R55UEFMWW9OpMFEjslKcZlMz6AwhXxGDEoMSg1KQdGqQJGZQdFp4Ylhi2OhiJmJcYtzoQyjk8GdcnG31CJbd0ZE701KoROxnYb8O" + "NUnsR2Z7OrNNHEkcGSry0ffqFnh/qRV1NdgTqxe/oJ25JT6NQnMSvxK/RutoEnMSc8aYjzfzZUE3mMSXqSlNYk5iTlKaxJcUwQ+L" + "4OmuvfsGiBg38pCeGJgYOB13lS7ciVuT8F+JUYlRU3Rocy4WoQArXT+V+JL4Mko9mWENCfFjpOHQeWMMDDh8fFQVKuXDd5g3xN93" + "2IApdfjJJNzmPJ3aaRq6OjfbOJZaH/tinYZjn/XygnOstpV56x360olbNb5JYpbl+CYxROtXGHblZYST2xQmmPM2G2FMz7leRtik" + "vYP0Zden2lz2RNWGI7jS1dw4Rlb2HezXjA6P7MkzHLxfjSdEZl2zr/pEbNrHproRITY9zpNhLw8zJhH7pZieh9/zhbMqfMdS46F6" + "HCO4y2skyFa+9gxzVS/Ev8S/U0aGG3xt1Knoyq0O30HzgmOww2Gg1ZjOlTqoU3z7V8gR6yNgiWnJN/DNtPXAYm2aLOOsLRDpFl/2" + "pfb5HzBFpu2S6AxPiHuJe1NXuaKSwZ1ls79/I7ch/uiMuJa4NqNgjdiZHAlyJIiHiYcjCeWImbsvpYiZU/Iv6jIgR4ZOdo4H+cEJ" + "RG/EjsSOpDaJTyneOiHeIuYk5ow/kCqJSylCIs+T2JE8T/I8iU8zNe620XHWevzSqgqp0SeqkIn4tUe/Er8G9k+JQ4lDE3VZiXWJ" + "dckZIH6lqGvSqEuOnuti27KrXYmP03AZiJP7igSJk6MKz4hhyYUg1UucTJwcOHgj9iX2zSCWU8YzWjk517ItYtCYXNvMOZGCrPR9" + "VlKWxKJkzSOt0yIGJWtOnEjWnKw5sWjSqSXiS+LLqLzMC9sUdPaOt0jAE6bWxz0KnQkgyI3jOPtv7Juu4PXwjdh/PrW4UHm91l4L" + "EGq+VOAe5tXfmUepazPSN8zoceKfPCbdgDIfnM++GB4Cz4LdMDawGxw/+WYCTcvIw3bCtWff+tzg0gZciMIjfvgJPm7bUmCfYs95" + "YtCw/CYsamOOWjbmiozvIrIT5eVo1emLleDEN4gfWnF2bBDIVIyRPcJrs2KD+1TuRifmK5ehLBhST8ASQ07JkA1vRaYaNF8FIVJ8" + "ZuBRpOanrnVjdm7sc06ICUtjQoPXxB7OVFXTUVLdYjDoKXMc2eEYOK6Ozw5fGLwY9rzhU3d1ahWd/zX68HylXc08PRwoilEG2N9p" + "S1OIM0vRhUlyIlll0pHEmcSZ4YIWsXW+34Eku02ZnekyO/GzpWOql/gxST+SOI84Lw6/MQ3TTO5iEe5iXSHiGs2MVS9CXFeIAa5Y" + "rE/xEWeRgT3JwBKnkeX0aDktI5eodoaY0bNBJc4jzovD4Jo5McpyBb06nBgwp+QysSGxYVzuINXNEG9GrCKTZE9SnfkFL8SIxIhR" + "xjIJMSbdF5flVaZxY0xKMldrTcWExH8xGWmq5SJGDG6bI6ucIeubvfYjjiOOC6fmgtbUEK8lH1tcNoYCgQuFo58OD5y17PugNQzh" + "i89A7QFLN+cjTT4T6Ix9FJLzPxNjBmTMPdc6Jw+uumwPrlpKk40W9w6R2J0ypSzkBCsXbl0itB+tJGRfzV4TjyWGjaFauOVIiC9U" + "lIAG1IrxzM2wEVaVrHPz9XKGInJz2DWRc2zSlSSIPXgkzZLp3SyxKrFqjN4ZMSUxZdwJkT4m7fHOiDOJM/0lTi4HtFb26VAPuRRi" + "wBJdS+JB4sHpfEbiNuK2KZ1B5aJCsM+1QzaZ3EDiSd9WmDiTODMFbQkcSfxI/BgoYNZYUqs0sDMleYpklcewysputD67TCxH5naA" + "uT3/8MOP7UICeIcrXC2JPPF7xa/qBkrkvyW8KSazVx2FDCgPWJHFsb5qbWzjosHeF54uQZWygqy353vEDJE/8rxhISGusWKkAOje" + "QFPPRUUOVFUAj/LyHH1NHwNg1Vm6JaojpAJgAswRkIy05bbltkEAxnpM0vietA2yyE8Vxuz3L9VLihNi4YXKahVxW4UK+/bCOCTc" + "TxV/Is06EiTnuI6xWfIEkN3KxXm4krFT8bhwwm0DSInAaPi5DLRyx8K4hc8NlC6GHYaEJo/25Zh5ymM0eL5g7d72VDG76FS23WWr" + "WSI8rAPlOKDZo77DIZyAPj7NfG4syhNa1O3ad3wlyuzZjv3R4jSXri60qzjGKAgbfKV7WQeHMiOiaEfy86q7iock9NrDqoLaPf58" + "zR2gRqHdhdGzEQIAjvQNLoM1VvAaYL8DX83qzXPvlX+yAkzhxEd4FrqTCylqe/zmNf6gWw9pwF3h/KDuzkHgIDjLU8vv5Pub217q" + "HnXFjLPJg0Rzqfo3K6mLNb7TsNux0+2BWcB7/t5dLyko14fX7vDa6YV2C2lfEIawITWAZFtZsK29twIdF5z94Zn9n3SqGafeM8TY" + "Cz8wX3wHZKuQhY9vEa9Zo1lgjR5Ct1GzvZeOHj9x/VIVikvBf0AmAdzJ7mSFrBuYjQKYo2XPEU0Mvzgjuq9W7gR7rmNpFUOzEN6K" + "ZpANC/FkVMq+4Yp/9y2CssJvUrJPDXNvhKz+NsUmKKuuq6hzgHuNjweDLWNsRfMqNsQ1lKn0H7EWsdYUrPXC/UykD7dDbrkYR8by" + "ZYGIseJkLHN6l73ZnimYl0prrYULjTkh9oZVTlA6GDVZ2/cKRobjDo8vPaY09BCPFWAXPbvPxE0RcZN++YlRypl4830zEERtBXRZ" + "4C3BkhtPHtCwD8BlSx9v4cXpi09NVVlfCPchqUC2kmwlcSBxYCy6z6NdJc4j3UccSBwYQxRBvEa85ivdpo9MzCiNq13xNLgK736/" + "wOcEdYi9JjamZrbLIMlLbBeHBSUGIwabzGymfWdAHBVjwsPEYaneIxCHRWgUs87eEscl4/0THxIfkuYjjss3Psg6f0v8lpqlJT4k" + "PpwkijW0tIpGD+em1mN6gYbwz6q/N6PREOmyOWyj9pA3PZd2V4hLP4mpt/XoPp9zW5+Pvbs1zT4fx20gJ/b6uPepDvFaz/VrYGjM" + "4xidJDqxVJY2O4vp3ne4w1AN2GHnY4div15Dh+Edvt7HehAFrrFYM/p+IgYjBuuOgNijVodvHEMcAyPN2BfOZPBWNUg6MeAF16gr" + "t5K2M5zf9VIY5+k+AnHeAB90g2+0lp3Slp76Gb65MkVM0OcrBO36gB1iN2I3O7vVg5z04RwP7BHXjTfh3AIJQ20GhT0P1OI7mXic" + "hu/Y/5TR+LQVfcSR8fl2xHrEerF5fcXwpJ6DIJ4M7w/ayp79pL+m5bbOuJdS4dNa4ZwZrdPUEqNFYnNz5sBOw0ocSKqOGI1UHXEg" + "BRMUTBDbZZtkNjcjeark8H+dQSwXrVOXPG9RbiQ9P44UGtnQaVw3Um/EadN6a1UrkjeWCznah1LEqai+3PmQFGOsMQVxHnFe4Ijj" + "omNNkVgbVa1rGrNRabqlRW5bvqolU4ZlT/2biHBNZ7NbRmuNqdhjjO1IfQiKiSndG90m72qyty9+l8tDXRqWqn1sp+0oYr/n65Mb" + "nFerrTOuESwL2o5uQLuwL5A5TeCcc+inYeTSBCi5fUSVfVXZqlo7wz9DaGjbJl+b+Rppx18GzOOyUpOYx8484y1fJmYqlZn0CFtG" + "NFrCB4mrxNMYqGi025p9SfNCIbJrZNeG2jViHbJqI1m1CcIh4qAMlQ9xDDk/xzs/Mrk7iQUzpnrJu87XqMl5Zl5zfMRUudk5y2oA" + "MnTEMhmxzIBrBGKZCUwXsRC516e718Z6xSTyQ8RMMZkwyiySGhpZDZEpI+0zSPsQw5D7fJz7nHpakZgrIm2UaBaReCgiBXXZrj+t" + "Nh0IJXWH5N8ls+igrhg+Y8DC03/u4DTOYjM8wA5lr9qs1KwkVgpm9XN1Fw+vGMI3p5e8ynJmXvt+B9/82/vNYdeE07koTBInIi9m" + "KHikJjyZmn4+OkorEPMUamNIKVFGx0dG59K58pAYi6ydu7UjLiKzN4LZU8L1eoj3mWhdIxYiRdRWRDrL1PlmYhjSOTad88//7/8D" + "lYfZKGSMDAA=",
  4: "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" + "FcvUV4vY00eIJcP95/T9gNHLZ2Lrx33s5qy4JqeahEV+XENhbcOT1WnPQ+KY8+pQR4d9xEVpXzNJQUx8RcjDSacg8vSNJ740RiiR" + "Ka2Rk/h07nBjow7yuhvMo2xzKuroeNRSbEFk9ZPKmNrwnMxCQodvbMTZ6DzfUX8MZRAw5jL1UP/El/gd3SSpr12eIC/7/cdWORXJ" + "Ta+zlkttixESxzDiaDIxnpDvBHm5SejPNhDkbshD7UEI6W6QFm5+DLlbOf2EvBv5EMcJ8DaAO88Ppudnxoz3yl0s03Ezxy0Nfap5" + "fSO7HPCOneuSKd4j9C2ngfgIXMuxAz1az3IawI/HsRwV3qfxZUlNWil2UbXUbFrU4HVMsitOqxKzyrAoVZ3EkZYtcxDtatMcf3NG" + "dZ1AB6s2hqKzLo3AvWV35y1socFVGxSU7XjHHVdVWX3LxhNXy0bbPQq08zuqzW48iKr9YWTtarooJwK3WSVmvz7di+p+aZA8kuQR" + "PB2I625KohpOVF6/OOQV5OCwTVpUp54Gek7Pzt+bQoz2ewt/QH+onMUFb3knsjdsBymlJt+y9Oq6TNhL9hWXXPVBXLJtoeiOd+CX" + "uFMTD8XU2B1/jNhhcaeufnkcCu8MPqS5unvVa+RD1vXejo8iY+amwYy9sllj3FuX1e/iE9p7yywgzlPOY9jM6BczXsYGqnK4e8u+" + "swLP3N0JaYsrb12u+aY009qtbks4IimU3GNtLKh7OiQR6j2gjiN53Sw3YHon9pIttKreSbQJ2lGTT3PH2sNtwrpbrPu0dU/cIXSK" + "jICXwHucMgK+M+DtPefonJbpQD4aj2X0kNe2eWyGsb4nJ4hrOj4SxG0gDjXO46R++S+KZDSATxKW4DPgczRuRKcpvm1ja/Bc2YqO" + "o09uId/xyR0YnkyDMdySEZFEjGPxjWrDKPuJKFc0CH5UG8ameMvXb+cIxzVh7EPBcnBEfZ4+9qWTIr5TR0sYrya2OsQwleI+VOti" + "acQUruajW3Ch8Tq5xIWQIfQxLVqmAH2k+yFQ/y/i+ejBngWzT+KPCOuLstu7iO3rsht5OzDR7QOfC9vcJN/4HciTDlLselPh1Yrr" + "sWMdaSaHhjqt8GiCiA+rQiYHcpxVPB6rp6WzHfPlZSJtebwYyhZsE+PrN5e2Ed4ijTYRbZFDq0bhpuXQng6Snd6pDU3KI8tJLHqW" + "WXkm6B/QeuoYkeyPyoox2CSDDmVw8vOfXDl+xQ+AvWJ7z/xDAb8g7mcydLBhSH6RKZOQdolNpj6JtfqWn8bBtiKUxuNKWmO3/4YZ" + "jueyt5Sm7CDiuIEHKbZwuy3MTAY1X6ZRnqMK1oGHV7uHyck7kY4JelzlkuIXrsEDUO/FLmy+WZldyrP8QcL4lwsQpuwGecYutdcP" + "JZzQAy3x5o++A2Qfuktkthzyzj5SBdusR5GCFb2XGay3TLI3qZlVXQnkDMajw3oxBFBeMVoSVmZtgiSsRtX+NaCOiP7R/So4w7Dx" + "xRCQ57MGopFXp0uE/MDI98n5AdUMcZ6QN8u2jkL5qIPsmcLeI99nB7trXiTWWn0QMf361ANRZdWJsonIP+hKADGZA8LlFMNHmkhF" + "O/tu5nY6UhPE6/vkITTTJfvcc0gaERuC9HyDKzg/xNexsjoCwqk6+iiYFZfGu0qtG38b6c3X5hw0xj3e9bEPw//hKhztZ4FMUUM5" + "zxn1tVgeOZqPsnLnmvC7jkG8Mb24SbxR4o134oRk/0HrlQRKK3QggZ4kxZTFoe7L3/vRvA3PF7uVsrxsE9E2dHKShMDPvlAE8hik" + "L3mkJoxMQRDx7shwcmiY6DArcQynm2Yng2iLf4wVMS9L4c9UaYgpejPvA9kt3eaoaEfx3cqCn8v3LQt1kK/5YEl5Lj4h1i2qUPu4" + "jg19YtvFMS4pRwYGxFrXcNdwryUpv5ZeQqixWc/SDOfHTGlRtpFvwtGTTHf6OwkzO2G+djdGwzTQDyJlx9sa7QrS1ODiRrSbp7Ap" + "87hCnJiCTD3AgqaHxZNRiqfd8JMs6uQPeIuFfgfjedlVjeZyxQNoaUhv27J/XuMPZtMcdf1KCD+IWGkC3JlO/svyd79jb7/iRxs8" + "AXftQP4ijJ+zLxpH0L5/NHRnCBTWPWKXX/aLg6joX8reKmbkRb2ajZedE98/wWKyYLKi2EKk6A4HsiwWI5iTYLbSfElXHhvhLng8" + "L4zfuHbJe/EE3kyKWHxBXtC6ta5g17FvQoxxMHEsnpbvox2tP6Cjt1PVEFUXDAm0h1kBIgmC/QeXPejO4Y1rv38lGwKAkxWEVtj3" + "954siLDNDzGg5rjHWf/Szh0Qraht2gqvFWIl3iyHdGDD0rIhjzV9wXYArexgXNhz3DpEHrcdb2nlIOeYgCrJuZ2cIz0Au+1BS8nG" + "jHcjyY5RsqSbe5bsSUoUyV363sp9b3Dc1bHAxeSp4zj0J16vM2Ykajc+aDUVwhmUeuJDHlo6o9aBSEvsot2KiIYC3dA4/gx9YjSO" + "DmL1qURmi36sdR5sHcxTnZ8mWNOkVg/t3KhmB21dO1aiw4D1Kkos4njsmj3sFqPTH50HZOjwuA/IyufEJ28uGXerB5JBIxn8y//5" + "/6/rNFZ9ZwQA",
  5: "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"
};

// src/platform/actions.ts
var DOMAIN_NAMES = {
  1: "إنجاز الطلاب",
  2: "النمو الشخصي",
  3: "التدريس والتقويم",
  4: "مناخ المدرسة وبيئة التعلم",
  5: "القيادة والإدارة والحوكمة",
  6: "عام — أقسام الملف الأخرى والتحقق"
};
var DOMAIN_ORDINALS = {
  1: "الأول",
  2: "الثاني",
  3: "الثالث",
  4: "الرابع",
  5: "الخامس"
};
function accessLabel(role, domainId, fallback = "") {
  if (role === "owner")
    return "دعم فني";
  if (role === "manager")
    return "المدير";
  if (role === "domain" && domainId == null)
    return "مسؤولو المجالات — الكود الموحد";
  if (domainId != null && DOMAIN_NAMES[domainId]) {
    return `المجال ${DOMAIN_ORDINALS[domainId]}: ${DOMAIN_NAMES[domainId]}`;
  }
  return fallback;
}
var PBKDF2_ITERATIONS = 210000;
var KEY_ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
function b64encode(bytes) {
  let s = "";
  for (let i = 0;i < bytes.length; i += 32768) {
    s += String.fromCharCode(...bytes.subarray(i, i + 32768));
  }
  return btoa(s);
}
function b64decode(b64) {
  const s = atob(b64);
  const out = new Uint8Array(s.length);
  for (let i = 0;i < s.length; i++)
    out[i] = s.charCodeAt(i);
  return out;
}
async function sha256Hex(text) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function deriveKek(key, saltB64) {
  const material = await crypto.subtle.importKey("raw", new TextEncoder().encode(key), "PBKDF2", false, ["deriveKey"]);
  return crypto.subtle.deriveKey({ name: "PBKDF2", salt: b64decode(saltB64), iterations: PBKDF2_ITERATIONS, hash: "SHA-256" }, material, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
}
async function aesEncrypt(key, plain) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plain);
  return { iv: b64encode(iv), ct: b64encode(new Uint8Array(ct)) };
}
function generateKey(prefix) {
  const bytes = crypto.getRandomValues(new Uint8Array(28));
  const chars = [...bytes].map((b) => KEY_ALPHABET[b % KEY_ALPHABET.length]).join("");
  const groups = [chars.slice(0, 7), chars.slice(7, 14), chars.slice(14, 21), chars.slice(21, 28)];
  return `${prefix}-${groups.join("-")}`;
}
function normalizeKey(key) {
  const cleaned = key.replace(/[\u200b-\u200f\ufeff]/g, "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[\u2010-\u2015\u2212_]/g, "-").trim().replace(/^["'«»\[\](){}<>]+|["'«»\[\](){}<>]+$/g, "").toUpperCase().replace(/\s+/g, "");
  const compact = cleaned.replace(/-/g, "");
  if ((cleaned.match(/-/g)?.length ?? 0) < 4 && /^[A-Z]{3}[A-Z0-9]{28}$/.test(compact)) {
    return `${compact.slice(0, 3)}-${compact.slice(3, 10)}-${compact.slice(10, 17)}-${compact.slice(17, 24)}-${compact.slice(24, 31)}`;
  }
  if ((cleaned.match(/-/g)?.length ?? 0) < 2 && /^[A-Z]{3}[A-Z0-9]{14}$/.test(compact)) {
    return `${compact.slice(0, 3)}-${compact.slice(3, 10)}-${compact.slice(10, 17)}`;
  }
  return cleaned;
}
var failedAttemptsByKey = new Map;
var recentFailures = [];
var SYNC_SERVER_LIMIT_MESSAGE = "خادم مزامنة المنصة وصل حد القراءة اليومي المجاني وتوقف مؤقتاً، ويعود تلقائياً الساعة 4 فجراً بتوقيت مسقط. كودك صحيح وعملكم المحفوظ لم يُمس؛ إن دخلت المنصة من هذا الجهاز قبلاً فادخل بمفتاحك نفسه وستعمل من نسخة جهازك وتحفظ فيها حتى يعود الخادم.";
function isDbLimitError(err) {
  const message = err instanceof Error ? err.message : String(err ?? "");
  return /Failed query|free tier|row read limit|D1.*limit|exceeded.*limit/i.test(message);
}
async function authenticate(ctx, rawKey) {
  const now = Date.now();
  const key = normalizeKey(rawKey);
  const hash = await sha256Hex(key);
  const attempts = (failedAttemptsByKey.get(hash) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  if (attempts.length >= 30) {
    failedAttemptsByKey.set(hash, attempts);
    throw new Error("محاولات كثيرة غير صحيحة. انتظر قليلاً ثم حاول مرة أخرى.");
  }
  const db = ctx.db();
  let rows;
  try {
    rows = await db.select().from(accessKeys).where(eq(accessKeys.keyHash, hash));
  } catch (err) {
    if (isDbLimitError(err))
      throw new Error(SYNC_SERVER_LIMIT_MESSAGE);
    throw err;
  }
  const row = rows[0];
  if (!row) {
    attempts.push(now);
    recentFailures.push(now);
    while (recentFailures.length && now - (recentFailures[0] ?? now) >= 10 * 60 * 1000) {
      recentFailures.shift();
    }
    if (recentFailures.length >= 60) {
      await new Promise((resolve) => setTimeout(resolve, 3000));
    }
    failedAttemptsByKey.set(hash, attempts);
    if (failedAttemptsByKey.size > 1000) {
      for (const [h, ts] of failedAttemptsByKey) {
        if (ts.every((t) => now - t >= 10 * 60 * 1000))
          failedAttemptsByKey.delete(h);
      }
    }
    throw new Error("المفتاح غير صحيح. تأكد من نسخه كاملاً كما وصلك ثم حاول مرة أخرى.");
  }
  failedAttemptsByKey.delete(hash);
  return row;
}
function canAccessDomain(access, domainId) {
  if (access.role === "manager" || access.role === "owner")
    return true;
  if (access.domainId == null)
    return domainId >= 1 && domainId <= 5;
  return access.domainId === domainId;
}
function requireDomain(access, domainId) {
  if (!canAccessDomain(access, domainId)) {
    throw new Error("هذا المفتاح لا يفتح هذا المجال.");
  }
}
async function readSettings(ctx) {
  const db = ctx.db();
  const rows = await db.select().from(settings);
  return new Map(rows.map((r) => [r.key, r.value]));
}
async function writeSetting(ctx, key, value) {
  const db = ctx.db();
  const existing = await db.select().from(settings).where(eq(settings.key, key));
  if (existing.length > 0) {
    await db.update(settings).set({ value }).where(eq(settings.key, key));
  } else {
    await db.insert(settings).values({ key, value });
  }
}
function storedContentVersion(settings2, domainId) {
  const parsed = Number(settings2.get(`content_version_${domainId}`) ?? "1");
  return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
}
var LIBRARY_VERSION = 9;
function storedLibraryVersion(settings2, domainId) {
  const parsed = Number(settings2.get(`library_version_${domainId}`) ?? "1");
  return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
}
var DEFAULT_TEAM_ROSTER = [
  { name: "الإنجاز الدراسي", members: ["أحمد درويش"] },
  { name: "النمو الشخصي", members: ["محمد بن سليمان", "عبدالله يوسف عبدالله", "علي أحمد خادم"] },
  {
    name: "التدريس والتقويم",
    members: ["علي سالم", "حسن هلال", "عبدالله أحمد عبدالله", "إسماعيل محمود", "إبراهيم صلاح"]
  },
  { name: "مناخ المدرسة وبيئة التعلم", members: ["علي حسن", "مصطفى"] },
  { name: "القيادة والإدارة والحوكمة", members: ["يوسف"] }
];
var teamDomainSchema = object({
  name: string2().trim().min(1).max(80),
  members: array(string2().trim().min(1).max(80)).max(30)
});
var teamRosterResponse = object({
  domains: array(teamDomainSchema),
  updatedAt: string2(),
  updatedByRole: string2()
});
async function readTeamRoster(ctx) {
  const settings2 = await readSettings(ctx);
  const raw = settings2.get("team_roster");
  if (raw) {
    try {
      const parsed = teamRosterResponse.parse(JSON.parse(raw));
      if (parsed.domains.length > 0)
        return parsed;
    } catch {}
  }
  return { domains: DEFAULT_TEAM_ROSTER, updatedAt: "", updatedByRole: "" };
}
var domainBundle = object({
  domainId: number2(),
  name: string2(),
  locked: boolean2(),
  dataIv: string2(),
  dataCt: string2(),
  libraryIv: string2(),
  libraryCt: string2(),
  wrappedIv: string2(),
  wrappedDek: string2()
});
var SHARED_REPORT_FILE_URL = "";
var GITHUB_PLATFORM_URL = "https://strategy-in-two-minutes.pages.dev/self-eval/";
var DEFAULT_SYNC_SERVER_URL = "https://strategy-in-two-minutes.pages.dev/self-eval-sync";
function validSyncServerUrl(raw) {
  let base;
  try {
    base = new URL(raw);
  } catch {
    return null;
  }
  const localTest = base.protocol === "http:" && (base.hostname === "127.0.0.1" || base.hostname === "localhost");
  const ownSyncServer = base.protocol === "https:" && base.hostname.endsWith(".remosh137.workers.dev");
  const ownGateway = base.protocol === "https:" && base.hostname === "strategy-in-two-minutes.pages.dev" && base.pathname.replace(/\/$/, "") === "/self-eval-sync";
  return ownSyncServer || ownGateway || localTest ? base : null;
}
function syncServerBaseString(base) {
  return `${base.origin}${base.pathname.replace(/\/$/, "")}`;
}
var legacyFreshnessCache = new Map;
var Actions = {
  platformStatus: defineAction({
    description: "Reports whether the platform is initialized, whether generated keys still await the owner's receipt, and whether support activated opening the GitHub link from the old Muse copy (only after sync, download and data were verified live in the browser; the browser re-checks GitHub and its sync server live on every open before forwarding).",
    request: object({}),
    response: object({
      initialized: boolean2(),
      keysPending: boolean2(),
      isOwnerViewer: boolean2(),
      githubReady: boolean2(),
      githubActivated: boolean2(),
      githubServerUrl: string2(),
      githubUrl: string2(),
      githubActivatedAt: string2(),
      githubCheckNote: string2()
    }),
    async handler(ctx) {
      const db = ctx.db();
      const keys = await db.select().from(accessKeys);
      const vault = await db.select().from(keyVault);
      const settings2 = await readSettings(ctx);
      const activated = settings2.get("github_migration_ready") === "1";
      const serverUrl = settings2.get("github_migration_server") || DEFAULT_SYNC_SERVER_URL;
      return {
        initialized: keys.length > 0,
        keysPending: vault.length > 0,
        isOwnerViewer: ctx.viewer?.isOwner === true,
        githubReady: activated,
        githubActivated: activated,
        githubServerUrl: serverUrl,
        githubUrl: GITHUB_PLATFORM_URL,
        githubActivatedAt: settings2.get("github_migration_activated_at") ?? "",
        githubCheckNote: ""
      };
    }
  }),
  initializePlatform: defineAction({
    description: "One-time setup: generates the three access keys (one unified code for all five domains, manager, technical support) and stores each domain's data and library slice encrypted under its own domain key.",
    request: object({}),
    response: object({ initialized: boolean2(), alreadyInitialized: boolean2() }),
    async handler(ctx) {
      if (ctx.viewer?.isOwner !== true)
        throw new Error("هذه الشاشة لصاحب المنصة فقط.");
      const db = ctx.db();
      const existing = await db.select().from(accessKeys);
      if (existing.length > 0)
        return { initialized: true, alreadyInitialized: true };
      const specs = [
        { role: "domain", domainId: null, label: "مسؤولو المجالات — الكود الموحد", prefix: "DOM" },
        { role: "manager", domainId: null, label: "المدير", prefix: "MGR" },
        { role: "owner", domainId: null, label: "دعم فني", prefix: "SUP" }
      ];
      const created = [];
      for (const spec of specs) {
        const plainKey = generateKey(spec.prefix);
        const salt = b64encode(crypto.getRandomValues(new Uint8Array(16)));
        const [row] = await db.insert(accessKeys).values({
          role: spec.role,
          domainId: spec.domainId,
          label: spec.label,
          keyHash: await sha256Hex(normalizeKey(plainKey)),
          salt
        }).returning();
        if (!row)
          throw new Error("تعذر إنشاء المفاتيح.");
        await db.insert(keyVault).values({ accessKeyId: row.id, plainKey });
        created.push({ row, plainKey });
      }
      for (const seed of SEED_DOMAINS) {
        const dekBytes = crypto.getRandomValues(new Uint8Array(32));
        const dek = await crypto.subtle.importKey("raw", dekBytes, "AES-GCM", false, ["encrypt", "decrypt"]);
        const data = await aesEncrypt(dek, b64decode(seed.dataGzipB64));
        const library = await aesEncrypt(dek, b64decode(seed.libraryGzipB64));
        await db.insert(domainPayloads).values([
          { domainId: seed.domainId, kind: "data", iv: data.iv, ciphertext: data.ct },
          { domainId: seed.domainId, kind: "library", iv: library.iv, ciphertext: library.ct }
        ]);
        await db.insert(domainState).values({ domainId: seed.domainId, locked: 0 });
        for (const { row, plainKey } of created) {
          if (!canAccessDomain(row, seed.domainId))
            continue;
          const kek = await deriveKek(normalizeKey(plainKey), row.salt);
          const wrapped = await aesEncrypt(kek, dekBytes);
          await db.insert(wrappedKeys).values({
            domainId: seed.domainId,
            accessKeyId: row.id,
            iv: wrapped.iv,
            wrappedDek: wrapped.ct
          });
        }
        if (seed.domainId <= 5) {
          await writeSetting(ctx, `content_version_${seed.domainId}`, String(CONTENT_VERSION));
          await writeSetting(ctx, `content_updated_at_${seed.domainId}`, new Date().toISOString());
        }
      }
      ctx.invalidateQueries();
      return { initialized: true, alreadyInitialized: false };
    }
  }),
  keyFingerprints: defineAction({
    description: "Returns only the first 8 hex characters of each access key's stored hash, by role, to the artifact owner viewer, so the original and the mirror can be compared without revealing any key value.",
    request: object({}),
    response: object({
      keys: array(object({
        role: string2(),
        domainId: number2().nullable(),
        label: string2(),
        hash8: string2()
      }))
    }),
    async handler(ctx) {
      if (ctx.viewer?.isOwner !== true)
        throw new Error("هذه الشاشة لصاحب المنصة فقط.");
      const db = ctx.db();
      const rows = await db.select().from(accessKeys);
      return {
        keys: rows.map((r) => ({
          role: r.role,
          domainId: r.domainId,
          label: r.label,
          hash8: r.keyHash.slice(0, 8)
        }))
      };
    }
  }),
  getPendingKeys: defineAction({
    description: "Returns the generated access keys once, only to the artifact owner viewer, until receipt is confirmed.",
    request: object({}),
    response: object({
      keys: array(object({ role: string2(), domainId: number2().nullable(), label: string2(), key: string2() }))
    }),
    async handler(ctx) {
      if (ctx.viewer?.isOwner !== true)
        throw new Error("هذه الشاشة لصاحب المنصة فقط.");
      const db = ctx.db();
      const vault = await db.select().from(keyVault);
      const access = await db.select().from(accessKeys);
      const byId = new Map(access.map((a) => [a.id, a]));
      return {
        keys: vault.flatMap((v) => {
          const a = byId.get(v.accessKeyId);
          return a ? [{ role: a.role, domainId: a.domainId, label: accessLabel(a.role, a.domainId, a.label), key: v.plainKey }] : [];
        })
      };
    }
  }),
  confirmKeysReceived: defineAction({
    description: "Deletes the plain-text key copies after the owner confirms saving them outside the platform.",
    request: object({}),
    response: object({ ok: boolean2() }),
    async handler(ctx) {
      if (ctx.viewer?.isOwner !== true)
        throw new Error("هذه الشاشة لصاحب المنصة فقط.");
      const db = ctx.db();
      await db.delete(keyVault);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  getSharedReportFile: defineAction({
    description: "Returns the shared self-evaluation report file link to a verified key holder allowed into that domain, for the «فتح ملف التقرير المشترك» button inside each domain.",
    request: object({ key: string2().min(4).max(80), domainId: number2().int().min(1).max(5) }),
    response: object({ url: string2() }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      requireDomain(access, args.domainId);
      const url = ctx.__sharedReportFileUrl || SHARED_REPORT_FILE_URL;
      if (!url) {
        throw new Error("رابط الملف المشترك غير مضبوط على خادم المزامنة بعد. يضبطه دعم فني في إعدادات الخادم مرة واحدة، وبقية المنصة تعمل كما هي.");
      }
      return { url };
    }
  }),
  login: defineAction({
    description: "Verifies an access key, records the successful entry (name, role, domain, time — never the key), and returns the encrypted domain bundles that key is allowed to open.",
    request: object({ key: string2().min(4).max(80), name: string2().trim().max(80).optional() }),
    response: object({
      role: string2(),
      domainId: number2().nullable(),
      label: string2(),
      salt: string2(),
      settings: record(string2(), string2()),
      domains: array(domainBundle),
      legacyDomainKeyCount: number2(),
      hasUnifiedDomainCode: boolean2()
    }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      const db = ctx.db();
      const payloads = await db.select().from(domainPayloads);
      const wrapped = await db.select().from(wrappedKeys).where(eq(wrappedKeys.accessKeyId, access.id));
      const states = await db.select().from(domainState);
      const settingRows = await db.select().from(settings);
      const names = new Map(Object.entries(DOMAIN_NAMES).map(([id, name]) => [Number(id), name]));
      const domains = wrapped.flatMap((w) => {
        const data = payloads.find((p) => p.domainId === w.domainId && p.kind === "data");
        const library = payloads.find((p) => p.domainId === w.domainId && p.kind === "library");
        if (!data || !library)
          return [];
        return [
          {
            domainId: w.domainId,
            name: names.get(w.domainId) ?? `المجال ${w.domainId}`,
            locked: states.find((s) => s.domainId === w.domainId)?.locked === 1,
            dataIv: data.iv,
            dataCt: data.ciphertext,
            libraryIv: library.iv,
            libraryCt: library.ciphertext,
            wrappedIv: w.iv,
            wrappedDek: w.wrappedDek
          }
        ];
      });
      domains.sort((a, b) => a.domainId - b.domainId);
      const typedName = (args.name ?? "").trim();
      await db.insert(loginEvents).values({
        name: access.role === "owner" ? "دعم فني" : typedName,
        role: access.role,
        domainId: access.domainId,
        label: accessLabel(access.role, access.domainId, access.label)
      });
      const allAccess = await db.select().from(accessKeys);
      const domainAccessRows = allAccess.filter((a) => a.role === "domain");
      return {
        role: access.role,
        domainId: access.domainId,
        label: accessLabel(access.role, access.domainId, access.label),
        salt: access.salt,
        settings: Object.fromEntries(settingRows.map((s) => [s.key, s.value])),
        domains,
        legacyDomainKeyCount: domainAccessRows.filter((a) => a.domainId != null).length,
        hasUnifiedDomainCode: domainAccessRows.some((a) => a.domainId == null)
      };
    }
  }),
  freshnessStatus: defineAction({
    description: "Returns the sync version, and — only when it changed since the caller's known version — the current feature settings and each accessible domain's lock state and latest entry marker, so an open session can prove its data is current without logging in again or scanning whole tables on every poll.",
    request: object({
      key: string2().min(4).max(80),
      knownVersion: number2().int().min(0).optional()
    }),
    response: object({
      serverTime: string2(),
      version: number2(),
      unchanged: boolean2(),
      settings: record(string2(), string2()),
      domains: array(object({
        domainId: number2(),
        locked: boolean2(),
        entryCount: number2(),
        latestEntryId: number2().nullable()
      }))
    }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      const db = ctx.db();
      let version = 0;
      try {
        const metaRows = await db.select().from(syncMeta).where(eq(syncMeta.id, 1));
        if (metaRows[0]) {
          version = metaRows[0].version;
        } else {
          await db.insert(syncMeta).values({ id: 1, version: 0 });
        }
      } catch (err) {
        if (isDbLimitError(err))
          throw new Error(SYNC_SERVER_LIMIT_MESSAGE);
        version = 0;
      }
      if (args.knownVersion !== undefined && args.knownVersion === version) {
        return {
          serverTime: new Date().toISOString(),
          version,
          unchanged: true,
          settings: {},
          domains: []
        };
      }
      const cacheKey = `${access.role}:${access.domainId ?? "all"}`;
      const cached = legacyFreshnessCache.get(cacheKey);
      if (args.knownVersion === undefined && cached && cached.version === version && Date.now() - cached.at < 4000) {
        return { ...cached.body, serverTime: new Date().toISOString() };
      }
      const states = await db.select().from(domainState).orderBy(asc(domainState.domainId));
      const settingRows = await db.select().from(settings);
      const entryAgg = await db.select({
        domainId: entries.domainId,
        entryCount: count(),
        latestEntryId: max(entries.id)
      }).from(entries).groupBy(entries.domainId);
      const aggByDomain = new Map(entryAgg.map((row) => [row.domainId, row]));
      const domains = states.filter((state) => canAccessDomain(access, state.domainId)).map((state) => {
        const own = aggByDomain.get(state.domainId);
        return {
          domainId: state.domainId,
          locked: state.locked === 1,
          entryCount: own?.entryCount ?? 0,
          latestEntryId: own?.latestEntryId ?? null
        };
      });
      const body = {
        serverTime: new Date().toISOString(),
        version,
        unchanged: false,
        settings: Object.fromEntries(settingRows.map((row) => [row.key, row.value])),
        domains
      };
      if (args.knownVersion === undefined) {
        legacyFreshnessCache.set(cacheKey, { version, at: Date.now(), body });
      }
      return body;
    }
  }),
  listLoginEvents: defineAction({
    description: "Lists recorded successful logins (name, role, domain, time) for the activity report; the the support key only.",
    request: object({ key: string2().min(4).max(80) }),
    response: object({
      events: array(object({
        id: number2(),
        name: string2(),
        role: string2(),
        domainId: number2().nullable(),
        label: string2(),
        createdAt: string2()
      }))
    }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role === "domain") {
        throw new Error("تقرير نشاط المنصة وسجل الدخول للمدير ودعم فني فقط.");
      }
      const db = ctx.db();
      const rows = await db.select().from(loginEvents).orderBy(desc(loginEvents.id)).limit(1e4);
      return {
        events: rows.reverse().map((r) => ({
          id: r.id,
          name: r.name,
          role: r.role,
          domainId: r.domainId,
          label: accessLabel(r.role, r.domainId, r.label),
          createdAt: r.createdAt.toISOString()
        }))
      };
    }
  }),
  listEntries: defineAction({
    description: "Lists encrypted reviewer entries for one domain the key may access, oldest first.",
    request: object({ key: string2().min(4).max(80), domainId: number2().int().min(1).max(6) }),
    response: object({
      entries: array(object({
        id: number2(),
        kind: string2(),
        status: string2(),
        indicator: string2(),
        rowKey: string2(),
        targetEntryId: number2().nullable(),
        authorRole: string2(),
        iv: string2(),
        ciphertext: string2(),
        createdAt: string2()
      }))
    }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      requireDomain(access, args.domainId);
      const db = ctx.db();
      const rows = await db.select().from(entries).where(eq(entries.domainId, args.domainId)).orderBy(asc(entries.id));
      return {
        entries: rows.map((r) => ({
          id: r.id,
          kind: r.kind,
          status: r.status,
          indicator: r.indicator,
          rowKey: r.rowKey,
          targetEntryId: r.targetEntryId,
          authorRole: r.authorRole,
          iv: r.iv,
          ciphertext: r.ciphertext,
          createdAt: r.createdAt.toISOString()
        }))
      };
    }
  }),
  addEntry: defineAction({
    description: "Stores one encrypted reviewer entry (edit, addition, deletion, decision) after enforcing role and domain permissions.",
    request: object({
      key: string2().min(4).max(80),
      domainId: number2().int().min(1).max(6),
      kind: _enum(["edit", "add", "delete", "restore", "final_delete", "conflict_decision", "manager_decision", "note", "workflow", "indicator_send", "section_edit", "transfer_order", "transfer_reopen", "domain_discharge", "key_rotation", "bulk_save", "bulk_decision"]),
      status: _enum(["saved", "approved", "discussion", "returned"]),
      indicator: string2().max(20).default(""),
      rowKey: string2().max(120).default(""),
      targetEntryId: number2().int().nullable().default(null),
      iv: string2().min(8).max(64),
      ciphertext: string2().min(8).max(200000)
    }),
    response: object({ id: number2(), createdAt: string2() }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      requireDomain(access, args.domainId);
      const db = ctx.db();
      const stateRows = await db.select().from(domainState).where(eq(domainState.domainId, args.domainId));
      const locked = stateRows[0]?.locked === 1;
      if (locked && access.role !== "owner") {
        throw new Error("التعديل في هذا المجال متوقف حالياً بقرار دعم فني. العرض متاح.");
      }
      if ((args.kind === "transfer_order" || args.kind === "transfer_reopen" || args.kind === "domain_discharge" || args.kind === "key_rotation") && access.role === "domain") {
        throw new Error("هذه الخطوة لدعم فني والمدير فقط.");
      }
      let transferLockAcquired = false;
      if (args.kind === "transfer_order") {
        const prior = await db.select().from(entries).where(eq(entries.domainId, 6)).orderBy(asc(entries.id));
        const latestTransfer = [...prior].reverse().find((e) => e.kind === "transfer_order" || e.kind === "transfer_reopen");
        if (latestTransfer?.kind === "transfer_order") {
          throw new Error("صدر طلب نقل البيانات المعتمدة إلى الملف المشترك من قبل، ولا يمكن تكراره. أعد فتح النقل مع بيان السبب كتابةً أولاً.");
        }
        try {
          await db.insert(settings).values({
            key: "transfer_lock",
            value: `${access.role}:${new Date().toISOString()}`
          });
          transferLockAcquired = true;
        } catch {
          throw new Error("صدر طلب نقل البيانات المعتمدة إلى الملف المشترك من قبل، ولا يمكن تكراره. أعد فتح النقل مع بيان السبب كتابةً أولاً.");
        }
      }
      if (args.kind === "final_delete" && access.role !== "owner") {
        throw new Error("الحذف النهائي لدعم فني فقط.");
      }
      if (args.kind === "manager_decision" && access.role === "domain") {
        throw new Error("اعتماد المدير أو إرجاعه من اختصاص المدير ودعم فني فقط.");
      }
      if (args.kind === "bulk_decision" && access.role === "domain") {
        throw new Error("قرار الحفظ الجماعي من اختصاص المدير فقط.");
      }
      if (args.kind === "bulk_save") {
        const wfRows = await db.select().from(entries).where(eq(entries.domainId, args.domainId)).orderBy(asc(entries.id));
        const settings2 = await readSettings(ctx);
        const contentUpdatedAt = settings2.get(`content_updated_at_${args.domainId}`);
        const latestWorkflow = [...wfRows].reverse().find((e) => e.kind === "workflow" && (!contentUpdatedAt || e.createdAt.toISOString() >= contentUpdatedAt));
        if (latestWorkflow && (latestWorkflow.status === "saved" || latestWorkflow.status === "approved")) {
          throw new Error(latestWorkflow.status === "approved" ? "هذا المجال معتمد من المدير وجاهز للنقل إلى الملف المشترك، فلا يُحفظ جماعياً فوقه." : "هذا المجال مرسل إلى المدير أصلاً وبانتظار قراره، فلا يُحفظ جماعياً مرة أخرى قبل قراره.");
        }
      }
      if (args.kind === "indicator_send" && !args.rowKey.trim()) {
        throw new Error("إرسال المؤشر يحتاج تحديد المؤشر نفسه. حدّث الصفحة ثم حاول مرة أخرى.");
      }
      if (args.kind === "workflow") {
        if ((args.status === "approved" || args.status === "returned") && access.role === "domain") {
          throw new Error("اعتماد المدير أو إرجاعه من اختصاص المدير ودعم فني فقط.");
        }
      } else if (access.role === "domain" && args.kind !== "note") {
        const wf = await db.select().from(entries).where(eq(entries.domainId, args.domainId)).orderBy(asc(entries.id));
        const settings2 = await readSettings(ctx);
        const contentUpdatedAt = settings2.get(`content_updated_at_${args.domainId}`);
        const latestWorkflow = [...wf].reverse().find((e) => e.kind === "workflow" && (!contentUpdatedAt || e.createdAt.toISOString() >= contentUpdatedAt));
        if (latestWorkflow && (latestWorkflow.status === "saved" || latestWorkflow.status === "approved")) {
          throw new Error(latestWorkflow.status === "approved" ? "هذا المجال معتمد من المدير وجاهز للنقل إلى الملف المشترك، فالتعديل متوقف." : "أُرسل هذا المجال إلى المدير، فتعديلك متوقف حتى يعيده المدير بملاحظة.");
        }
      }
      let row;
      try {
        [row] = await db.insert(entries).values({
          domainId: args.domainId,
          kind: args.kind,
          status: args.status,
          indicator: args.indicator,
          rowKey: args.kind === "indicator_send" ? args.rowKey : "",
          targetEntryId: args.targetEntryId,
          authorRole: access.role,
          iv: args.iv,
          ciphertext: args.ciphertext
        }).returning();
      } catch (err) {
        if (transferLockAcquired) {
          await db.delete(settings).where(eq(settings.key, "transfer_lock")).catch(() => {
            return;
          });
        }
        throw err;
      }
      if (!row) {
        if (transferLockAcquired) {
          await db.delete(settings).where(eq(settings.key, "transfer_lock")).catch(() => {
            return;
          });
        }
        throw new Error("لم يصل الحفظ. حاول مرة أخرى.");
      }
      const [stored] = await db.select().from(entries).where(eq(entries.id, row.id));
      if (!stored || stored.domainId !== args.domainId || stored.kind !== args.kind || stored.status !== args.status || stored.iv !== args.iv || stored.ciphertext !== args.ciphertext) {
        if (transferLockAcquired) {
          await db.delete(settings).where(eq(settings.key, "transfer_lock")).catch(() => {
            return;
          });
        }
        throw new Error("لم يتأكد حفظ التعديل في قاعدة البيانات، فلم نعتبره محفوظاً. مسودتك باقية على جهازك كما هي، اضغط الحفظ مرة أخرى.");
      }
      if (args.kind === "workflow" && args.status === "saved") {
        await db.delete(entries).where(and(eq(entries.domainId, args.domainId), eq(entries.kind, "workflow"), eq(entries.status, "saved"), ne(entries.id, row.id)));
      }
      if (args.kind === "indicator_send") {
        await db.delete(entries).where(and(eq(entries.domainId, args.domainId), eq(entries.kind, "indicator_send"), eq(entries.rowKey, args.rowKey), ne(entries.id, row.id)));
      }
      if (args.kind === "transfer_reopen") {
        await db.delete(settings).where(eq(settings.key, "transfer_lock"));
      }
      ctx.invalidateQueries();
      return { id: row.id, createdAt: row.createdAt.toISOString() };
    }
  }),
  setDomainLock: defineAction({
    description: "Stops or reopens editing in a domain; the support key holder's key only.",
    request: object({
      key: string2().min(4).max(80),
      domainId: number2().int().min(1).max(6),
      locked: boolean2()
    }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role !== "owner")
        throw new Error("إيقاف التعديل في المجال لدعم فني فقط.");
      const db = ctx.db();
      await db.update(domainState).set({ locked: args.locked ? 1 : 0 }).where(eq(domainState.domainId, args.domainId));
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  setSetting: defineAction({
    description: "Turns a platform feature (highlighting, proposals, library) on or off for everyone; the support key holder's key only.",
    request: object({
      key: string2().min(4).max(80),
      name: _enum(["highlights", "proposals", "library"]),
      value: _enum(["on", "off"])
    }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role !== "owner")
        throw new Error("تشغيل المزايا وإيقافها لدعم فني فقط.");
      const db = ctx.db();
      const existing = await db.select().from(settings).where(eq(settings.key, args.name));
      if (existing.length > 0) {
        await db.update(settings).set({ value: args.value }).where(eq(settings.key, args.name));
      } else {
        await db.insert(settings).values({ key: args.name, value: args.value });
      }
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  setSectionMap: defineAction({
    description: "Saves the official file sections (titles, fixed/editable state, responsible role); the support key holder's key only.",
    request: object({
      key: string2().min(4).max(80),
      mapJson: string2().min(2).max(50000)
    }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role !== "owner")
        throw new Error("أقسام الملف الرسمي يعدّلها دعم فني فقط.");
      JSON.parse(args.mapJson);
      const db = ctx.db();
      const existing = await db.select().from(settings).where(eq(settings.key, "section_map"));
      if (existing.length > 0) {
        await db.update(settings).set({ value: args.mapJson }).where(eq(settings.key, "section_map"));
      } else {
        await db.insert(settings).values({ key: "section_map", value: args.mapJson });
      }
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  getTeamRoster: defineAction({
    description: "Returns the self-evaluation team roster (the five domains and their members) shown to everyone on the login screen and inside the platform.",
    request: object({}),
    response: teamRosterResponse,
    async handler(ctx) {
      return readTeamRoster(ctx);
    }
  }),
  saveTeamRoster: defineAction({
    description: "Saves edited self-evaluation team data (domain names and member names); the manager and technical support keys only, and printing then uses the saved data.",
    request: object({
      key: string2().min(4).max(80),
      domains: array(teamDomainSchema).min(1).max(10)
    }),
    response: teamRosterResponse,
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role === "domain") {
        throw new Error("تعديل بيانات فريق التقويم الذاتي للمدير والدعم الفني فقط.");
      }
      const roster = {
        domains: args.domains.map((d) => ({
          name: d.name.trim(),
          members: d.members.map((m) => m.trim()).filter((m) => m.length > 0)
        })),
        updatedAt: new Date().toISOString(),
        updatedByRole: access.role
      };
      if (roster.domains.some((d) => d.name.length === 0)) {
        throw new Error("اسم المجال لا يكون فارغاً. اكتب اسم كل مجال ثم احفظ.");
      }
      await writeSetting(ctx, "team_roster", JSON.stringify(roster));
      ctx.invalidateQueries();
      return roster;
    }
  }),
  exportStatePackage: defineAction({
    description: "Exports every encrypted entry and discharge setting as a state package for the support key, so the mirror's workflow state can be restored from the original without touching saved entries there.",
    request: object({ key: string2().min(4).max(80) }),
    response: object({
      entries: array(object({
        domainId: number2(),
        kind: string2(),
        status: string2(),
        indicator: string2(),
        rowKey: string2(),
        authorRole: string2(),
        iv: string2(),
        ciphertext: string2(),
        createdAtMs: number2()
      })),
      settings: record(string2(), string2())
    }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role === "domain")
        throw new Error("تصدير حالة المنصة لدعم فني والمدير فقط.");
      const db = ctx.db();
      const rows = await db.select().from(entries);
      const allSettings = await readSettings(ctx);
      const settings2 = {};
      for (const [k, v] of allSettings) {
        if (k.startsWith("domain_discharge_"))
          settings2[k] = v;
      }
      return {
        entries: rows.map((r) => ({
          domainId: r.domainId,
          kind: r.kind,
          status: r.status,
          indicator: r.indicator,
          rowKey: r.rowKey,
          authorRole: r.authorRole,
          iv: r.iv,
          ciphertext: r.ciphertext,
          createdAtMs: r.createdAt.getTime()
        })),
        settings: settings2
      };
    }
  }),
  importStatePackage: defineAction({
    description: "Restores encrypted entries and discharge settings from a state package exported from the other copy, inserting only entries not already present so saved work on this copy is never overwritten or duplicated.",
    request: object({
      key: string2().min(4).max(80),
      entries: array(object({
        domainId: number2().int().min(1).max(6),
        kind: string2().min(1).max(40),
        status: string2().min(1).max(40),
        indicator: string2().max(20),
        rowKey: string2().max(200),
        authorRole: string2().min(1).max(20),
        iv: string2().min(8).max(64),
        ciphertext: string2().min(8).max(400000),
        createdAtMs: number2().int().min(0)
      })).max(5000),
      settings: record(string2(), string2()).default({})
    }),
    response: object({ inserted: number2(), skipped: number2() }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role === "domain")
        throw new Error("استعادة حالة المنصة لدعم فني والمدير فقط.");
      const db = ctx.db();
      const existing = await db.select().from(entries);
      const seen = new Set(existing.map((r) => `${r.domainId}|${r.kind}|${r.iv}|${r.ciphertext}`));
      let inserted = 0;
      let skipped = 0;
      const sorted = [...args.entries].sort((a, b) => a.createdAtMs - b.createdAtMs);
      for (const e of sorted) {
        const id = `${e.domainId}|${e.kind}|${e.iv}|${e.ciphertext}`;
        if (seen.has(id)) {
          skipped++;
          continue;
        }
        seen.add(id);
        await db.insert(entries).values({
          domainId: e.domainId,
          kind: e.kind,
          status: e.status,
          indicator: e.indicator,
          rowKey: e.rowKey,
          authorRole: e.authorRole,
          iv: e.iv,
          ciphertext: e.ciphertext,
          createdAt: new Date(e.createdAtMs)
        });
        inserted++;
      }
      const currentSettings = await readSettings(ctx);
      for (const [k, v] of Object.entries(args.settings)) {
        if (k.startsWith("domain_discharge_") && !currentSettings.has(k))
          await writeSetting(ctx, k, v);
      }
      ctx.invalidateQueries();
      return { inserted, skipped };
    }
  }),
  markManagerNotesSeen: defineAction({
    description: "Records server-side that the manager saw and closed the one-time notes on his domain's phrases, so they never show again on any device. Manager or support key only; phrase texts are untouched.",
    request: object({ key: string2().min(4).max(80) }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role !== "manager" && access.role !== "owner")
        throw new Error("إقفال ملاحظات المدير بكود المدير أو الدعم فقط.");
      const db = ctx.db();
      const existing = await db.select().from(settings).where(eq(settings.key, "manager_notes_seen"));
      if (existing.length > 0) {
        await db.update(settings).set({ value: "1" }).where(eq(settings.key, "manager_notes_seen"));
      } else {
        await db.insert(settings).values({ key: "manager_notes_seen", value: "1" });
      }
      return { ok: true };
    }
  }),
  pullStateFromOriginal: defineAction({
    description: "Pulls every encrypted entry from the original Muse copy server-to-server with the support or manager key and inserts only the entries missing on this copy, restoring approvals and sends without touching saved work.",
    request: object({ key: string2().min(4).max(80) }),
    response: object({
      inserted: number2(),
      skipped: number2(),
      perDomain: record(string2(), number2()),
      settingsImported: number2()
    }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role === "domain")
        throw new Error("نقل حالة المنصة لدعم فني والمدير فقط.");
      const ORIGINAL_ACTIONS = "https://muse.ai/s/mns-mrj-ltqwym-ldhty-rxn6xzxudxzxjxdqxz/aO7i_BcaqQvLu3LLgFJDsQv0lfi0x6gNlfvEwOfYVv8/actions";
      const callOriginal = async (action, actionArgs) => {
        const res = await fetch(ORIGINAL_ACTIONS, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            accept: "application/json",
            referer: "https://muse.ai/",
            origin: "https://muse.ai",
            "user-agent": "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36"
          },
          body: JSON.stringify({ action, args: actionArgs })
        });
        const body = await res.json().catch(() => null);
        if (!res.ok || !body || body.error || body.data === undefined) {
          throw new Error(`تعذر الوصول إلى خادم المنصة الأصلية (${action}): ${body?.error ?? res.status}. لم يُنقل شيء ولم يُمس أي إدخال.`);
        }
        return body.data;
      };
      const pulled = [];
      for (let domainId = 1;domainId <= 6; domainId++) {
        const data = await callOriginal("listEntries", { key: args.key, domainId });
        const list = data.entries ?? [];
        for (const e of list) {
          pulled.push({
            domainId,
            kind: String(e.kind ?? ""),
            status: String(e.status ?? ""),
            indicator: String(e.indicator ?? ""),
            rowKey: String(e.rowKey ?? ""),
            authorRole: String(e.authorRole ?? ""),
            iv: String(e.iv ?? ""),
            ciphertext: String(e.ciphertext ?? ""),
            createdAtMs: Date.parse(String(e.createdAt ?? "")) || 0
          });
        }
      }
      if (pulled.length === 0) {
        throw new Error("خادم المنصة الأصلية رد بلا أي إدخال، فلم يُنقل شيء. تحقق أن الكود هو كود الدعم أو المدير نفسه على الأصلية.");
      }
      const db = ctx.db();
      const existing = await db.select().from(entries);
      const seen = new Set(existing.map((r) => `${r.domainId}|${r.kind}|${r.iv}|${r.ciphertext}`));
      let inserted = 0;
      let skipped = 0;
      const perDomain = {};
      for (const e of [...pulled].sort((a, b) => a.createdAtMs - b.createdAtMs)) {
        const id = `${e.domainId}|${e.kind}|${e.iv}|${e.ciphertext}`;
        if (seen.has(id)) {
          skipped++;
          continue;
        }
        seen.add(id);
        await db.insert(entries).values({
          domainId: e.domainId,
          kind: e.kind,
          status: e.status,
          indicator: e.indicator,
          rowKey: e.rowKey,
          authorRole: e.authorRole,
          iv: e.iv,
          ciphertext: e.ciphertext,
          createdAt: new Date(e.createdAtMs)
        });
        inserted++;
        perDomain[String(e.domainId)] = (perDomain[String(e.domainId)] ?? 0) + 1;
      }
      let settingsImported = 0;
      try {
        const pkg = await callOriginal("exportStatePackage", { key: args.key });
        const settings2 = pkg.settings ?? {};
        const current = await readSettings(ctx);
        for (const [k, v] of Object.entries(settings2)) {
          if (k.startsWith("domain_discharge_") && !current.has(k)) {
            await writeSetting(ctx, k, v);
            settingsImported++;
          }
        }
      } catch {
        settingsImported = 0;
      }
      ctx.invalidateQueries();
      return { inserted, skipped, perDomain, settingsImported };
    }
  }),
  recordDomainDischarge: defineAction({
    description: "Records that one domain was discharged alone into the shared file (or reopens that discharge with a written reason); the manager and technical support keys only.",
    request: object({
      key: string2().min(4).max(80),
      domainId: number2().int().min(1).max(5),
      action: _enum(["discharged", "reopened"]),
      byName: string2().trim().min(1).max(80),
      rows: number2().int().min(0).max(500).default(0),
      note: string2().trim().max(500).default("")
    }),
    response: object({ ok: boolean2(), record: string2() }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role === "domain") {
        throw new Error("تفريغ مجال وحده أو إعادة فتح تفريغه للمدير والدعم الفني فقط.");
      }
      if (args.action === "reopened" && !args.note.trim()) {
        throw new Error("إعادة فتح تفريغ المجال تحتاج بيان السبب كتابةً.");
      }
      const settingKey = `domain_discharge_${args.domainId}`;
      const settings2 = await readSettings(ctx);
      const existingRaw = settings2.get(settingKey);
      let existing = null;
      if (existingRaw) {
        try {
          existing = JSON.parse(existingRaw);
        } catch {
          existing = null;
        }
      }
      if (args.action === "discharged" && existing?.status === "discharged" && existingRaw) {
        return { ok: true, record: existingRaw };
      }
      const record2 = {
        status: args.action,
        by: access.role === "owner" ? "دعم فني" : args.byName,
        role: access.role,
        at: new Date().toISOString(),
        rows: args.rows,
        note: args.note.trim(),
        history: [
          ...Array.isArray(existing?.history) ? existing.history : [],
          ...existing && existing.status ? [{ status: existing.status, at: existing.at ?? "" }] : []
        ].slice(-20)
      };
      const raw = JSON.stringify(record2);
      await writeSetting(ctx, settingKey, raw);
      ctx.invalidateQueries();
      return { ok: true, record: raw };
    }
  }),
  seedClimateDomainDischarge: defineAction({
    description: "Records once that the school-climate domain was completed and its phrases discharged into the shared file, so the manager sees it completed on the platform; never overwrites or repeats.",
    request: object({ key: string2().min(4).max(80).optional() }),
    response: object({ ok: boolean2(), seeded: boolean2() }),
    async handler(ctx, args) {
      const settings2 = await readSettings(ctx);
      if (settings2.get("domain_discharge_seed_climate") !== "done") {
        if (ctx.viewer?.isOwner !== true) {
          if (!args.key)
            throw new Error("تسجيل اكتمال المجال للمدير والدعم الفني فقط.");
          const access = await authenticate(ctx, args.key);
          if (access.role === "domain")
            throw new Error("تسجيل اكتمال المجال للمدير والدعم الفني فقط.");
        }
      }
      if (settings2.get("domain_discharge_seed_climate") === "done") {
        return { ok: true, seeded: false };
      }
      if (!settings2.get("domain_discharge_4")) {
        await writeSetting(ctx, "domain_discharge_4", JSON.stringify({
          status: "discharged",
          by: "مصطفى شعبان",
          role: "owner",
          at: "2026-12-27T11:44:05+04:00",
          dateOnly: true,
          rows: 13,
          note: "عبارات مجال مناخ المدرسة وبيئة التعلم الـ13 بأدلتها فُرّغت في ملف التقرير المشترك (9 جوانب إجادة و4 جوانب تحسين)، وسُجل اكتمال المجال على المنصة عند المدير بطلب مصطفى.",
          history: []
        }));
      }
      await writeSetting(ctx, "domain_discharge_seed_climate", "done");
      ctx.invalidateQueries();
      return { ok: true, seeded: true };
    }
  }),
  rotateKey: defineAction({
    description: "Reissues an access key (support and manager may reissue the unified domain code and each other's key, never their own), re-wrapping domain keys; issuing the unified code cancels every legacy per-domain key at once and the old key stops working immediately.",
    request: object({
      key: string2().min(4).max(80),
      targetRole: _enum(["domain", "manager", "owner"]),
      targetDomainId: number2().int().min(1).max(5).nullable(),
      newKeyHash: string2().length(64),
      newSalt: string2().min(8).max(64),
      wrapped: array(object({ domainId: number2().int().min(1).max(6), iv: string2().min(8).max(64), wrappedDek: string2().min(8).max(200) }))
    }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role === "domain")
        throw new Error("إعادة إصدار المفاتيح لدعم فني والمدير فقط.");
      if (args.targetRole === access.role) {
        throw new Error(access.role === "owner" ? "مفتاح دعم فني يعيد إصداره المدير، حتى لا يتوقف الدخول على الجميع." : "مفتاح المدير يعيد إصداره دعم فني، حتى لا يتوقف الدخول على الجميع.");
      }
      const db = ctx.db();
      const all = await db.select().from(accessKeys);
      const domainRows = all.filter((a) => a.role === "domain");
      const target = args.targetRole === "domain" ? domainRows.find((a) => a.domainId == null) ?? domainRows[0] : all.find((a) => a.role === args.targetRole);
      if (!target)
        throw new Error("لم يوجد المفتاح المطلوب تبديله.");
      const legacyDomainRows = args.targetRole === "domain" ? domainRows.filter((a) => a.id !== target.id) : [];
      const existingWrapped = await db.select().from(wrappedKeys).where(eq(wrappedKeys.accessKeyId, target.id));
      const expected = args.targetRole === "domain" ? [1, 2, 3, 4, 5] : existingWrapped.map((w) => w.domainId).sort((a, b) => a - b);
      const provided = args.wrapped.map((w) => w.domainId).sort((a, b) => a - b);
      if (expected.length !== provided.length || expected.some((d, i) => d !== provided[i])) {
        throw new Error("إعادة الإصدار ناقصة: يجب تجهيز المفتاح الجديد لفتح كل المجالات التي يفتحها المفتاح القديم قبل إلغاء القديم.");
      }
      const statements = [
        db.update(accessKeys).set(args.targetRole === "domain" ? { keyHash: args.newKeyHash, salt: args.newSalt, domainId: null, label: "مسؤولو المجالات — الكود الموحد" } : { keyHash: args.newKeyHash, salt: args.newSalt }).where(eq(accessKeys.id, target.id)),
        db.delete(keyVault).where(eq(keyVault.accessKeyId, target.id)),
        db.delete(wrappedKeys).where(eq(wrappedKeys.accessKeyId, target.id)),
        ...legacyDomainRows.flatMap((row) => [
          db.delete(keyVault).where(eq(keyVault.accessKeyId, row.id)),
          db.delete(wrappedKeys).where(eq(wrappedKeys.accessKeyId, row.id)),
          db.delete(accessKeys).where(eq(accessKeys.id, row.id))
        ]),
        ...args.wrapped.map((w) => db.insert(wrappedKeys).values({
          domainId: w.domainId,
          accessKeyId: target.id,
          iv: w.iv,
          wrappedDek: w.wrappedDek
        }))
      ];
      const [first, ...rest] = statements;
      if (first)
        await db.batch([first, ...rest]);
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  sentenceComparison: defineAction({
    description: "Returns the school-report and decentralized-committee comparison sentences for one domain to any verified key that opens that domain (teachers and domain leads, the manager, and technical support); they are reference sentences for the «مقارنة الجملة» view only and never enter the final report or transfer.",
    request: object({
      key: string2().min(4).max(80),
      domainId: number2().int().min(1).max(5)
    }),
    response: object({
      items: array(object({
        indicator: string2(),
        occurrence: number2(),
        school: string2(),
        schoolShared: boolean2(),
        committee: string2()
      }))
    }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      requireDomain(access, args.domainId);
      return {
        items: COMPARISON_ITEMS.filter((i) => i.domainId === args.domainId).map((i) => ({
          indicator: i.indicator,
          occurrence: i.occurrence,
          school: i.school,
          schoolShared: i.schoolShared,
          committee: i.committee
        }))
      };
    }
  }),
  getContentUpdate: defineAction({
    description: "Hands the approved content package for one domain to a verified key holder allowed into that domain, so their browser can re-encrypt it under the domain key.",
    request: object({
      key: string2().min(4).max(80),
      domainId: number2().int().min(1).max(5)
    }),
    response: object({
      version: number2(),
      currentVersion: number2(),
      paused: boolean2(),
      dataGzipB64: string2()
    }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      requireDomain(access, args.domainId);
      const seed = SEED_DOMAINS.find((s) => s.domainId === args.domainId);
      if (!seed)
        throw new Error("لا توجد عبارات معتمدة لهذا المجال.");
      const settings2 = await readSettings(ctx);
      return {
        version: CONTENT_VERSION,
        currentVersion: storedContentVersion(settings2, args.domainId),
        paused: settings2.get(`content_update_paused_${args.domainId}`) === "1",
        dataGzipB64: seed.dataGzipB64
      };
    }
  }),
  replaceDomainContent: defineAction({
    description: "Replaces one domain's encrypted base content with the approved content version the key holder's browser re-encrypted, backing up the previous ciphertext in the same step; saved entries are untouched.",
    request: object({
      key: string2().min(4).max(80),
      domainId: number2().int().min(1).max(5),
      version: number2().int().min(1),
      iv: string2().min(8).max(64),
      ciphertext: string2().min(8).max(400000),
      backupIv: string2().min(8).max(64),
      backupCiphertext: string2().min(8).max(400000),
      force: boolean2().default(false)
    }),
    response: object({ ok: boolean2(), version: number2(), updatedAt: string2() }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      requireDomain(access, args.domainId);
      if (args.version !== CONTENT_VERSION) {
        throw new Error("نسخة العبارات المطلوب استبدالها ليست النسخة المعتمدة الحالية.");
      }
      const settings2 = await readSettings(ctx);
      const currentVersion = storedContentVersion(settings2, args.domainId);
      const paused = settings2.get(`content_update_paused_${args.domainId}`) === "1";
      if (paused && !(args.force && access.role !== "domain")) {
        throw new Error("استبدال عبارات هذا المجال موقوف مؤقتاً بقرار المدير أو دعم فني.");
      }
      if (args.force && access.role === "domain") {
        throw new Error("إعادة استبدال العبارات بعد إيقافه للمدير ودعم فني فقط.");
      }
      const db = ctx.db();
      const existing = await db.select().from(domainPayloads).where(eq(domainPayloads.domainId, args.domainId));
      const current = existing.find((p) => p.kind === "data");
      if (!current)
        throw new Error("لا توجد عبارات محفوظة لهذا المجال.");
      if (current.iv !== args.backupIv || current.ciphertext !== args.backupCiphertext) {
        throw new Error("تغيرت عبارات هذا المجال من جلسة أخرى. سجّل الخروج وادخل مرة أخرى لترى أحدث نسخة.");
      }
      const updatedAt = new Date().toISOString();
      await db.insert(contentBackups).values({
        domainId: args.domainId,
        fromVersion: currentVersion,
        iv: current.iv,
        ciphertext: current.ciphertext,
        replacedByRole: access.role
      });
      await db.update(domainPayloads).set({ iv: args.iv, ciphertext: args.ciphertext }).where(and(eq(domainPayloads.domainId, args.domainId), eq(domainPayloads.kind, "data")));
      await writeSetting(ctx, `content_version_${args.domainId}`, String(args.version));
      await writeSetting(ctx, `content_updated_at_${args.domainId}`, updatedAt);
      if (paused)
        await writeSetting(ctx, `content_update_paused_${args.domainId}`, "0");
      ctx.invalidateQueries();
      return { ok: true, version: args.version, updatedAt };
    }
  }),
  rollbackDomainContent: defineAction({
    description: "Restores one domain's backed-up previous content and pauses automatic replacement until the manager or support reapplies it; the the support key only.",
    request: object({
      key: string2().min(4).max(80),
      domainId: number2().int().min(1).max(5)
    }),
    response: object({ ok: boolean2(), version: number2(), updatedAt: string2() }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role === "domain") {
        throw new Error("التراجع عن استبدال العبارات للمدير ودعم فني فقط.");
      }
      const db = ctx.db();
      const backups = await db.select().from(contentBackups).where(eq(contentBackups.domainId, args.domainId)).orderBy(desc(contentBackups.id));
      const backup = backups[0];
      if (!backup)
        throw new Error("لا توجد نسخة احتياطية سابقة لعبارات هذا المجال.");
      await db.update(domainPayloads).set({ iv: backup.iv, ciphertext: backup.ciphertext }).where(and(eq(domainPayloads.domainId, args.domainId), eq(domainPayloads.kind, "data")));
      await db.delete(contentBackups).where(eq(contentBackups.id, backup.id));
      const updatedAt = new Date().toISOString();
      await writeSetting(ctx, `content_version_${args.domainId}`, String(backup.fromVersion));
      await writeSetting(ctx, `content_updated_at_${args.domainId}`, updatedAt);
      await writeSetting(ctx, `content_update_paused_${args.domainId}`, "1");
      ctx.invalidateQueries();
      return { ok: true, version: backup.fromVersion, updatedAt };
    }
  }),
  getLibraryUpdate: defineAction({
    description: "Hands the final diversified sentence library package (version 8, جدول 7 wording varied at every level without raising any level or changing any judgment) for one domain to a verified key holder allowed into that domain, so their browser can parse its parts and re-encrypt it under the domain key.",
    request: object({
      key: string2().min(4).max(80),
      domainId: number2().int().min(1).max(5)
    }),
    response: object({
      version: number2(),
      currentVersion: number2(),
      paused: boolean2(),
      libraryGzipB64: string2()
    }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      requireDomain(access, args.domainId);
      const libraryGzipB64 = FINAL_LIBRARY_GZIP_B64[args.domainId];
      if (!libraryGzipB64)
        throw new Error("لا توجد مكتبة نهائية معتمدة لهذا المجال.");
      const settings2 = await readSettings(ctx);
      return {
        version: LIBRARY_VERSION,
        currentVersion: storedLibraryVersion(settings2, args.domainId),
        paused: settings2.get(`library_update_paused_${args.domainId}`) === "1",
        libraryGzipB64
      };
    }
  }),
  replaceDomainLibrary: defineAction({
    description: "Replaces one domain's encrypted sentence library with the final diversified library (version 8) the key holder's browser parsed and re-encrypted, backing up the previous library ciphertext in the same step; saved entries are untouched.",
    request: object({
      key: string2().min(4).max(80),
      domainId: number2().int().min(1).max(5),
      version: number2().int().min(1),
      iv: string2().min(8).max(64),
      ciphertext: string2().min(8).max(900000),
      backupIv: string2().min(8).max(64),
      backupCiphertext: string2().min(8).max(900000),
      force: boolean2().default(false)
    }),
    response: object({ ok: boolean2(), version: number2() }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      requireDomain(access, args.domainId);
      if (args.version !== LIBRARY_VERSION) {
        throw new Error("نسخة المكتبة المطلوب حفظها ليست النسخة الموسعة الحالية.");
      }
      const settings2 = await readSettings(ctx);
      const currentVersion = storedLibraryVersion(settings2, args.domainId);
      const paused = settings2.get(`library_update_paused_${args.domainId}`) === "1";
      if (paused && !(args.force && access.role !== "domain")) {
        throw new Error("توسيع مكتبة هذا المجال موقوف مؤقتاً بقرار المدير أو دعم فني.");
      }
      if (currentVersion >= args.version && !args.force) {
        throw new Error("مكتبة هذا المجال على النسخة الموسعة الحالية بالفعل.");
      }
      if (args.force && access.role === "domain") {
        throw new Error("إعادة توسيع المكتبة بعد إيقافه للمدير ودعم فني فقط.");
      }
      const db = ctx.db();
      const existing = await db.select().from(domainPayloads).where(eq(domainPayloads.domainId, args.domainId));
      const current = existing.find((p) => p.kind === "library");
      if (!current)
        throw new Error("لا توجد مكتبة محفوظة لهذا المجال.");
      if (current.iv !== args.backupIv || current.ciphertext !== args.backupCiphertext) {
        throw new Error("تغيرت مكتبة هذا المجال من جلسة أخرى. سجّل الخروج وادخل مرة أخرى لترى أحدث نسخة.");
      }
      await db.insert(libraryBackups).values({
        domainId: args.domainId,
        fromVersion: currentVersion,
        iv: current.iv,
        ciphertext: current.ciphertext,
        replacedByRole: access.role
      });
      await db.update(domainPayloads).set({ iv: args.iv, ciphertext: args.ciphertext }).where(and(eq(domainPayloads.domainId, args.domainId), eq(domainPayloads.kind, "library")));
      await writeSetting(ctx, `library_version_${args.domainId}`, String(args.version));
      if (paused)
        await writeSetting(ctx, `library_update_paused_${args.domainId}`, "0");
      ctx.invalidateQueries();
      return { ok: true, version: args.version };
    }
  }),
  rollbackDomainLibrary: defineAction({
    description: "Restores one domain's backed-up previous sentence library and pauses automatic expansion until the manager or support reapplies it; the the support key only.",
    request: object({
      key: string2().min(4).max(80),
      domainId: number2().int().min(1).max(5)
    }),
    response: object({ ok: boolean2(), version: number2() }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role === "domain") {
        throw new Error("التراجع عن توسيع المكتبة للمدير ودعم فني فقط.");
      }
      const db = ctx.db();
      const backups = await db.select().from(libraryBackups).where(eq(libraryBackups.domainId, args.domainId)).orderBy(desc(libraryBackups.id));
      const backup = backups[0];
      if (!backup)
        throw new Error("لا توجد نسخة احتياطية سابقة لمكتبة هذا المجال.");
      await db.update(domainPayloads).set({ iv: backup.iv, ciphertext: backup.ciphertext }).where(and(eq(domainPayloads.domainId, args.domainId), eq(domainPayloads.kind, "library")));
      await db.delete(libraryBackups).where(eq(libraryBackups.id, backup.id));
      await writeSetting(ctx, `library_version_${args.domainId}`, String(backup.fromVersion));
      await writeSetting(ctx, `library_update_paused_${args.domainId}`, "1");
      ctx.invalidateQueries();
      return { ok: true, version: backup.fromVersion };
    }
  }),
  requestSharedFileWrite: defineAction({
    description: "Starts Mustafa's agent writing the verified approved phrases and evidence into the shared self-evaluation report file on SharePoint, from the manager/support «اكتب في الملف المشترك الآن» press; the table text goes only to the agent task and is never stored.",
    request: object({
      key: string2().min(4).max(80),
      presserName: string2().trim().min(1).max(80),
      fingerprint: string2().trim().min(16).max(128),
      domainIds: array(number2().int().min(1).max(5)).min(1).max(5),
      rowsByDomain: record(string2(), number2().int().min(0).max(500)),
      tableText: string2().min(10).max(300000),
      sectionsText: string2().max(60000).default(""),
      notWrittenText: string2().max(4000).default("")
    }),
    response: object({ ok: boolean2(), taskId: string2(), alreadyRunning: boolean2() }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role === "domain") {
        throw new Error("زر «اكتب في الملف المشترك الآن» للمدير والدعم الفني فقط.");
      }
      const by = access.role === "owner" ? "دعم فني" : args.presserName;
      const settings2 = await readSettings(ctx);
      const priorRaw = settings2.get("shared_write_request");
      if (priorRaw) {
        try {
          const prior = JSON.parse(priorRaw);
          const ageMs = Date.now() - new Date(prior.at ?? "").getTime();
          if (prior.status === "requested" && prior.fingerprint === args.fingerprint && Number.isFinite(ageMs) && ageMs < 45 * 60 * 1000) {
            return { ok: true, taskId: prior.taskId ?? "", alreadyRunning: true };
          }
        } catch {}
      }
      const token = [...crypto.getRandomValues(new Uint8Array(32))].map((b) => b.toString(16).padStart(2, "0")).join("");
      const tokenHash = await sha256Hex(token);
      const at = new Date().toISOString();
      const record2 = {
        status: "requested",
        mode: "",
        by,
        role: access.role,
        at,
        fingerprint: args.fingerprint,
        domainIds: args.domainIds,
        rowsByDomain: args.rowsByDomain,
        tokenHash,
        taskId: "",
        summary: "",
        finishedAt: ""
      };
      await writeSetting(ctx, "shared_write_request", JSON.stringify(record2));
      const domainNames = args.domainIds.map((id) => `المجال ${DOMAIN_ORDINALS[id] ?? id}: ${DOMAIN_NAMES[id] ?? id}`).join("، ");
      const message = [
        "مشروع التقويم الذاتي — طلب كتابة فورية في الملف المشترك من منصة مراجعة التقويم الذاتي.",
        "",
        `ضغط ${by} زر «اكتب في الملف المشترك الآن» في المنصة، فاكتب بنفسك الآن في ملف تقرير التقويم الذاتي المشترك على SharePoint. لا تطلب من مصطفى تنزيل ملف ولا لصق شيء؛ الكتابة عليك أنت.`,
        "",
        `الملف المشترك: ${SHARED_REPORT_FILE_URL}`,
        `المجالات المطلوب كتابتها وحدها: ${domainNames}.`,
        `بصمة جدول التفريغ: ${args.fingerprint}`,
        "",
        "قواعد الكتابة الملزمة:",
        "1) عدّل داخل الملف المشترك نفسه بوصول مصطفى، دون تنزيله واستبداله بنسخة أخرى، ودون تغيير اسم الملف أو مكانه.",
        "2) لكل مجال مذكور: اجعل جدول المجال الموجود أصلاً في الملف مطابقاً تماماً لجدول هذا المجال أسفل — «جوانب الإجادة» أولاً ثم «جوانب التحسين»، وكل عبارة برقم مؤشرها في بداية نصها في خانة، ودليلها في الخانة المقابلة لها تماماً. استبدل الصفوف القديمة في جدول المجال بهذه الصفوف؛ لا تكرر عبارة، ولا تضف عبارة من عندك، ولا تحذف عبارة من الجدول أسفل، ولا تعيد صياغة أي عبارة أو دليل — حرفياً كما هي، وخانة الدليل الفارغة تبقى فارغة.",
        "3) لا تمس أي مجال غير مذكور أعلاه، ولا الأقسام الثابتة في الملف، ولا جدول إتقان الطلاب، ولا العناوين والهوية. حافظ على شكل الملف: العناوين الرئيسية كبيرة في المنتصف مع محتواها، وباقي النص من اليمين RTL، والجدول داخل هوامش الصفحة ولا ينقسم صف على صفحتين.",
        ...args.sectionsText.trim() ? [
          "4) ضع نص كل قسم قابل للكتابة التالي في موضعه من الملف حرفياً:",
          args.sectionsText.trim()
        ] : ["4) لا أقسام نصية إضافية في هذا الطلب."],
        "5) بعد الكتابة أعد قراءة ما كتبته في الملف نفسه وقارنه بالجدول أسفل مجالاً مجالاً: عدد الصفوف في جوانب الإجادة والتحسين، ورقم كل مؤشر، وأن الدليل مقابل عبارته. أصلح أي اختلاف قبل الإعلان، ولا تعلن اكتمالاً لم تتحقق منه بقراءة الملف بعد الحفظ.",
        `6) عند الانتهاء نادِ أكشن المنصة recordSharedFileWriteResult بالتوكن التالي حرفياً: ${token} — مع outcome: ‏"done" إن كُتبت المجالات كلها وتحققت منها، أو "partial" إن كُتب بعضها (اذكر writtenDomainIds بالمكتوب فعلاً)، أو "failed" إن تعذرت الكتابة، وsummary قصيرة بالعربية بما حدث فعلاً وعدد صفوف كل مجال. ثم أبلغ مصطفى في المحادثة بالنتيجة نفسها بلا مبالغة.`,
        ...args.notWrittenText.trim() ? ["", `مجالات لم تدخل هذا الطلب ولا تُكتب الآن: ${args.notWrittenText.trim()}`] : [],
        "",
        "جدول التفريغ المعتمد حرفياً (العبارة برقم مؤشرها، ثم «الدليل:» ودليلها):",
        args.tableText
      ].join(`
`);
      const spawned = await ctx.agent.spawnTask(message, {
        expectsAction: "recordSharedFileWriteResult"
      });
      if (!spawned.ok) {
        await writeSetting(ctx, "shared_write_request", JSON.stringify({
          ...record2,
          status: "failed",
          summary: "تعذر بدء مهمة الكتابة في الملف المشترك من المنصة؛ أعد الضغط.",
          finishedAt: new Date().toISOString()
        }));
        ctx.invalidateQueries();
        throw new Error("تعذر بدء الكتابة في الملف المشترك الآن. تأكد من الاتصال ثم اضغط الزر مرة أخرى.");
      }
      await writeSetting(ctx, "shared_write_request", JSON.stringify({ ...record2, mode: "spawned", taskId: spawned.taskId }));
      ctx.invalidateQueries();
      return { ok: true, taskId: spawned.taskId, alreadyRunning: false };
    }
  }),
  recordSharedFileWriteResult: defineAction({
    description: "Records the agent's result of writing into the shared report file (one-time token from the assignment) and marks the actually written domains completed on the platform.",
    request: object({
      token: string2().trim().min(16).max(200),
      outcome: _enum(["done", "partial", "failed"]),
      summary: string2().trim().min(1).max(2000),
      writtenDomainIds: array(number2().int().min(1).max(5)).max(5).default([])
    }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      const settings2 = await readSettings(ctx);
      const raw = settings2.get("shared_write_request");
      if (!raw)
        throw new Error("لا طلب كتابة في الملف المشترك مسجلاً.");
      let record2;
      try {
        record2 = JSON.parse(raw);
      } catch {
        throw new Error("سجل طلب الكتابة غير سليم.");
      }
      if (await sha256Hex(args.token) !== record2.tokenHash) {
        throw new Error("توكن نتيجة الكتابة غير صحيح.");
      }
      if (record2.status === "done" || record2.status === "partial" || record2.status === "failed") {
        return { ok: true };
      }
      const requested = new Set(record2.domainIds ?? []);
      const written = args.outcome === "done" ? [...requested] : args.writtenDomainIds.filter((id) => requested.has(id));
      const finishedAt = new Date().toISOString();
      await writeSetting(ctx, "shared_write_request", JSON.stringify({
        ...record2,
        status: args.outcome,
        summary: args.summary,
        writtenDomainIds: written,
        finishedAt
      }));
      for (const domainId of written) {
        const settingKey = `domain_discharge_${domainId}`;
        const existingRaw = settings2.get(settingKey);
        let existing = null;
        if (existingRaw) {
          try {
            existing = JSON.parse(existingRaw);
          } catch {
            existing = null;
          }
        }
        if (existing?.status === "discharged")
          continue;
        await writeSetting(ctx, settingKey, JSON.stringify({
          status: "discharged",
          by: record2.by ?? "دعم فني",
          role: record2.role ?? "owner",
          at: finishedAt,
          rows: record2.rowsByDomain?.[String(domainId)] ?? 0,
          note: `كتب المساعد عبارات هذا المجال وأدلتها في الملف المشترك بضغطة «اكتب في الملف المشترك الآن» من ${record2.by ?? "دعم فني"}، وأكد إتمام الكتابة والتحقق منها. ${args.summary}`.slice(0, 500),
          history: [
            ...Array.isArray(existing?.history) ? existing.history : [],
            ...existing && existing.status ? [{ status: existing.status, at: existing.at ?? "" }] : []
          ].slice(-20)
        }));
      }
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  hostDownloadFile: defineAction({
    description: "Hosts a file the platform just generated (report Word/PDF/Excel, library file, print copy) on the platform server under an unguessable link and returns that link, so the member can download it with a real link press that opens in a new tab outside the Muse frame, where in-page blob downloads and same-frame navigation are refused; the client verifies the hosted copy's exact size before calling it ready. Requires a valid platform access key; hosted copies are deleted after a day.",
    request: object({
      key: string2().min(4).max(80),
      name: string2().min(1).max(300),
      contentType: string2().min(1).max(200),
      dataBase64: string2().min(1).max(32000000)
    }),
    response: object({ url: string2() }),
    async handler(ctx, args) {
      await authenticate(ctx, args.key);
      const bytes = b64decode(args.dataBase64);
      if (bytes.length === 0)
        throw new Error("الملف فارغ، فلا شيء يُنزَّل.");
      try {
        const old = await ctx.blobs.list("downloads/");
        const cutoff = Date.now() - 24 * 60 * 60 * 1000;
        for (const meta of old) {
          if (meta.createdAtMs < cutoff)
            await ctx.blobs.delete(meta.key);
        }
      } catch {}
      const rand = [...crypto.getRandomValues(new Uint8Array(18))].map((b) => b.toString(16).padStart(2, "0")).join("");
      const safeName = args.name.replace(/[\\/:*?"<>|]/g, "-").slice(0, 200);
      const blobKey = `downloads/${rand}/${safeName}`;
      args.contentType;
      await ctx.blobs.put(blobKey, bytes, {
        contentType: "application/octet-stream",
        public: true
      });
      const url = await ctx.blobs.getUrl(blobKey, {
        public: true,
        expiresInSeconds: 24 * 60 * 60
      });
      return { url };
    }
  }),
  exportTransferPackage: defineAction({
    description: "Exports the complete platform state (key hashes, encrypted payloads, wrapped keys, every saved entry, settings and logs) as one transfer package for moving to the platform's own sync server; the support key only.",
    request: object({ key: string2().min(4).max(80) }),
    response: object({
      packageJson: string2(),
      accessKeys: number2(),
      entries: number2(),
      domains: number2()
    }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role !== "owner") {
        throw new Error("نقل المنصة إلى خادم المزامنة للدعم الفني فقط.");
      }
      const pkg = await buildTransferPackage(ctx);
      return {
        packageJson: JSON.stringify(pkg),
        accessKeys: pkg.tables.accessKeys.length,
        entries: pkg.tables.entries.length,
        domains: pkg.tables.domainState.length
      };
    }
  }),
  importTransferPackage: defineAction({
    description: "Imports a complete transfer package into an empty sync server, preserving keys, encrypted payloads and every saved entry exactly; accepted only while the server holds no keys yet and only with the transfer token or by the owner viewer.",
    request: object({ packageJson: string2().min(10).max(64000000) }),
    response: object({
      ok: boolean2(),
      accessKeys: number2(),
      entries: number2(),
      domains: number2()
    }),
    async handler(ctx, args) {
      const authorized = ctx.viewer?.isOwner === true || ctx.__transferAuthorized === true;
      if (!authorized) {
        throw new Error("استيراد حزمة النقل يحتاج توكن النقل الصحيح المضبوط على خادم المزامنة.");
      }
      const db = ctx.db();
      const existing = await db.select().from(accessKeys);
      if (existing.length > 0) {
        throw new Error("خادم المزامنة هذا فيه منصة قائمة أصلاً، فلا يُستورد فوقها شيء حتى لا يضيع عمل الفريق. النقل يكون إلى خادم فارغ فقط.");
      }
      let pkg;
      try {
        pkg = JSON.parse(args.packageJson.replace(/^\ufeff/, ""));
      } catch {
        throw new Error("حزمة النقل غير مقروءة. أعد إرسالها من المنصة الحالية كما هي دون تعديل.");
      }
      if (pkg.format !== "hamza-self-eval-transfer" || pkg.version !== 1 || !pkg.tables) {
        throw new Error("هذه ليست حزمة نقل منصة مراجعة التقويم الذاتي. أعد إرسالها من المنصة الحالية.");
      }
      const t = pkg.tables;
      const statements = [
        ...t.accessKeys.map((r) => db.insert(accessKeys).values({
          id: r.id,
          role: r.role,
          domainId: r.domainId,
          label: r.label,
          keyHash: r.keyHash,
          salt: r.salt
        })),
        ...t.keyVault.map((r) => db.insert(keyVault).values({ accessKeyId: r.accessKeyId, plainKey: r.plainKey })),
        ...t.domainPayloads.map((r) => db.insert(domainPayloads).values({
          domainId: r.domainId,
          kind: r.kind,
          iv: r.iv,
          ciphertext: r.ciphertext
        })),
        ...t.wrappedKeys.map((r) => db.insert(wrappedKeys).values({
          domainId: r.domainId,
          accessKeyId: r.accessKeyId,
          iv: r.iv,
          wrappedDek: r.wrappedDek
        })),
        ...t.domainState.map((r) => db.insert(domainState).values({ domainId: r.domainId, locked: r.locked })),
        ...t.entries.map((r) => db.insert(entries).values({
          id: r.id,
          domainId: r.domainId,
          kind: r.kind,
          status: r.status,
          indicator: r.indicator,
          rowKey: r.rowKey ?? "",
          targetEntryId: r.targetEntryId,
          authorRole: r.authorRole,
          iv: r.iv,
          ciphertext: r.ciphertext,
          createdAt: new Date(r.createdAtMs)
        })),
        ...t.settings.map((r) => db.insert(settings).values({ key: r.key, value: r.value })),
        ...t.loginEvents.map((r) => db.insert(loginEvents).values({
          id: r.id,
          name: r.name,
          role: r.role,
          domainId: r.domainId,
          label: r.label,
          createdAt: new Date(r.createdAtMs)
        })),
        ...t.contentBackups.map((r) => db.insert(contentBackups).values({
          id: r.id,
          domainId: r.domainId,
          fromVersion: r.fromVersion,
          iv: r.iv,
          ciphertext: r.ciphertext,
          replacedByRole: r.replacedByRole,
          createdAt: new Date(r.createdAtMs)
        })),
        ...t.libraryBackups.map((r) => db.insert(libraryBackups).values({
          id: r.id,
          domainId: r.domainId,
          fromVersion: r.fromVersion,
          iv: r.iv,
          ciphertext: r.ciphertext,
          replacedByRole: r.replacedByRole,
          createdAt: new Date(r.createdAtMs)
        }))
      ];
      for (let i = 0;i < statements.length; i += 100) {
        const chunk = statements.slice(i, i + 100);
        const [first, ...rest] = chunk;
        if (first)
          await db.batch([first, ...rest]);
      }
      const landed = await db.select().from(entries);
      if (landed.length !== t.entries.length) {
        throw new Error(`وصلت حزمة النقل ناقصة: حُفظ ${landed.length} إدخالاً من ${t.entries.length}. لا تستخدم خادم المزامنة بعد، وأعد النقل إلى خادم فارغ.`);
      }
      ctx.invalidateQueries();
      return {
        ok: true,
        accessKeys: t.accessKeys.length,
        entries: t.entries.length,
        domains: t.domainState.length
      };
    }
  }),
  activateGithubMigration: defineAction({
    description: "After the browser's full live proof (GitHub page and bundle, sync health, same-key login, all saved entries present there, sync write read back, download byte for byte), activates opening the GitHub link from the old Muse icon and link so the team needs no new link; refuses if any proof line failed or if new work was saved here after the proof. The support key only.",
    request: object({
      key: string2().min(4).max(80),
      serverUrl: string2().trim().max(300),
      proof: object({
        lines: array(string2().min(1).max(500)).min(6).max(20),
        entriesHere: number2().int().min(0),
        entriesThere: number2().int().min(0),
        latestEntryIdHere: number2().int().min(0),
        downloadBytes: number2().int().min(1)
      })
    }),
    response: object({
      ok: boolean2(),
      lines: array(string2()),
      activatedAt: string2(),
      githubUrl: string2()
    }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role !== "owner") {
        throw new Error("تفعيل فتح رابط GitHub من أيقونة المنصة القديمة للدعم الفني فقط.");
      }
      const base = validSyncServerUrl(args.serverUrl.trim() || DEFAULT_SYNC_SERVER_URL);
      if (!base) {
        throw new Error("لم يُفعَّل التحويل إلى GitHub: عنوان خادم المزامنة ليس خادم المنصة نفسه ولا بوابته على مرآتها. الفريق باقٍ على المنصة الحالية كما هو.");
      }
      const proof = args.proof;
      if (!proof.lines.every((line) => line.startsWith("✓")) || proof.entriesThere < proof.entriesHere) {
        throw new Error(`لم يُفعَّل التحويل إلى GitHub، والفريق باقٍ على المنصة الحالية كما هو. نتيجة التجربة:
${proof.lines.join(`
`)}`);
      }
      const db = ctx.db();
      const rows = await db.select({ id: entries.id }).from(entries);
      const latestHere = rows.length ? Math.max(...rows.map((r) => r.id)) : 0;
      if (rows.length !== proof.entriesHere || latestHere !== proof.latestEntryIdHere) {
        throw new Error("لم يُفعَّل التحويل إلى GitHub: حُفظ عمل جديد هنا بعد التجربة، فهو غير موجود على نسخة GitHub بعد. لا تحوّل الفريق الآن؛ أعد التجربة، وإن ظهر عمل هنا لم يصل هناك فمعالجته عند الدعم الفني قبل أي تحويل حتى لا يضيع عمل الفريق.");
      }
      const activatedAt = new Date().toISOString();
      await writeSetting(ctx, "github_migration_ready", "1");
      await writeSetting(ctx, "github_migration_server", syncServerBaseString(base));
      await writeSetting(ctx, "github_migration_activated_at", activatedAt);
      ctx.invalidateQueries();
      return { ok: true, lines: proof.lines, activatedAt, githubUrl: GITHUB_PLATFORM_URL };
    }
  }),
  requestGithubMigration: defineAction({
    description: "Starts Mustafa's agent performing the whole GitHub move from the support press: export the complete platform here, import it into the empty sync server with the transfer token, prove GitHub page and bundle, sync health, same-key login through the gateway, all saved entries present there, sync write read back and download byte for byte, then activate the old icon/link forward only on a complete proof. The support key only.",
    request: object({
      key: string2().min(4).max(80),
      serverUrl: string2().trim().max(300),
      transferToken: string2().trim().min(8).max(200)
    }),
    response: object({
      ok: boolean2(),
      taskId: string2(),
      alreadyRunning: boolean2(),
      mode: _enum(["spawned", "manual", "already"]),
      recordToken: string2()
    }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role !== "owner") {
        throw new Error("نقل المنصة إلى GitHub وتجربتها وتفعيل التحويل للدعم الفني فقط.");
      }
      const base = validSyncServerUrl(args.serverUrl.trim() || DEFAULT_SYNC_SERVER_URL);
      if (!base) {
        throw new Error("عنوان خادم المزامنة ليس خادم المنصة نفسه ولا بوابته على مرآتها، فلم يبدأ النقل ولم يتغير شيء.");
      }
      const serverUrl = syncServerBaseString(base);
      const settings2 = await readSettings(ctx);
      const priorRaw = settings2.get("github_migration_request");
      if (priorRaw) {
        try {
          const prior = JSON.parse(priorRaw);
          const ageMs = Date.now() - new Date(prior.at ?? "").getTime();
          if (prior.status === "requested" && Number.isFinite(ageMs) && ageMs < 45 * 60 * 1000) {
            if (prior.taskId) {
              return {
                ok: true,
                taskId: prior.taskId,
                alreadyRunning: true,
                mode: "already",
                recordToken: ""
              };
            }
            const freshToken = [...crypto.getRandomValues(new Uint8Array(32))].map((b) => b.toString(16).padStart(2, "0")).join("");
            const priorRecord = JSON.parse(priorRaw);
            await writeSetting(ctx, "github_migration_request", JSON.stringify({
              ...priorRecord,
              mode: "manual",
              tokenHash: await sha256Hex(freshToken),
              at: new Date().toISOString(),
              summary: "طلب النقل والتجربة والتفعيل مسجل وجاهز؛ أُعيد إصدار توكن تسجيل النتيجة الظاهر في اللوحة، وينفذ المساعد النقل بنفسه من المحادثة، ولن يفعّل التحويل إلا بعد نجاح التجربة كاملة. لا يحفظ الفريق هنا حتى تظهر النتيجة."
            }));
            ctx.invalidateQueries();
            return {
              ok: true,
              taskId: "",
              alreadyRunning: true,
              mode: "manual",
              recordToken: freshToken
            };
          }
        } catch {}
      }
      const db = ctx.db();
      const entryRows = await db.select({ domainId: entries.domainId, id: entries.id }).from(entries);
      const hereDomains = [1, 2, 3, 4, 5, 6].map((domainId) => {
        const rows = entryRows.filter((r) => r.domainId === domainId);
        return {
          domainId,
          entryCount: rows.length,
          latestEntryId: rows.length ? Math.max(...rows.map((r) => r.id)) : null
        };
      });
      const entriesHere = entryRows.length;
      const latestEntryIdHere = entryRows.length ? Math.max(...entryRows.map((r) => r.id)) : 0;
      const token = [...crypto.getRandomValues(new Uint8Array(32))].map((b) => b.toString(16).padStart(2, "0")).join("");
      const tokenHash = await sha256Hex(token);
      const at = new Date().toISOString();
      const record2 = {
        status: "requested",
        mode: "",
        at,
        serverUrl,
        entriesHere,
        latestEntryIdHere,
        hereDomains,
        tokenHash,
        taskId: "",
        lines: [],
        summary: "",
        finishedAt: "",
        activatedAt: ""
      };
      await writeSetting(ctx, "github_migration_request", JSON.stringify(record2));
      const message = [
        "مشروع التقويم الذاتي — نقل المنصة إلى GitHub وتجربتها وتفعيل التحويل، بضغطة الدعم الفني في المنصة. نفّذ بنفسك الآن ولا تطلب من مصطفى أي خطوة.",
        "",
        `مفتاح الدعم الفني الذي سلّمه مصطفى لهذا النقل: ${args.key}`,
        `توكن النقل المضبوط على خادم المزامنة: ${args.transferToken}`,
        `عنوان خادم المزامنة (بوابة المتصفح): ${serverUrl}`,
        "عنوان خادم المزامنة المباشر: https://hamza-self-eval-sync.remosh137.workers.dev",
        `رابط نسخة GitHub: ${GITHUB_PLATFORM_URL}`,
        `عمل الفريق المحفوظ هنا لحظة الضغطة: ${entriesHere} إدخالاً، آخر رقم ${latestEntryIdHere}، بالمجالات: ${JSON.stringify(hereDomains)}`,
        "",
        "الخطوات بالترتيب، وكل خطوة تثبتها بفحص فعلي لا بادعاء:",
        "1) صدّر حزمة النقل كاملة من هذه المنصة بأكشن exportTransferPackage بمفتاح الدعم أعلاه (artifact.invoke_action على slug المنصة mns-mrj-ltqwym-ldhty؛ الحزمة كبيرة فاستخرج packageJson من ملف نتيجة الأداة بسكريبت دون طباعتها).",
        '2) انقلها إلى خادم المزامنة: POST إلى العنوان المباشر /actions بجسم {action:"importTransferPackage",args:{packageJson}} وترويسة x-transfer-token بالتوكن أعلاه. إن رفض لأن فيه منصة قائمة أصلاً فلا تعيد الاستيراد ولا تمس شيئاً؛ أكمل التجربة على القائم وقارن أعداده بما هنا، فإن نقص عمل هنا عن هناك فأوقف وبلّغ بالفشل دون تفعيل.',
        "3) جرّب كل شيء فعلياً واكتب سطر نتيجة لكل جزء بعلامة ✓ أو ✗ في أوله: (أ) صفحة GitHub تفتح وحزمتها الحالية فيها علامة hamza-self-eval-github-gate-v1؛ (ب) صحة خادم المزامنة /health ترد initialized:true من العنوان المباشر ومن البوابة معاً؛ (ج) الدخول بمفتاح الدعم نفسه عبر البوابة (POST /actions أكشن login) يفتح المجالات الخمسة بدور owner؛ (د) كل عمل الفريق هنا موجود هناك: freshnessStatus بالمفتاح عبر البوابة يقارن بالمجالات أعلاه عدداً وآخر رقم؛ (هـ) المزامنة: setSetting highlights بقيمتها الحالية نفسها عبر البوابة ثم freshnessStatus يقرؤها كما هي؛ (و) التنزيل: hostDownloadFile بملف نصي تجريبي عبر البوابة ثم جلب رابطه والتأكد أن البايتات مطابقة وأن content-disposition فيها attachment.",
        `4) عند الانتهاء نادِ أكشن المنصة recordGithubMigrationResult بالتوكن التالي حرفياً: ${token} — مع outcome: ‏"done" إن نجح النقل والتجربة كلها، أو "failed" إن فشل أي جزء، وlines أسطر التجربة بعلاماتها، وentriesThere عدد الإدخالات هناك، وdownloadBytes بايتات ملف التجربة، وsummary قصيرة بالعربية. التفعيل يحدث داخل هذا الأكشن وحده إن اكتمل البرهان ولم يُحفظ عمل جديد هنا بعد الضغطة؛ لا تفعّل بنفسك بأي طريق آخر.`,
        "5) أبلغ مصطفى في المحادثة بالنتيجة نفسها سطراً سطراً بلا مبالغة، ولا تكرر المفتاح ولا التوكن في رسالتك ولا تحفظهما في أي ملف."
      ].join(`
`);
      let spawned = { ok: false };
      try {
        spawned = await Promise.race([
          ctx.agent.spawnTask(message, {
            expectsAction: "recordGithubMigrationResult"
          }),
          new Promise((resolve) => setTimeout(() => resolve({ ok: false }), 25000))
        ]);
      } catch {
        spawned = { ok: false };
      }
      if (!spawned.ok || !spawned.taskId) {
        await writeSetting(ctx, "github_migration_request", JSON.stringify({
          ...record2,
          mode: "manual",
          summary: "طلب النقل والتجربة والتفعيل مسجل وجاهز؛ ينفذه المساعد بنفسه من المحادثة الآن بتوكن تسجيل النتيجة الظاهر في اللوحة، ولن يفعّل التحويل إلا بعد نجاح التجربة كاملة. لا يحفظ الفريق هنا حتى تظهر النتيجة."
        }));
        ctx.invalidateQueries();
        return {
          ok: true,
          taskId: "",
          alreadyRunning: false,
          mode: "manual",
          recordToken: token
        };
      }
      await writeSetting(ctx, "github_migration_request", JSON.stringify({ ...record2, mode: "spawned", taskId: spawned.taskId }));
      ctx.invalidateQueries();
      return {
        ok: true,
        taskId: spawned.taskId,
        alreadyRunning: false,
        mode: "spawned",
        recordToken: ""
      };
    }
  }),
  recordGithubMigrationResult: defineAction({
    description: "Records the agent's GitHub migration result (one-time token from the assignment) and activates opening the GitHub link from the old Muse icon/link only on a complete proof with no new work saved here since the press.",
    request: object({
      token: string2().trim().min(16).max(200),
      outcome: _enum(["done", "failed"]),
      lines: array(string2().min(1).max(500)).max(20).default([]),
      entriesThere: number2().int().min(0).default(0),
      downloadBytes: number2().int().min(0).default(0),
      summary: string2().trim().min(1).max(2000)
    }),
    response: object({ ok: boolean2(), activated: boolean2() }),
    async handler(ctx, args) {
      const settings2 = await readSettings(ctx);
      const raw = settings2.get("github_migration_request");
      if (!raw)
        throw new Error("لا طلب نقل إلى GitHub مسجلاً.");
      let record2;
      try {
        record2 = JSON.parse(raw);
      } catch {
        throw new Error("سجل طلب النقل غير سليم.");
      }
      if (await sha256Hex(args.token) !== record2.tokenHash) {
        throw new Error("توكن نتيجة النقل غير صحيح.");
      }
      if (record2.status === "done" || record2.status === "failed") {
        return { ok: true, activated: settings2.get("github_migration_ready") === "1" };
      }
      const db = ctx.db();
      const rows = await db.select({ id: entries.id }).from(entries);
      const latestHere = rows.length ? Math.max(...rows.map((r) => r.id)) : 0;
      const proofComplete = args.outcome === "done" && args.lines.length >= 6 && args.lines.every((line) => line.startsWith("✓")) && args.entriesThere >= (record2.entriesHere ?? 0) && args.downloadBytes > 0;
      const noNewWork = rows.length === (record2.entriesHere ?? 0) && latestHere === (record2.latestEntryIdHere ?? 0);
      const finishedAt = new Date().toISOString();
      if (proofComplete && noNewWork) {
        await writeSetting(ctx, "github_migration_ready", "1");
        await writeSetting(ctx, "github_migration_server", record2.serverUrl || DEFAULT_SYNC_SERVER_URL);
        await writeSetting(ctx, "github_migration_activated_at", finishedAt);
        await writeSetting(ctx, "github_migration_request", JSON.stringify({
          ...record2,
          status: "done",
          lines: args.lines,
          summary: args.summary,
          finishedAt,
          activatedAt: finishedAt
        }));
        ctx.invalidateQueries();
        return { ok: true, activated: true };
      }
      const summary = proofComplete ? "اكتمل النقل والتجربة، لكن حُفظ عمل جديد هنا بعد ضغطة النقل فلم يُفعَّل التحويل حتى لا يضيع. أعد الضغطة في وقت لا يحفظ فيه الفريق هنا." : args.summary;
      await writeSetting(ctx, "github_migration_request", JSON.stringify({
        ...record2,
        status: "failed",
        lines: args.lines,
        summary,
        finishedAt,
        activatedAt: ""
      }));
      ctx.invalidateQueries();
      return { ok: true, activated: false };
    }
  }),
  githubMigrationStatus: defineAction({
    description: "Reports the live state of the agent-run GitHub migration press (requested, done or failed, proof lines, summary, activation) for the support panel; the support key only.",
    request: object({ key: string2().min(4).max(80) }),
    response: object({
      status: string2(),
      mode: string2(),
      at: string2(),
      lines: array(string2()),
      summary: string2(),
      finishedAt: string2(),
      activated: boolean2(),
      activatedAt: string2()
    }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role !== "owner") {
        throw new Error("حالة نقل المنصة إلى GitHub للدعم الفني فقط.");
      }
      const settings2 = await readSettings(ctx);
      let record2 = {};
      try {
        record2 = JSON.parse(settings2.get("github_migration_request") ?? "{}");
      } catch {
        record2 = {};
      }
      return {
        status: record2.status ?? "",
        mode: record2.mode ?? "",
        at: record2.at ?? "",
        lines: record2.lines ?? [],
        summary: record2.summary ?? "",
        finishedAt: record2.finishedAt ?? "",
        activated: settings2.get("github_migration_ready") === "1",
        activatedAt: settings2.get("github_migration_activated_at") ?? ""
      };
    }
  }),
  recordVerifiedMigration: defineAction({
    description: "Records the verified GitHub migration proof from the support panel with the support key and activates opening the GitHub link from the old icon/link only on a complete proof with no new work saved here since the press.",
    request: object({
      key: string2().min(4).max(80),
      lines: array(string2().min(1).max(500)).min(6).max(20),
      entriesThere: number2().int().min(0).max(1e6),
      downloadBytes: number2().int().min(0).max(1e8),
      summary: string2().trim().min(1).max(1000)
    }),
    response: object({ ok: boolean2(), activated: boolean2() }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role !== "owner") {
        throw new Error("تسجيل نتيجة نقل المنصة وتفعيل التحويل للدعم الفني فقط.");
      }
      const settings2 = await readSettings(ctx);
      let record2 = {};
      try {
        record2 = JSON.parse(settings2.get("github_migration_request") ?? "{}");
      } catch {
        record2 = {};
      }
      if (record2.status === "done") {
        return { ok: true, activated: settings2.get("github_migration_ready") === "1" };
      }
      if (record2.status !== "requested") {
        throw new Error("لا طلب نقل جارٍ لتسجيل نتيجته؛ اضغط زر النقل أولاً.");
      }
      const db = ctx.db();
      const rows = await db.select({ id: entries.id }).from(entries);
      const latestHere = rows.length ? Math.max(...rows.map((r) => r.id)) : 0;
      const proofComplete = args.lines.every((line) => line.startsWith("✓")) && args.entriesThere >= (record2.entriesHere ?? 0) && args.downloadBytes > 0;
      const noNewWork = rows.length === (record2.entriesHere ?? 0) && latestHere === (record2.latestEntryIdHere ?? 0);
      const finishedAt = new Date().toISOString();
      if (proofComplete && noNewWork) {
        await writeSetting(ctx, "github_migration_ready", "1");
        await writeSetting(ctx, "github_migration_server", record2.serverUrl || DEFAULT_SYNC_SERVER_URL);
        await writeSetting(ctx, "github_migration_activated_at", finishedAt);
        await writeSetting(ctx, "github_migration_request", JSON.stringify({
          ...record2,
          status: "done",
          lines: args.lines,
          summary: args.summary,
          finishedAt,
          activatedAt: finishedAt
        }));
        ctx.invalidateQueries();
        return { ok: true, activated: true };
      }
      const summary = proofComplete ? "اكتمل النقل والتجربة، لكن حُفظ عمل جديد هنا بعد ضغطة النقل فلم يُفعَّل التحويل حتى لا يضيع. أعد الضغطة في وقت لا يحفظ فيه الفريق هنا." : args.summary;
      await writeSetting(ctx, "github_migration_request", JSON.stringify({
        ...record2,
        status: "failed",
        lines: args.lines,
        summary,
        finishedAt,
        activatedAt: ""
      }));
      ctx.invalidateQueries();
      return { ok: true, activated: false };
    }
  }),
  cancelGithubMigrationRequest: defineAction({
    description: "Zeroes a stuck GitHub migration request so a fresh support press can start and show a new record token; touches no platform data, keys, work or activation. The support key only.",
    request: object({ key: string2().min(4).max(80) }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role !== "owner") {
        throw new Error("تصفير حالة نقل المنصة إلى GitHub للدعم الفني فقط.");
      }
      const settings2 = await readSettings(ctx);
      let record2 = {};
      try {
        record2 = JSON.parse(settings2.get("github_migration_request") ?? "{}");
      } catch {
        record2 = {};
      }
      if (record2.status === "requested") {
        await writeSetting(ctx, "github_migration_request", JSON.stringify({
          ...record2,
          status: "failed",
          summary: "صُفّرت حالة النقل العالقة؛ الصق توكن النقل واضغط زر النقل من جديد فيظهر توكن تسجيل نتيجة جديد. لم يتغير شيء في المنصة ولا في عمل الفريق.",
          finishedAt: new Date().toISOString()
        }));
      }
      ctx.invalidateQueries();
      return { ok: true };
    }
  }),
  deactivateGithubMigration: defineAction({
    description: "Stops forwarding the old Muse icon and link to the GitHub link, so this copy opens normally again; the support key only.",
    request: object({ key: string2().min(4).max(80) }),
    response: object({ ok: boolean2() }),
    async handler(ctx, args) {
      const access = await authenticate(ctx, args.key);
      if (access.role !== "owner") {
        throw new Error("إيقاف التحويل إلى GitHub للدعم الفني فقط.");
      }
      await writeSetting(ctx, "github_migration_ready", "0");
      ctx.invalidateQueries();
      return { ok: true };
    }
  })
};
async function buildTransferPackage(ctx) {
  const db = ctx.db();
  const [accessKeys2, domainPayloads2, wrappedKeys2, domainState2, entries2, settings2, loginEvents2, contentBackups2, libraryBackups2] = await Promise.all([
    db.select().from(accessKeys),
    db.select().from(domainPayloads),
    db.select().from(wrappedKeys),
    db.select().from(domainState),
    db.select().from(entries).orderBy(asc(entries.id)),
    db.select().from(settings),
    db.select().from(loginEvents),
    db.select().from(contentBackups),
    db.select().from(libraryBackups)
  ]);
  return {
    format: "hamza-self-eval-transfer",
    version: 1,
    exportedAt: new Date().toISOString(),
    tables: {
      accessKeys: accessKeys2.map((r) => ({
        id: r.id,
        role: r.role,
        domainId: r.domainId,
        label: r.label,
        keyHash: r.keyHash,
        salt: r.salt
      })),
      keyVault: [],
      domainPayloads: domainPayloads2.map((r) => ({
        domainId: r.domainId,
        kind: r.kind,
        iv: r.iv,
        ciphertext: r.ciphertext
      })),
      wrappedKeys: wrappedKeys2.map((r) => ({
        domainId: r.domainId,
        accessKeyId: r.accessKeyId,
        iv: r.iv,
        wrappedDek: r.wrappedDek
      })),
      domainState: domainState2.map((r) => ({ domainId: r.domainId, locked: r.locked })),
      entries: entries2.map((r) => ({
        id: r.id,
        domainId: r.domainId,
        kind: r.kind,
        status: r.status,
        indicator: r.indicator,
        rowKey: r.rowKey,
        targetEntryId: r.targetEntryId,
        authorRole: r.authorRole,
        iv: r.iv,
        ciphertext: r.ciphertext,
        createdAtMs: r.createdAt.getTime()
      })),
      settings: settings2.map((r) => ({ key: r.key, value: r.value })),
      loginEvents: loginEvents2.map((r) => ({
        id: r.id,
        name: r.name,
        role: r.role,
        domainId: r.domainId,
        label: r.label,
        createdAtMs: r.createdAt.getTime()
      })),
      contentBackups: contentBackups2.map((r) => ({
        id: r.id,
        domainId: r.domainId,
        fromVersion: r.fromVersion,
        iv: r.iv,
        ciphertext: r.ciphertext,
        replacedByRole: r.replacedByRole,
        createdAtMs: r.createdAt.getTime()
      })),
      libraryBackups: libraryBackups2.map((r) => ({
        id: r.id,
        domainId: r.domainId,
        fromVersion: r.fromVersion,
        iv: r.iv,
        ciphertext: r.ciphertext,
        replacedByRole: r.replacedByRole,
        createdAtMs: r.createdAt.getTime()
      }))
    }
  };
}

// src/index.ts
class SyncDb {
  sql;
  constructor(ctx) {
    this.sql = ctx.storage.sql;
  }
  async fetch(request) {
    const body = await request.json();
    const out = [];
    for (const st of body.statements) {
      const params = (st.params ?? []).map((v) => v === undefined ? null : typeof v === "boolean" ? v ? 1 : 0 : v);
      const cursor = this.sql.exec(st.sql, ...params);
      const rows = cursor.toArray();
      out.push({
        results: rows,
        columns: cursor.columnNames,
        success: true,
        meta: {
          changes: cursor.rowsWritten,
          rows_read: cursor.rowsRead,
          rows_written: cursor.rowsWritten,
          last_row_id: Number(this.sql.exec("SELECT last_insert_rowid() AS id").one().id)
        }
      });
    }
    return new Response(JSON.stringify({ results: out }), {
      headers: { "content-type": "application/json" }
    });
  }
}
function doDatabase(env) {
  const stub = env.SYNC_DB.get(env.SYNC_DB.idFromName("main"));
  const exec = async (statements) => {
    const res = await stub.fetch("https://sync-db/exec", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ statements })
    });
    if (!res.ok)
      throw new Error(`sync-db ${res.status}: ${await res.text()}`);
    return (await res.json()).results;
  };
  const prepare = (sql) => {
    let params = [];
    const stmt = {
      bind(...args) {
        params = args;
        return stmt;
      },
      async all() {
        return (await exec([{ sql, params }]))[0];
      },
      async first(column) {
        const r = (await exec([{ sql, params }]))[0];
        const row = r.results[0] ?? null;
        return column && row ? row[column] : row;
      },
      async run() {
        return (await exec([{ sql, params }]))[0];
      },
      async raw() {
        const r = (await exec([{ sql, params }]))[0];
        const cols = r.columns ?? Object.keys(r.results[0] ?? {});
        return r.results.map((row) => cols.map((c) => row[c]));
      },
      _sql: sql,
      _params: () => params
    };
    return stmt;
  };
  return {
    prepare,
    async batch(statements) {
      return exec(statements.map((s) => ({ sql: s._sql, params: s._params() })));
    }
  };
}
function dbOf(env) {
  return env.SYNC_DB ? doDatabase(env) : env.DB;
}
var ALLOWED_ORIGINS = [
  "https://mostafa75sh.github.io",
  "https://strategy-in-two-minutes.pages.dev",
  "https://muse.ai",
  "https://agent.meta.ai"
];
function corsHeaders(request) {
  const origin = request.headers.get("origin") ?? "";
  const allowed = ALLOWED_ORIGINS.includes(origin) || /^https:\/\/([a-z0-9-]+\.)*muse\.ai$/.test(origin) || /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origin);
  return {
    "access-control-allow-origin": allowed ? origin : ALLOWED_ORIGINS[0],
    "access-control-allow-methods": "GET, POST, OPTIONS",
    "access-control-allow-headers": "content-type, x-transfer-token, x-setup-token",
    "access-control-expose-headers": "content-disposition, content-length",
    vary: "origin"
  };
}
var LIMIT_MESSAGE = "خادم مزامنة المنصة وصل حد القراءة اليومي المجاني وتوقف مؤقتاً، ويعود تلقائياً الساعة 4 فجراً بتوقيت مسقط. كودك صحيح وعملكم المحفوظ لم يُمس؛ إن دخلت المنصة من هذا الجهاز قبلاً فادخل بمفتاحك نفسه وستعمل من نسخة جهازك وتحفظ فيها حتى يعود الخادم.";
function isLimitError(err) {
  const message = err instanceof Error ? err.message : String(err ?? "");
  return /حد القراءة اليومي|Failed query|free tier|row read limit|D1.*limit|exceeded.*limit/i.test(message);
}
function json(request, body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...corsHeaders(request) }
  });
}
var SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS access_keys (id INTEGER PRIMARY KEY AUTOINCREMENT, role TEXT NOT NULL, domain_id INTEGER, label TEXT NOT NULL, key_hash TEXT NOT NULL, salt TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS key_vault (access_key_id INTEGER PRIMARY KEY, plain_key TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS domain_payloads (domain_id INTEGER NOT NULL, kind TEXT NOT NULL, iv TEXT NOT NULL, ciphertext TEXT NOT NULL, PRIMARY KEY (domain_id, kind))`,
  `CREATE TABLE IF NOT EXISTS wrapped_keys (domain_id INTEGER NOT NULL, access_key_id INTEGER NOT NULL, iv TEXT NOT NULL, wrapped_dek TEXT NOT NULL, PRIMARY KEY (domain_id, access_key_id))`,
  `CREATE TABLE IF NOT EXISTS domain_state (domain_id INTEGER PRIMARY KEY, locked INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS entries (id INTEGER PRIMARY KEY AUTOINCREMENT, domain_id INTEGER NOT NULL, kind TEXT NOT NULL, status TEXT NOT NULL, indicator TEXT NOT NULL DEFAULT '', row_key TEXT NOT NULL DEFAULT '', target_entry_id INTEGER, author_role TEXT NOT NULL, iv TEXT NOT NULL, ciphertext TEXT NOT NULL, created_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS login_events (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL DEFAULT '', role TEXT NOT NULL, domain_id INTEGER, label TEXT NOT NULL DEFAULT '', created_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS content_backups (id INTEGER PRIMARY KEY AUTOINCREMENT, domain_id INTEGER NOT NULL, from_version INTEGER NOT NULL, iv TEXT NOT NULL, ciphertext TEXT NOT NULL, replaced_by_role TEXT NOT NULL, created_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS library_backups (id INTEGER PRIMARY KEY AUTOINCREMENT, domain_id INTEGER NOT NULL, from_version INTEGER NOT NULL, iv TEXT NOT NULL, ciphertext TEXT NOT NULL, replaced_by_role TEXT NOT NULL, created_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS hosted_files (key TEXT PRIMARY KEY, data_b64 TEXT NOT NULL, created_at_ms INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS sync_meta (id INTEGER PRIMARY KEY, version INTEGER NOT NULL DEFAULT 0)`,
  `INSERT OR IGNORE INTO sync_meta (id, version) VALUES (1, 0)`,
  `CREATE INDEX IF NOT EXISTS idx_access_keys_key_hash ON access_keys (key_hash)`,
  `CREATE INDEX IF NOT EXISTS idx_entries_domain_id ON entries (domain_id, id)`,
  `CREATE INDEX IF NOT EXISTS idx_wrapped_keys_access ON wrapped_keys (access_key_id)`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_entries_insert AFTER INSERT ON entries BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_entries_update AFTER UPDATE ON entries BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_entries_delete AFTER DELETE ON entries BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_domain_state_insert AFTER INSERT ON domain_state BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_domain_state_update AFTER UPDATE ON domain_state BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_domain_state_delete AFTER DELETE ON domain_state BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_settings_insert AFTER INSERT ON settings BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_settings_update AFTER UPDATE ON settings BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_settings_delete AFTER DELETE ON settings BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_access_keys_insert AFTER INSERT ON access_keys BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_access_keys_update AFTER UPDATE ON access_keys BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_access_keys_delete AFTER DELETE ON access_keys BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_wrapped_keys_insert AFTER INSERT ON wrapped_keys BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_wrapped_keys_update AFTER UPDATE ON wrapped_keys BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_wrapped_keys_delete AFTER DELETE ON wrapped_keys BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_domain_payloads_insert AFTER INSERT ON domain_payloads BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_domain_payloads_update AFTER UPDATE ON domain_payloads BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`,
  `CREATE TRIGGER IF NOT EXISTS sync_meta_domain_payloads_delete AFTER DELETE ON domain_payloads BEGIN UPDATE sync_meta SET version = version + 1 WHERE id = 1; END`
];
var schemaReadyByDb = new WeakMap;
function ensureSchema(env) {
  let ready = schemaReadyByDb.get(env.SYNC_DB ?? env.DB);
  if (!ready) {
    const db = dbOf(env);
    ready = db.batch(SCHEMA_STATEMENTS.map((sql) => db.prepare(sql))).then(() => {
      return;
    }, (err) => {
      schemaReadyByDb.delete(env.SYNC_DB ?? env.DB);
      throw err;
    });
    schemaReadyByDb.set(env.SYNC_DB ?? env.DB, ready);
  }
  return ready;
}
function b64encode2(bytes) {
  let s = "";
  for (let i = 0;i < bytes.length; i += 32768) {
    s += String.fromCharCode(...bytes.subarray(i, i + 32768));
  }
  return btoa(s);
}
function b64decode2(b64) {
  const s = atob(b64);
  const out = new Uint8Array(s.length);
  for (let i = 0;i < s.length; i++)
    out[i] = s.charCodeAt(i);
  return out;
}
function makeCtx(request, env) {
  const db = drizzle(dbOf(env), { schema: exports_schema });
  const origin = new URL(request.url).origin;
  const setupOk = !!env.SETUP_TOKEN && request.headers.get("x-setup-token") === env.SETUP_TOKEN;
  const transferOk = !!env.TRANSFER_TOKEN && request.headers.get("x-transfer-token") === env.TRANSFER_TOKEN;
  return {
    db: () => db,
    viewer: { isOwner: setupOk },
    invalidateQueries: () => {
      return;
    },
    agent: {
      spawnTask: async () => ({ ok: false })
    },
    blobs: {
      put: async (key, bytes) => {
        await dbOf(env).prepare("INSERT OR REPLACE INTO hosted_files (key, data_b64, created_at_ms) VALUES (?, ?, ?)").bind(key, b64encode2(bytes), Date.now()).run();
      },
      getUrl: async (key) => `https://strategy-in-two-minutes.pages.dev/self-eval-sync/download/${key}`,
      list: async (prefix) => {
        const rows = await dbOf(env).prepare("SELECT key, created_at_ms FROM hosted_files WHERE key LIKE ?").bind(`${prefix}%`).all();
        return rows.results.map((r) => ({ key: r.key, createdAtMs: r.created_at_ms }));
      },
      delete: async (key) => {
        await dbOf(env).prepare("DELETE FROM hosted_files WHERE key = ?").bind(key).run();
      }
    },
    __transferAuthorized: transferOk,
    __sharedReportFileUrl: env.SHARED_REPORT_FILE_URL ?? ""
  };
}
var src_default = {
  async fetch(request, env) {
    try {
      return await handle(request, env);
    } catch (err) {
      const detail = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
      return json(request, { error: `تعذر خادم المزامنة الآن. (${detail.slice(0, 240)})` }, 500);
    }
  }
};
async function handle(request, env) {
  const url = new URL(request.url);
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders(request) });
  }
  try {
    await ensureSchema(env);
  } catch (err) {
    return json(request, {
      error: isLimitError(err) ? LIMIT_MESSAGE : "قاعدة بيانات خادم المزامنة غير مربوطة بعد (ربط D1 باسم DB)."
    }, 503);
  }
  if (url.pathname === "/health" && request.method === "GET") {
    try {
      const row = await dbOf(env).prepare("SELECT COUNT(*) AS n FROM access_keys").first();
      return json(request, {
        ok: true,
        service: "hamza-self-eval-sync",
        initialized: (row?.n ?? 0) > 0
      });
    } catch (err) {
      return json(request, { ok: false, service: "hamza-self-eval-sync", error: LIMIT_MESSAGE }, 503);
    }
  }
  if (url.pathname.startsWith("/download/") && (request.method === "GET" || request.method === "HEAD")) {
    const key = decodeURIComponent(url.pathname.slice("/download/".length));
    let row;
    try {
      row = await dbOf(env).prepare("SELECT data_b64, created_at_ms FROM hosted_files WHERE key = ?").bind(key).first();
    } catch {
      return json(request, { error: LIMIT_MESSAGE }, 503);
    }
    if (!row || Date.now() - row.created_at_ms > 24 * 60 * 60 * 1000) {
      return json(request, { error: "هذا الملف لم يعد موجوداً؛ أعد تنزيله من المنصة." }, 404);
    }
    const name = key.split("/").pop() ?? "download";
    const bytes = b64decode2(row.data_b64);
    return new Response(request.method === "HEAD" ? null : bytes, {
      headers: {
        "content-type": "application/octet-stream",
        "content-length": String(bytes.length),
        "content-disposition": `attachment; filename*=UTF-8''${encodeURIComponent(name)}`,
        ...corsHeaders(request)
      }
    });
  }
  if (url.pathname === "/import-db" && request.method === "POST") {
    if (!env.SETUP_TOKEN || request.headers.get("x-setup-token") !== env.SETUP_TOKEN) {
      return json(request, { error: "غير مصرح." }, 403);
    }
    const body = await request.json();
    const statements = (body.statements ?? []).filter((x) => x.trim());
    const db = dbOf(env);
    let done = 0;
    for (const sql of statements) {
      await db.prepare(sql).run();
      done++;
    }
    return json(request, { ok: true, done });
  }
  if (url.pathname === "/actions" && request.method === "POST") {
    let body;
    try {
      body = await request.json();
    } catch {
      return json(request, { error: "طلب غير مقروء." }, 400);
    }
    const definition = body.action ? Actions[body.action] : undefined;
    if (!definition)
      return json(request, { error: "خطوة غير معروفة في المنصة." }, 400);
    try {
      const args = definition.request.parse(body.args ?? {});
      const data = await definition.handler(makeCtx(request, env), args);
      return json(request, { data });
    } catch (err) {
      if (isLimitError(err)) {
        return json(request, { error: LIMIT_MESSAGE }, 503);
      }
      const message = err instanceof Error && err.message ? err.message : "تعذرت الخطوة على خادم المزامنة. حاول مرة أخرى.";
      const clean = message.startsWith("[") ? "بيانات الخطوة ناقصة أو غير صحيحة. حدّث الصفحة ثم حاول مرة أخرى." : message;
      return json(request, { error: clean }, 400);
    }
  }
  return json(request, { error: "غير موجود." }, 404);
}
export {
  SyncDb,
  src_default as default
};
