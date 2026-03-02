import AccessControl "./authorization/access-control";
import MixinAuthorization "./authorization/MixinAuthorization";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

persistent actor {
  let accessControlState : AccessControl.AccessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type Product = {
    id : Nat;
    name : Text;
    description : Text;
    price : Nat;
    category : Text;
    imageUrl : Text;
    stock : Nat;
    createdAt : Int;
  };

  public type CartItem = {
    productId : Nat;
    quantity : Nat;
  };

  public type OrderItem = {
    productId : Nat;
    name : Text;
    price : Nat;
    quantity : Nat;
  };

  public type Order = {
    id : Nat;
    buyer : Principal;
    items : [OrderItem];
    total : Nat;
    status : Text;
    createdAt : Int;
  };

  var nextProductId : Nat = 1;
  var nextOrderId : Nat = 1;
  let products : Map.Map<Nat, Product> = Map.empty<Nat, Product>();
  let carts : Map.Map<Principal, [CartItem]> = Map.empty<Principal, [CartItem]>();
  let orders : Map.Map<Nat, Order> = Map.empty<Nat, Order>();
  var seeded : Bool = false;

  func seedProducts() {
    if (seeded) return;
    seeded := true;

    let seedData : [(Text, Text, Nat, Text, Text, Nat)] = [
      ("Wireless Headphones", "Premium noise-cancelling headphones with 30hr battery life", 9999, "Electronics", "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop", 50),
      ("Smart Watch", "Track your fitness and notifications with this sleek smartwatch", 24999, "Electronics", "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop", 30),
      ("Laptop Stand", "Ergonomic aluminium laptop stand, adjustable height", 4999, "Electronics", "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop", 100),
      ("Classic T-Shirt", "100% organic cotton, available in multiple colors", 2999, "Clothing", "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop", 200),
      ("Running Sneakers", "Lightweight performance sneakers for everyday running", 8999, "Clothing", "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop", 75),
      ("Denim Jacket", "Classic blue denim jacket, timeless style", 6999, "Clothing", "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=400&h=400&fit=crop", 40),
      ("Ceramic Mug Set", "Set of 4 handcrafted ceramic mugs, microwave safe", 3499, "Home", "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=400&fit=crop", 60),
      ("Scented Candle", "Soy wax candle with lavender and vanilla scent, 50hr burn time", 1999, "Home", "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop", 120),
    ];

    for ((name, desc, price, cat, img, stock) in seedData.vals()) {
      let product : Product = {
        id = nextProductId;
        name = name;
        description = desc;
        price = price;
        category = cat;
        imageUrl = img;
        stock = stock;
        createdAt = Time.now();
      };
      products.add(nextProductId, product);
      nextProductId += 1;
    };
  };

  seedProducts();

  public query func listProducts() : async [Product] {
    products.values().toArray();
  };

  public query func getProduct(id : Nat) : async ?Product {
    products.get(id);
  };

  public query func listProductsByCategory(category : Text) : async [Product] {
    products.values().toArray().filter(func(p : Product) : Bool { p.category == category });
  };

  public query func searchProducts(term : Text) : async [Product] {
    let lower = term.toLower();
    products.values().toArray().filter(func(p : Product) : Bool {
      p.name.toLower().contains(#text lower) or
      p.description.toLower().contains(#text lower)
    });
  };

  public shared ({ caller }) func createProduct(
    name : Text,
    description : Text,
    price : Nat,
    category : Text,
    imageUrl : Text,
    stock : Nat,
  ) : async Product {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    let product : Product = {
      id = nextProductId;
      name = name;
      description = description;
      price = price;
      category = category;
      imageUrl = imageUrl;
      stock = stock;
      createdAt = Time.now();
    };
    products.add(nextProductId, product);
    nextProductId += 1;
    product;
  };

  public shared ({ caller }) func updateProduct(
    id : Nat,
    name : Text,
    description : Text,
    price : Nat,
    category : Text,
    imageUrl : Text,
    stock : Nat,
  ) : async ?Product {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    switch (products.get(id)) {
      case (null) { null };
      case (?existing) {
        let updated : Product = {
          id = existing.id;
          name = name;
          description = description;
          price = price;
          category = category;
          imageUrl = imageUrl;
          stock = stock;
          createdAt = existing.createdAt;
        };
        products.add(id, updated);
        ?updated;
      };
    };
  };

  public shared ({ caller }) func deleteProduct(id : Nat) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    switch (products.get(id)) {
      case (null) { false };
      case (?_) {
        products.remove(id);
        true;
      };
    };
  };

  public query ({ caller }) func getCart() : async [CartItem] {
    switch (carts.get(caller)) {
      case (null) { [] };
      case (?items) { items };
    };
  };

  public shared ({ caller }) func addToCart(productId : Nat, quantity : Nat) : async [CartItem] {
    let current = switch (carts.get(caller)) {
      case (null) { [] };
      case (?items) { items };
    };
    let existingIdx = current.findIndex(func(i : CartItem) : Bool { i.productId == productId });
    let newItems = switch (existingIdx) {
      case (null) {
        current.concat([{ productId = productId; quantity = quantity }]);
      };
      case (?idx) {
        Array.tabulate(current.size(), func(i) {
          if (i == idx) { { productId = current[i].productId; quantity = current[i].quantity + quantity } }
          else { current[i] }
        });
      };
    };
    carts.add(caller, newItems);
    newItems;
  };

  public shared ({ caller }) func removeFromCart(productId : Nat) : async [CartItem] {
    let current = switch (carts.get(caller)) {
      case (null) { [] };
      case (?items) { items };
    };
    let newItems = current.filter(func(i : CartItem) : Bool { i.productId != productId });
    carts.add(caller, newItems);
    newItems;
  };

  public shared ({ caller }) func updateCartItemQuantity(productId : Nat, quantity : Nat) : async [CartItem] {
    let current = switch (carts.get(caller)) {
      case (null) { [] };
      case (?items) { items };
    };
    let newItems = if (quantity == 0) {
      current.filter(func(i : CartItem) : Bool { i.productId != productId });
    } else {
      current.map(func(i : CartItem) : CartItem {
        if (i.productId == productId) { { productId = i.productId; quantity = quantity } }
        else { i }
      });
    };
    carts.add(caller, newItems);
    newItems;
  };

  public shared ({ caller }) func clearCart() : async () {
    carts.add(caller, []);
  };

  public shared ({ caller }) func placeOrder() : async ?Order {
    let cartItems = switch (carts.get(caller)) {
      case (null) { return null };
      case (?items) { if (items.size() == 0) { return null } else { items } };
    };

    var orderItems : [OrderItem] = [];
    var total : Nat = 0;
    for (cartItem in cartItems.vals()) {
      switch (products.get(cartItem.productId)) {
        case (null) {};
        case (?p) {
          orderItems := orderItems.concat([{
            productId = p.id;
            name = p.name;
            price = p.price;
            quantity = cartItem.quantity;
          }]);
          total += p.price * cartItem.quantity;
        };
      };
    };

    if (orderItems.size() == 0) { return null };

    let order : Order = {
      id = nextOrderId;
      buyer = caller;
      items = orderItems;
      total = total;
      status = "Pending";
      createdAt = Time.now();
    };
    orders.add(nextOrderId, order);
    nextOrderId += 1;
    carts.add(caller, []);
    ?order;
  };

  public query ({ caller }) func getMyOrders() : async [Order] {
    orders.values().toArray().filter(func(o : Order) : Bool { o.buyer == caller });
  };

  public query ({ caller }) func getOrder(id : Nat) : async ?Order {
    switch (orders.get(id)) {
      case (null) { null };
      case (?o) {
        if (o.buyer == caller or AccessControl.isAdmin(accessControlState, caller)) { ?o }
        else { null }
      };
    };
  };

  public shared ({ caller }) func updateOrderStatus(id : Nat, status : Text) : async ?Order {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
    switch (orders.get(id)) {
      case (null) { null };
      case (?o) {
        let updated : Order = {
          id = o.id; buyer = o.buyer; items = o.items;
          total = o.total; status = status; createdAt = o.createdAt;
        };
        orders.add(id, updated);
        ?updated;
      };
    };
  };

  public query func listAllOrders() : async [Order] {
    orders.values().toArray();
  };
};
