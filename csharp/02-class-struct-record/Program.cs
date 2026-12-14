// Week 1, Day 2: class, struct and record; generics and constraints
// Run: dotnet run --project csharp/02-class-struct-record
//
// Interview definitions (say these in one or two sentences):
//
// class:  A reference type. The variable holds a reference to an object on the heap, so
//         assigning it copies the reference and both variables see the same object.
//         Supports inheritance. Equality is by reference by default.
//         Use it for objects with identity and changing state, such as an EF Core entity or a service.
//
// struct: A value type. The variable holds the data itself, so assigning it copies the
//         whole value. No inheritance (it can implement interfaces). Never null unless nullable.
//         Use it only for small, immutable single values, such as a Point or Money.
//
// record: A type whose equality is based on its data, not its reference. The compiler
//         generates value equality, ToString and `with` for non-destructive copies.
//         `record` is a reference type; `record struct` is a value type.
//         Use it for immutable data carriers, such as DTOs and API request or response models.
//
// Generics: Code written once for a type parameter T, checked at compile time, so you get
//         type safety and no casting or boxing (List<int> stores ints directly).
//
// Constraint: A rule on T that limits which types can be used and unlocks what you can do with T.
//         `where T : class` means T must be a reference type; others are struct, new(),
//         a base class, or an interface.
//
// One-line answer to "class, struct or record?": entity = class, DTO = record, small value = struct.

// 1. class: a reference type. Both variables point to the same object.
var a = new PointClass { X = 1 };
var b = a;
b.X = 99;
Console.WriteLine($"class:  a.X = {a.X}");   // 99

// 2. struct: a value type. Assignment copies the whole value.
var s1 = new PointStruct { X = 1 };
var s2 = s1;
s2.X = 99;
Console.WriteLine($"struct: s1.X = {s1.X}"); // 1

// 3. record: a reference type that compares by value and is immutable.
var r1 = new UserDto("Asha", 30);
var r2 = new UserDto("Asha", 30);
Console.WriteLine($"record: r1 == r2 is {r1 == r2}");                         // True
Console.WriteLine($"class:  same data, == is {new PointClass() == new PointClass()}"); // False
var r3 = r1 with { Age = 31 };   // copy with one change, like { ...user, age: 31 } in TypeScript
Console.WriteLine($"record: r1 = {r1}, r3 = {r3}");

// 4. Generics with a constraint: T must be a reference type.
// var repo = new Repository<UserDto>();
// repo.Add(r1);
// repo.Add(r3);
// Console.WriteLine($"generic: repo.Count = {repo.Count}"); // 2
// new Repository<int>();   // does not compile: int is a value type, so it breaks "where T : class"

class PointClass { public int X; }

struct PointStruct { public int X; }

record UserDto(string Name, int Age);

class Repository<T> where T : class
{
    private readonly List<T> _items = new();
    public void Add(T item) => _items.Add(item);
    public int Count => _items.Count;
}
