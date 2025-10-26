---
layout: post
title:  "Padding and unspecified behavior"
date:   2023-06-13 19:00:00 +1000
categories: cpp
---

Most developers are aware of padding inside of structures but when it comes to what those values are or making assumptions on them it's very easy to get them wrong, theres even a reasonable possibility that some parts in this blog post get it wrong.

## What is padding?

Padding in C++ refers to extra bits or bytes added by the compiler between the members of a structure or class to ensure proper alignment. It helps optimize memory access by aligning data to memory addresses that processors can efficiently work with. Padding improves performance but can affect the size and layout of data structures.

Assuming a typical x86 compiler here is an example.

```cpp
struct ExampleStruct {
    char a; // "a" will have 3 bytes of padding to align "b" to 4 bytes
    int b;  // "b" will have no padding
    char c; // "c" will have 3 bytes of padding to align "ExampleStruct" to 4 bytes as this is the
            // alignment of "b" which has the stricted alignment requirements.
};
```

Here is how the structure looks, taking up 12 bytes
```
      0      1      2      3      4      5      6      7    
  +------+------+------+------+------+------+------+------+
0 |  a   | pad  | pad  | pad  |  b   |  b   |  b   |  b   |
  +------+------+------+------+------+------+------+------+
8 |  c   | pad  | pad  | pad  |      |      |      |      |
  +------+------+------+------+------+------+------+------+
```

The definition from the C++ standard [basic.types.general](https://eel.is/c++draft/basic.types#general-4)
> The object representation of an object of type T is the sequence of N unsigned char objects taken up by the object of type T, where N equals sizeof(T). The value representation of an object of type T is the set of bits that participate in representing a value of type T. **Bits in the object representation that are not part of the value representation are padding bits.** For trivially copyable types, the value representation is a set of bits in the object representation that determines a value, which is one discrete element of an implementation-defined set of values.

## What get's stored in the padding bits?

The definition above only says the value representation is implementation-defined but what actually goes into the padding bits?

For integers the C++ standard [basic.fundamental](https://eel.is/c++draft/basic.types#basic.fundamental-4) says

> 6.8.2 Fundamental types
>
> ...
>
> 3\. An unsigned integer type has the same object representation, value representation, and alignment requirements ([basic.align]) as the corresponding signed integer type. For each value x of a signed integer type, the value of the corresponding unsigned integer type congruent to x modulo 2<sup>N</sup>  has the same value of corresponding bits in its value representation.
>
> 4\. The width of each signed integer type shall not be less than the values specified in Table 14. The value representation of a signed or unsigned integer type comprises N bits, where N is the respective width. Each set of values for any padding bits ([basic.types.general]) in the object representation are alternative representations of the value specified by the value representation.
>
> [Note 3: **Padding bits have unspecified value**, but cannot cause traps. In contrast, see ISO C 6.2.6.2. — end note]
>
> [Note 4: The signed and unsigned integer types satisfy the constraints given in ISO C 5.2.4.2.1. — end note]
>
> Except as specified above, the width of a signed or unsigned integer type is implementation-defined.

The C standard mentioned has following

> 6.2.6.2 Integer types
>
> 1\. For unsigned integer types the bits of the object representation shall be divided into two groups: value bits and padding bits. If there are N value bits, each bit shall represent a different power of 2 between 1 and 2<sup>N−1</sup>, so that objects of that type shall be capable of representing values from 0 to 2<sup>N − 1</sup> using a pure binary representation; this shall be known as the value representation. **The values of any padding bits are unspecified.** The number of value bits N is called the width of the unsigned integer type. The type `bool` shall have one value bit and `(sizeof(bool)*CHAR_BIT)- 1` padding bits. Otherwise, there need not be any padding bits; `unsigned char` shall not have any padding bits.
>
> 2\. For signed integer types, the bits of the object representation shall be divided into three groups: value bits, padding bits, and the sign bit. If the corresponding unsigned type has width N, the signed type uses the same number of N bits, its width, as value bits and sign bit. N − 1 are value bits and the remaining bit is the sign bit. Each bit that is a value bit shall have the same value as the same bit in the object representation of the corresponding unsigned type. If the sign bit is zero, it shall not affect the resulting value. If the sign bit is one, it has value `−(2N−1)`. There need not be any padding bits; signed char shall not have any padding bits
>
> 3\. **The values of any padding bits are unspecified.** A valid object representation of a signed integer type where the sign bit is zero is a valid object representation of the corresponding unsigned type, and shall represent the same value. For any integer type, the object representation where all the bits are zero shall be a representation of the value zero in that type.

There is many other mentions within both standards further highlighting that they contain unspecified values.

There are also some notes in the C Standard which might indicate some usages for the padding bits, such as being used a parity bit or potentially changing with integer overflow.

> 5\. *NOTE 1* Some combinations of **padding bits might generate non-value representations, for example, if one padding bit is a parity bit**. Regardless, **no arithmetic operation on valid values can generate a non-value representation other than as part of an exceptional condition such as an integer overflow**. All other combinations of padding bits are alternative object representations of the value specified by the value bits.

In the C++ standard ([dcl.init](https://eel.is/c++draft/dcl.init#general-6)) there is also a concept of zero-initialization, which will set the padding to zero.

> 6 To **zero-initialize** an object or reference of type T means:
> 1. if `T` is a scalar type (6.8), the object is initialized to the value obtained by converting the integer literal 0 (zero) to `T`; <sup>90</sup>
> 2. **if `T` is a (possibly cv-qualified) non-union class type, its padding bits** (6.8) are initialized to zero bits and each non-static data member, each non-virtual base class subobject, and, if the object is not a base class subobject, each virtual base class subobject is zero-initialized;
> 3. — **if `T` is a (possibly cv-qualified) union type, its padding bits (6.8) are initialized to zero bits** and the object’s first non-static named data member is zero-initialized;
> 4. — if `T` is an array type, each element is zero-initialized;
> 5. — if `T` is a reference type, no initialization is performed.

There are a few cases which result in zero-initialization:
* Objects with **static or thread storage duration** are
zero-initialized ([basic.indet](https://eel.is/c++draft/basic.indet#1))
* As part of **value-initialization for class types that has a default constructor that is not user-provided or deleted** ([dcl.init](https://eel.is/c++draft/dcl.init#general-9.1.2))
* As part of **value-initialization for non-class and non-array types**
* As part of a **a character array initialized from a string lieteral** to fill the remainder of the array. ([dcl.init.string](https://eel.is/c++draft/dcl.init#string-3))

## Why does it matter what's in the padding bits?

There are a few situations where you want to look at the object representation of an object not just the value portion, and in particular you want them to be in a predictable and consistent format (often zero).

These include:
 * Compression of object representations
 * Hashing of object representations

These cases normally show up in different serialization use-cases, which I won't go into and especially if those cases are best-practice, often they can be the fastest method of serialization when an ABI is common between different sources.

## Why you might want to copy padding

Not only do you want 

## Why it is hard: Padding is unspecified
## Why it is hard: The stack isn't the stack
## Why it is hard: memcpy, memset etc get optimized
## Why it is hard: constructors, default member initializers
## Why it is hard: Zero initialisation and Value initialisation
## Why it is hard: Inheritance and packing
## Why it is hard: trivial and POD
## How to handle it