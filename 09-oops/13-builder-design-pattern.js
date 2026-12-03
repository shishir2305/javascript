
// ============================================
// BUILDER DESIGN PATTERN IN JAVASCRIPT
// ============================================

// PROBLEM:
// Imagine creating an Order object with multiple properties.
// Some are required, while others are optional.

// 1. WITHOUT BUILDER PATTERN

class Order {
  constructor(userId, productId, quantity, address, coupon, giftWrap) {
    this.userId = userId;
    this.productId = productId;
    this.quantity = quantity;
    this.address = address;
    this.coupon = coupon;
    this.giftWrap = giftWrap;
  }
}

// Problems:
// 1. Difficult to remember the order of arguments.
// 2. Too many constructor parameters.
// 3. Optional properties make object creation confusing.
// 4. Adding more properties makes the constructor harder to maintain.

const order1 = new Order(
  101, 501, 2, "Kolkata", "SAVE20", true
);


// 2. SOLUTION: BUILDER DESIGN PATTERN

// Instead of passing everything through a constructor,
// configure the object step by step and create it using build().

// Product: Represents the final object.

class Order {
  constructor(userId, productId, quantity, address, coupon, giftWrap) {
    this.userId = userId;
    this.productId = productId;
    this.quantity = quantity;
    this.address = address;
    this.coupon = coupon;
    this.giftWrap = giftWrap;

    Object.freeze(this);
  }

  // Static method provides an entry point to the Builder.
  static builder(userId, productId, quantity) {
    return new OrderBuilder(userId, productId, quantity);
  }
}


// Builder: Responsible for configuring the final object.

class OrderBuilder {
  constructor(userId, productId, quantity) {
    // Required properties
    this.userId = userId;
    this.productId = productId;
    this.quantity = quantity;

    // Optional properties with default values
    this.address = null;
    this.coupon = null;
    this.giftWrap = false;
  }

  setAddress(address) {
    this.address = address;
    return this; // Returns the same Builder object.
  }

  setCoupon(coupon) {
    this.coupon = coupon;
    return this;
  }

  enableGiftWrap() {
    this.giftWrap = true;
    return this;
  }

  // Validates and creates the final Order object.
  build() {
    if (
      this.userId == null ||
      this.productId == null ||
      !Number.isInteger(this.quantity) ||
      this.quantity <= 0
    ) {
      throw new Error("Invalid order details");
    }

    return new Order(
      this.userId,
      this.productId,
      this.quantity,
      this.address,
      this.coupon,
      this.giftWrap
    );
  }
}


// 3. USING THE BUILDER

const order2 = Order.builder(101, 501, 2)
  .setAddress("Kolkata")
  .setCoupon("SAVE20")
  .enableGiftWrap()
  .build();

console.log(order2);

// Output:
// {
//   userId: 101,
//   productId: 501,
//   quantity: 2,
//   address: "Kolkata",
//   coupon: "SAVE20",
//   giftWrap: true
// }


// 4. HOW DOES return this WORK?

// return this returns the SAME Builder object.
// This allows us to chain multiple methods.

// setAddress() -> returns Builder
// setCoupon()  -> returns Builder
// enableGiftWrap() -> returns Builder
// build() -> returns final Order object.


// ============================================
// QUICK REVISION
// ============================================

// Builder is a CREATIONAL design pattern.

// Problem:
// Complex constructors with too many arguments.

// Solution:
// Configure objects step by step using a separate Builder.

// Core concepts:
// 1. Product  -> Final object.
// 2. Builder  -> Configures the object.
// 3. build()  -> Validates and creates the object.
// 4. return this -> Enables method chaining.

// USE WHEN:
// Object creation involves multiple optional properties
// or complex configuration.

// AVOID WHEN:
// A simple constructor or object literal is sufficient.

// BUILDER VS FACTORY:
// Builder -> Creates an object step by step.
// Factory -> Creates an appropriate object based on input.

// ============================================
