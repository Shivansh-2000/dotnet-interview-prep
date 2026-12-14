# dotnet-interview-prep

Practice code and notes for senior full-stack (Angular + .NET) interviews. The repo follows a nine-week study plan running from 14 December 2026 to 14 February 2027: C# and ASP.NET Core first, then EF Core and SQL, frontend revision, system design, and a portfolio project. Thirty minutes of DSA runs every weekday alongside it.

## Layout

The folders below are planned and will be added as each week starts.

| Folder | What goes in it |
|---|---|
| `csharp/` | Small console apps, one per C# topic (types, generics, collections, LINQ, async) |
| `aspnetcore/` | Web API experiments: pipeline, middleware, DI lifetimes, validation, auth |
| `efcore-sql/` | EF Core models and migrations, plus SQL query practice |
| `dsa/` | DSA solutions: TypeScript in weeks 1 and 2, C# from week 3 |
| `notes/` | Short notes in my own words, written after each topic |

## Running the code

Each C# topic is its own console project:

```bash
dotnet new console -n Day2
cd Day2
dotnet run
```

The TypeScript DSA solutions run with `npx tsx <file>.ts`.

## Progress

### C# fundamentals (week 1)

| Topic | Status |
|---|---|
| Value vs reference types, stack and heap, boxing | Done |
| class, struct and record; immutability | In progress |
| Generics and constraints | In progress |
| Interfaces vs abstract classes; inheritance and polymorphism | Not started |
| Collections: List, Dictionary, HashSet | Not started |
| LINQ; deferred execution; IEnumerable vs IQueryable | Not started |
| async/await, Task, CancellationToken | Not started |
| Exceptions, using and IDisposable | Not started |
| Delegates, lambdas, events, extension methods | Not started |

### DSA log

| # | Problem | Pattern | Approach | Time | Space |
|---|---|---|---|---|---|
| 217 | Contains Duplicate | Arrays and hashing | Sort and compare neighbours; then Set of seen values | O(n log n); O(n) | O(n) |
| 219 | Contains Duplicate II | Arrays and hashing | Sliding window: a Set holding the last k values | O(n) | O(k) |
| 242 | Valid Anagram | Arrays and hashing | Sort and compare; then one-pass letter count in a Map | O(n log n); O(n) | O(n) |

Problems I needed the solution for get solved again from a blank file two days later.
