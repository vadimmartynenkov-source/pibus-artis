#!/usr/bin/env node
/**
 * Zero-dependency validator for PIBUS / ARTIS idea files.
 *
 * It implements the subset of JSON Schema 2020-12 used by the v0.1.0 schemas:
 * $ref, const, enum, type, required, properties, additionalProperties,
 * minLength, maxLength, pattern, minimum, maximum, minItems, maxItems,
 * uniqueItems, and items.
 *
 * Usage:
 *   node tools/validate.mjs                 # validate examples/*.json
 *   node tools/validate.mjs file.json ...   # validate specific files
 *   node tools/validate.mjs examples        # validate a directory
 */

import { readFileSync, readdirSync, statSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SCHEMA_DIR = join(ROOT, "spec");
const EXAMPLES_DIR = join(ROOT, "examples");
const STANDARDS = new Set(["pibus", "artis"]);

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function loadJson(file) {
  let text;
  try {
    text = readFileSync(file, "utf8");
  } catch (error) {
    throw new Error(`Cannot read ${file}: ${error.message}`);
  }
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(`Invalid JSON in ${file}: ${error.message}`);
  }
}

function resolveRef(rootSchema, ref) {
  if (typeof ref !== "string" || !ref.startsWith("#/")) {
    throw new Error(`Unsupported $ref: ${String(ref)}`);
  }
  const segments = ref
    .slice(2)
    .split("/")
    .map((segment) => segment.replace(/~1/g, "/").replace(/~0/g, "~"));
  let node = rootSchema;
  for (const segment of segments) {
    if (!isPlainObject(node) || !(segment in node)) {
      throw new Error(`Unresolvable $ref: ${ref}`);
    }
    node = node[segment];
  }
  return node;
}

function matchesType(value, expected) {
  switch (expected) {
    case "object":
      return isPlainObject(value);
    case "array":
      return Array.isArray(value);
    case "string":
      return typeof value === "string";
    case "integer":
      return Number.isInteger(value);
    case "number":
      return typeof value === "number" && Number.isFinite(value);
    case "boolean":
      return typeof value === "boolean";
    case "null":
      return value === null;
    default:
      throw new Error(`Unsupported schema type: ${expected}`);
  }
}

function addError(errors, path, message) {
  errors.push({ path, message });
}

function validate(value, schema, rootSchema, path, errors) {
  if (!isPlainObject(schema)) {
    throw new Error(`Invalid schema at ${path}`);
  }

  if (schema.$ref !== undefined) {
    return validate(value, resolveRef(rootSchema, schema.$ref), rootSchema, path, errors);
  }

  if ("const" in schema) {
    if (JSON.stringify(value) !== JSON.stringify(schema.const)) {
      addError(errors, path, `must equal ${JSON.stringify(schema.const)}`);
      return errors;
    }
  }

  if (Array.isArray(schema.enum)) {
    const allowed = schema.enum.some((item) => JSON.stringify(item) === JSON.stringify(value));
    if (!allowed) {
      addError(errors, path, `must be one of: ${schema.enum.map((item) => JSON.stringify(item)).join(", ")}`);
    }
  }

  if (schema.type !== undefined) {
    if (!matchesType(value, schema.type)) {
      addError(errors, path, `must be ${schema.type}`);
      return errors;
    }
  }

  if (typeof value === "string") {
    if (typeof schema.minLength === "number" && value.length < schema.minLength) {
      addError(errors, path, `must contain at least ${schema.minLength} characters`);
    }
    if (typeof schema.maxLength === "number" && value.length > schema.maxLength) {
      addError(errors, path, `must contain at most ${schema.maxLength} characters`);
    }
    if (typeof schema.pattern === "string" && !new RegExp(schema.pattern, "u").test(value)) {
      addError(errors, path, `must match pattern ${schema.pattern}`);
    }
  }

  if (typeof value === "number") {
    if (typeof schema.minimum === "number" && value < schema.minimum) {
      addError(errors, path, `must be >= ${schema.minimum}`);
    }
    if (typeof schema.maximum === "number" && value > schema.maximum) {
      addError(errors, path, `must be <= ${schema.maximum}`);
    }
  }

  if (Array.isArray(value)) {
    if (typeof schema.minItems === "number" && value.length < schema.minItems) {
      addError(errors, path, `must contain at least ${schema.minItems} items`);
    }
    if (typeof schema.maxItems === "number" && value.length > schema.maxItems) {
      addError(errors, path, `must contain at most ${schema.maxItems} items`);
    }
    if (schema.uniqueItems === true) {
      const seen = new Set(value.map((item) => JSON.stringify(item)));
      if (seen.size !== value.length) {
        addError(errors, path, "must not contain duplicate items");
      }
    }
    if (schema.items !== undefined) {
      value.forEach((item, index) => {
        validate(item, schema.items, rootSchema, `${path}[${index}]`, errors);
      });
    }
  }

  if (isPlainObject(value)) {
    if (Array.isArray(schema.required)) {
      for (const key of schema.required) {
        if (!(key in value)) {
          addError(errors, `${path}.${key}`, "is required");
        }
      }
    }
    const properties = isPlainObject(schema.properties) ? schema.properties : {};
    for (const [key, child] of Object.entries(value)) {
      if (Object.prototype.hasOwnProperty.call(properties, key)) {
        validate(child, properties[key], rootSchema, `${path}.${key}`, errors);
      } else if (schema.additionalProperties === false) {
        addError(errors, `${path}.${key}`, "is not allowed");
      } else if (isPlainObject(schema.additionalProperties)) {
        validate(child, schema.additionalProperties, rootSchema, `${path}.${key}`, errors);
      }
    }
  }

  if (Array.isArray(schema.allOf)) {
    for (const subSchema of schema.allOf) {
      validate(value, subSchema, rootSchema, path, errors);
    }
  }

  return errors;
}

