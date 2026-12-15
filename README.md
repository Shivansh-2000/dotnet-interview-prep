# dotnet-interview-prep

Practice code and notes for senior full-stack (Angular + .NET) interviews. The repo follows a nine-week study plan running from 14 December 2026 to 14 February 2027: C# and ASP.NET Core first, then EF Core and SQL, frontend revision, system design, and a portfolio project. Thirty minutes of DSA runs every weekday alongside it.

## Layout

`csharp/` and `dsa/` are in use; the other folders will be added as their weeks start.

| Folder | What goes in it |
|---|---|
| `csharp/` | Small console apps, one per C# topic (types, generics, collections, LINQ, async) |
| `aspnetcore/` | Web API experiments: pipeline, middleware, DI lifetimes, validation, auth (planned) |
| `efcore-sql/` | EF Core models and migrations, plus SQL query practice (planned) |
| `dsa/` | DSA solutions: TypeScript in weeks 1 and 2, C# from week 3 |
| `notes/` | Short notes in my own words, written after each topic (planned) |

## Running the code

Each C# topic is its own console project. Run one from the repo root:

```bash
dotnet run --project csharp/02-class-struct-record
```

Start a new topic with `dotnet new console -n <Name> -o csharp/<nn-topic>`.

The TypeScript DSA solutions run with `npx tsx dsa/<file>.ts`.

## Progress

### C# fundamentals (week 1)

| Topic | Status | Code |
|---|---|---|
| Value vs reference types, stack and heap, boxing | Done | |
| class, struct and record; immutability | Done | [02-class-struct-record](csharp/02-class-struct-record/Program.cs) |
| Generics and constraints | Done | [02-class-struct-record](csharp/02-class-struct-record/Program.cs) |
| Interfaces vs abstract classes; inheritance and polymorphism | Next | |
| Collections: List, Dictionary, HashSet | Not started | |
| LINQ; deferred execution; IEnumerable vs IQueryable | Not started | |
| async/await, Task, CancellationToken | Not started | |
| Exceptions, using and IDisposable | Not started | |
| Delegates, lambdas, events, extension methods | Not started | |

### DSA log

| # | Problem | Pattern | Approach | Time | Space |
|---|---|---|---|---|---|
| [1](dsa/0001-two-sum.ts) | Two Sum | Arrays and hashing | Two nested loops; then one-pass Map of value to index | O(n²); O(n) | O(1); O(n) |
| [217](dsa/0217-contains-duplicate.ts) | Contains Duplicate | Arrays and hashing | Sort and compare neighbours; then Set of seen values | O(n log n); O(n) | O(n) |
| [219](dsa/0219-contains-duplicate-ii.ts) | Contains Duplicate II | Arrays and hashing | Sliding window: a Set holding the last k values | O(n) | O(k) |
| [242](dsa/0242-valid-anagram.ts) | Valid Anagram | Arrays and hashing | Sort and compare; then one-pass letter count in a Map | O(n log n); O(n) | O(n) |

Problems I needed the solution for get solved again from a blank file two days later.
