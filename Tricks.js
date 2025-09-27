// js-tricks.js

// 1. [] + []
console.log("1. [] + [] =", [] + []); // ""

// 2. [] + {}
console.log("2. [] + {} =", [] + {}); // "[object Object]"

// 3. {} + []
console.log("3. {} + [] =", {} + []); // 0

// 4. true + true
console.log("4. true + true =", true + true); // 2

// 5. !!'false' vs !!false
console.log("5. !!'false' =", !!'false'); // true
console.log("   !!false =", !!false);    // false

// 6. null == undefined vs null === undefined
console.log("6. null == undefined =", null == undefined);   // true
console.log("   null === undefined =", null === undefined); // false

// 7. NaN === NaN
console.log("7. NaN === NaN =", NaN === NaN); // false

// 8. typeof null
console.log("8. typeof null =", typeof null); // "object"

// 9. Unary + coercion
console.log("9. +true =", +true);           // 1
console.log("   +false =", +false);         // 0
console.log("   +null =", +null);           // 0
console.log("   +undefined =", +undefined); // NaN

// 10. Double negation (!!) for truthy/falsy
console.log("10. !![] =", !![]);     // true
console.log("    !!{} =", !!{});     // true
console.log("    !!'' =", !!'');     // false
console.log("    !!0 =", !!0);       // false

// 11. +String (from your original question)
console.log("11. +String =", +String); // NaN
