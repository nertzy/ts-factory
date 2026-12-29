import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { buildFactory } from "./buildFactory.ts";

describe("a factory function with a complete default object", () => {
  interface MyType {
    field1: number;
    field2?: number;
  }

  let defaultObject: MyType;
  let factory: (overrides?: Partial<MyType>) => MyType;

  beforeEach(() => {
    defaultObject = {
      field1: 1,
      field2: 2,
    };

    factory = buildFactory<MyType>(defaultObject);
  });

  it("returns a copy of the default object when called with no parameters", () => {
    assert.deepEqual(factory(), defaultObject);
    assert.notEqual(factory(), defaultObject);
  });

  it("applies overrides that are passed in", () => {
    assert.deepEqual(factory({ field1: 3 }), { field1: 3, field2: 2 });
    assert.deepEqual(factory({ field2: 3 }), { field1: 1, field2: 3 });
    assert.deepEqual(factory({ field1: 3, field2: 4 }), { field1: 3, field2: 4 });
  });
});

describe("a factory function with an incomplete default object", () => {
  interface MyType {
    field1: number;
    field2?: number;
  }

  let defaultObject: MyType;
  let factory: (overrides?: Partial<MyType>) => MyType;

  beforeEach(() => {
    defaultObject = {
      field1: 1,
    };

    factory = buildFactory<MyType>(defaultObject);
  });

  it("returns a copy of the default object when called with no parameters", () => {
    assert.deepEqual(factory(), defaultObject);
    assert.notEqual(factory(), defaultObject);
  });

  it("applies overrides that are passed in", () => {
    assert.deepEqual(factory({ field1: 3 }), { field1: 3 });
    assert.deepEqual(factory({ field2: 3 }), { field1: 1, field2: 3 });
    assert.deepEqual(factory({ field1: 3, field2: 4 }), { field1: 3, field2: 4 });
  });
});