function collectJsonFiles(target) {
  const absolute = resolve(process.cwd(), target);
  const stat = statSync(absolute);
  if (stat.isDirectory()) {
    return readdirSync(absolute)
      .filter((name) => name.toLowerCase().endsWith(".json"))
      .sort()
      .map((name) => join(absolute, name));
  }
  return [absolute];
}

function defaultFiles() {
  return readdirSync(EXAMPLES_DIR)
    .filter((name) => name.toLowerCase().endsWith(".json"))
    .sort()
    .map((name) => join(EXAMPLES_DIR, name));
}

function displayPath(file) {
  const shown = relative(process.cwd(), file);
  return shown && !shown.startsWith("..") ? shown : basename(file);
}

function printHelp() {
  console.log(`Validate PIBUS / ARTIS idea files.

Usage:
  node tools/validate.mjs                 validate every file in examples/
  node tools/validate.mjs <file-or-dir>   validate specific files or a directory

Exit code: 0 if every file is valid, 1 otherwise.`);
}

function main() {
  const rawArgs = process.argv.slice(2);
  if (rawArgs.includes("--help") || rawArgs.includes("-h")) {
    printHelp();
    return;
  }

  let files;
  try {
    files = rawArgs.length === 0 ? defaultFiles() : rawArgs.flatMap(collectJsonFiles);
  } catch (error) {
    console.error(`error: ${error.message}`);
    process.exitCode = 1;
    return;
  }

  if (files.length === 0) {
    console.error("error: no JSON files found");
    process.exitCode = 1;
    return;
  }

  let passed = 0;
  let failed = 0;

  for (const file of files) {
    const label = displayPath(file);
    let data;
    try {
      data = loadJson(file);
    } catch (error) {
      console.log(`FAIL  ${label}`);
      console.log(`      ${error.message}`);
      failed += 1;
      continue;
    }

    if (!isPlainObject(data)) {
      console.log(`FAIL  ${label}`);
      console.log("      the root value must be a JSON object");
      failed += 1;
      continue;
    }

    const standard = data.standard;
    if (!STANDARDS.has(standard)) {
      console.log(`FAIL  ${label}`);
      console.log('      $.standard: must be "pibus" or "artis"');
      failed += 1;
      continue;
    }

    let schema;
    try {
      schema = loadJson(join(SCHEMA_DIR, `${standard}.schema.json`));
    } catch (error) {
      console.log(`FAIL  ${label}`);
      console.log(`      ${error.message}`);
      failed += 1;
      continue;
    }

    const errors = validate(data, schema, schema, "$", []);
    if (errors.length === 0) {
      console.log(`PASS  ${label}`);
      passed += 1;
    } else {
      console.log(`FAIL  ${label}`);
      for (const error of errors) {
        console.log(`      ${error.path}: ${error.message}`);
      }
      failed += 1;
    }
  }

  console.log(`\n${passed} passed, ${failed} failed, ${files.length} total`);
  if (failed > 0) {
    process.exitCode = 1;
  }
}

main();
