/* =====================================================================
   AXIOM NEXUS — Python, textbook chapters
   Every code sample runs as written in Python 3; outputs are shown in
   comments.
   ===================================================================== */
nxDeep("py-basics/l1",{
 sec:[["How Python runs your program",[
  "Python is an <b>interpreted</b> language: the interpreter reads your program from top to bottom and runs each line in turn. If it meets a line it can't run, it stops and reports an <b>error</b> (an exception). Errors are not failures — they are messages telling you exactly what went wrong.",
  nxTab(["Error","Typical cause","Example"],[
   ["SyntaxError","The code isn't valid Python: a missing quote, bracket or colon","print(\"Hello)"],
   ["IndentationError","Spaces at the start of a line don't match the structure","A line inside an if block not indented"],
   ["NameError","Using a name that doesn't exist (often a typo)","print(scor) when the variable is score"],
   ["TypeError","An operation on the wrong type","\"5\" + 3"],
   ["ValueError","The right type but an impossible value","int(\"five\")"],
   ["ZeroDivisionError","Dividing by zero","10 / 0"]],"Common Python errors")]],
 ["Reading a traceback",[
  "When an error happens, Python prints a <b>traceback</b>. Read it from the <b>bottom up</b>: the last line names the error and explains it; the lines above show where it happened.",
  nxCode('price = 12000\ntotal = price + tax\nprint(total)'),
  nxCode('Traceback (most recent call last):\n  File "main.py", line 2, in <module>\n    total = price + tax\nNameError: name \'tax\' is not defined'),
  "The message says the name <code>tax</code> was used on line 2 before anything was stored in it. Fix: define it first — <code>tax = 1440</code> — or correct the spelling.",
  nxKey("Read the last line of the traceback first, then go to the line number it mentions. Most bugs are found within seconds this way.")]],
 ["Operator precedence",[
  "Like in maths, Python follows an order of operations. From highest to lowest: <b>**</b> (power) → unary minus → <b>* / // %</b> → <b>+ −</b>. Parentheses override everything.",
  nxCode('print(2 + 3 * 4)      # 14\nprint((2 + 3) * 4)    # 20\nprint(2 ** 3 ** 2)    # 512  (powers go right to left: 3 ** 2 first)\nprint(-2 ** 2)        # -4   (the power happens before the minus)\nprint((-2) ** 2)      # 4'),
  nxMyth("“-2 ** 2 is 4 because negative times negative is positive.” In Python, ** binds more tightly than the minus sign, so -2 ** 2 means -(2 ** 2) = -4. Use parentheses to say what you mean.")]],
 ["Floats are approximations",[
  "Computers store decimal numbers in binary, and many decimals (like 0.1) can't be stored exactly. Small errors appear:",
  nxCode('print(0.1 + 0.2)          # 0.30000000000000004\nprint(round(0.1 + 0.2, 2)) # 0.3\nprint(0.1 + 0.2 == 0.3)    # False'),
  "For money, a common solution is to work in the smallest whole unit (tiyin, cents) using integers, or to round results for display. Never test floats for exact equality; check whether they're close instead."]],
 ["String tools you'll use constantly",[
  nxCode('name = "  aziza karimova  "\nclean = name.strip()           # "aziza karimova"\nprint(clean.title())           # Aziza Karimova\nprint(clean.upper())           # AZIZA KARIMOVA\nprint(clean.replace("a", "o")) # ozizo korimovo\nprint(clean.count("a"))        # 4\nprint(len(clean))              # 14'),
  "f-strings can also format numbers: <code>f\"{3.14159:.2f}\"</code> gives <code>3.14</code>, and <code>f\"{1250000:,}\"</code> gives <code>1,250,000</code>."]],
 ["Mini project: a tip calculator",[
  nxCode('bill = float(input("Bill in sum: "))\npercent = float(input("Tip %: "))\ntip = bill * percent / 100\nprint(f"Tip: {tip:,.0f} sum")\nprint(f"Total: {bill + tip:,.0f} sum")'),
  nxEg("Running it","Input: bill 85000, tip 10.<br>tip = 85000 × 10 ÷ 100 = 8500.0<br>Output:<br><code>Tip: 8,500 sum</code><br><code>Total: 93,500 sum</code><br>Notice: <code>float()</code> converts the typed text into a number; <code>:,.0f</code> adds thousands separators and shows no decimals."),
  "Challenge: change the program so it also splits the total between a number of friends, and prints each person's share."]]],
 sum:["Python runs top to bottom and stops at the first error; error names tell you what went wrong.",
  "Read tracebacks from the bottom: error type and message, then the line number.",
  "Precedence: ** first (right to left), then * / // %, then + −; parentheses override.",
  "Floats are approximate: 0.1 + 0.2 isn't exactly 0.3; round for display or use whole units.",
  "String methods (strip, title, upper, replace, count) and f-string formatting are everyday tools."],
 think:["Deliberately cause each error in the table once. Read every traceback carefully.","Extend the tip calculator to split the bill between friends."],
 qs:[["What does print(2 + 3 * 2 ** 2) show?",["14","100","22","25"],0,"2 ** 2 = 4, then 3 × 4 = 12, then 2 + 12 = 14."],
  ["int(\"seven\") raises which error?",["ValueError","TypeError","NameError","SyntaxError"],0,"The type (string) is acceptable to int(), but this value can't be converted."],
  ["Why might 0.1 + 0.2 == 0.3 be False in Python?",["Floats are stored in binary and many decimals are approximations","Python can't add decimals","== compares types only","It's a syntax error"],0,"Tiny representation errors make exact equality unreliable."]]});

nxDeep("py-basics/l2",{
 sec:[["Boolean logic in depth",[
  nxTab(["A","B","A and B","A or B","not A"],[["True","True","True","True","False"],["True","False","False","True","False"],["False","True","False","True","True"],["False","False","False","False","True"]],"Truth table"),
  "Python can <b>chain comparisons</b> the way maths does: <code>0 <= score <= 100</code> means score is between 0 and 100. And it uses <b>short-circuit evaluation</b>: in <code>A and B</code>, if A is False, B is never checked; in <code>A or B</code>, if A is True, B is skipped.",
  nxCode('age = 17\nhas_ticket = True\nif age >= 16 and has_ticket:\n    print("You may enter")\nif not has_ticket or age < 12:\n    print("Please see the desk")')]],
 ["Four loop patterns",[
  "Most loops you'll ever write follow a few patterns:",
  nxCode('numbers = [12, 7, 25, 3, 18]\n\n# 1. Accumulator: build up a total\ntotal = 0\nfor n in numbers:\n    total += n\nprint(total)            # 65\n\n# 2. Counter: count matching items\nbig = 0\nfor n in numbers:\n    if n > 10:\n        big += 1\nprint(big)              # 3\n\n# 3. Tracker: remember the best so far\nbiggest = numbers[0]\nfor n in numbers:\n    if n > biggest:\n        biggest = n\nprint(biggest)          # 25\n\n# 4. Search: stop when found\nfor n in numbers:\n    if n % 5 == 0:\n        print("First multiple of 5:", n)   # 25\n        break'),
  nxKey("Before writing a loop, decide which pattern you need and what variable it keeps track of. Initialise that variable <b>before</b> the loop.")]],
 ["Tracing a loop by hand",[
  "A <b>trace table</b> records each variable after every pass of a loop. It's the most reliable way to understand code — and to find bugs.",
  nxCode('x = 1\nfor i in range(4):\n    x = x * 2\nprint(x)'),
  nxTab(["Pass","i","x after the pass"],[["start","—","1"],["1","0","2"],["2","1","4"],["3","2","8"],["4","3","16"]],"Trace table"),
  "Output: <b>16</b>. The loop body runs 4 times because <code>range(4)</code> gives 0, 1, 2, 3."]],
 ["A while loop game",[
  nxCode('import random\n\nsecret = random.randint(1, 20)\nguesses = 0\nwhile True:\n    guess = int(input("Guess 1-20: "))\n    guesses += 1\n    if guess < secret:\n        print("Higher")\n    elif guess > secret:\n        print("Lower")\n    else:\n        print(f"Correct in {guesses} guesses!")\n        break'),
  "<code>while True</code> repeats forever until <code>break</code> runs. <code>random.randint(1, 20)</code> includes both ends. A clever player can always win within 5 guesses by halving the range each time — the idea behind <b>binary search</b>, one of computing's most important algorithms."]],
 ["Nested loops",[
  nxCode('for row in range(1, 4):\n    line = ""\n    for col in range(1, 4):\n        line += f"{row * col:4}"\n    print(line)'),
  nxCode('   1   2   3\n   2   4   6\n   3   6   9'),
  "The inner loop runs completely for each pass of the outer loop: 3 × 3 = 9 products. <code>{row * col:4}</code> pads each number to a width of 4 characters so the columns line up."]],
 ["The three most common loop bugs",[
  nxUl(["<b>Off-by-one</b>: <code>range(1, 10)</code> stops at 9. To include 10, write <code>range(1, 11)</code>.","<b>Infinite loop</b>: a while condition that never becomes False because nothing inside the loop changes it.","<b>Wrong indentation</b>: a line meant to run once after the loop is indented into it, so it runs every time."]),
  nxMyth("“If my program runs without errors, it's correct.” Logic errors produce wrong answers silently. Test with small inputs whose answer you already know — and trace by hand when results look strange.")]]],
 sum:["and, or, not follow the truth table; Python chains comparisons and short-circuits.",
  "Loop patterns: accumulator, counter, tracker and search with break.",
  "Trace tables show each variable after each pass and expose bugs.",
  "while True with break suits games and input checks; halving the range is binary search.",
  "Watch for off-by-one errors, infinite loops and indentation mistakes."],
 think:["Write a loop that finds the smallest number in a list. Which pattern is it?","Play the guessing game. Can you always win in 5 guesses? Why?"],
 qs:[["How many numbers does range(2, 11, 3) produce?",["3 (2, 5, 8)","4 (2, 5, 8, 11)","9","11"],0,"11 is excluded, so the values are 2, 5 and 8."],
  ["What is printed? x = 0, then for i in range(1, 4): x += i, then print(x).",["6","3","10","4"],0,"x becomes 1, then 3, then 6."],
  ["What does 5 > 3 and 2 > 4 evaluate to?",["False","True","5","An error"],0,"and needs both to be True; 2 > 4 is False."]]});

nxDeep("py-data/l1",{
 sec:[["Lists of lists",[
  "A list can contain other lists, which is a natural way to store a table:",
  nxCode('grid = [\n    [1, 2, 3],\n    [4, 5, 6],\n    [7, 8, 9],\n]\nprint(grid[1])       # [4, 5, 6]  (the second row)\nprint(grid[1][2])    # 6          (row 1, column 2)\nfor row in grid:\n    print(sum(row))  # 6, then 15, then 24')]],
 ["List comprehensions",[
  "A <b>list comprehension</b> builds a new list in one line:",
  nxCode('squares = [n * n for n in range(1, 6)]\nprint(squares)                 # [1, 4, 9, 16, 25]\n\nnums = [4, 9, 12, 7, 20]\nevens = [n for n in nums if n % 2 == 0]\nprint(evens)                   # [4, 12, 20]'),
  "Read it like English: “n times n, for each n in range 1 to 5”. Comprehensions are compact, but a normal loop is fine when the logic is long."]],
 ["Useful tools — and one trap",[
  nxCode('scores = [78, 92, 65]\nprint(sorted(scores))           # [65, 78, 92]  new list; scores unchanged\nprint(92 in scores)             # True\nprint(scores.index(92))         # 1\nfor i, s in enumerate(scores):\n    print(i, s)                 # 0 78 / 1 92 / 2 65\nnames = ["Ali", "Dina", "Timur"]\nfor name, s in zip(names, scores):\n    print(name, s)              # Ali 78 / Dina 92 / Timur 65'),
  "The trap is <b>aliasing</b>. Assigning a list to a new name doesn't copy it — both names point to the same list:",
  nxCode('a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)        # [1, 2, 3, 4]  a changed too!\n\nc = a.copy()    # a real copy (or a[:])\nc.append(5)\nprint(a)        # [1, 2, 3, 4]  unchanged'),
  nxKey("Lists are mutable and assignment shares them. When you need an independent list, copy it.")]],
 ["Strings in more depth",[
  nxCode('word = "level"\nprint(word[::-1])              # level  (step -1 reverses)\nprint(word == word[::-1])      # True: a palindrome\n\nsentence = "Python is fun"\nwords = sentence.split()       # ["Python", "is", "fun"]\nprint("-".join(words))         # Python-is-fun\n\nvowels = 0\nfor ch in sentence.lower():\n    if ch in "aeiou":\n        vowels += 1\nprint(vowels)                  # 3'),
  "Slices take an optional third number, the <b>step</b>: <code>text[::2]</code> takes every second character; <code>text[::-1]</code> walks backwards."]],
 ["Tuples",[
  "A <b>tuple</b> is like a list that can't be changed (immutable), written with parentheses. Use tuples for fixed groups of values, like coordinates:",
  nxCode('tashkent = (41.3, 69.2)\nlat, lon = tashkent        # unpacking\nprint(lat)                 # 41.3')]],
 ["Mini project: class statistics",[
  nxCode('scores = [78, 92, 65, 88, 95, 71]\navg = sum(scores) / len(scores)\nabove = [s for s in scores if s > avg]\nprint(f"Average: {avg:.1f}")        # Average: 81.5\nprint("Above average:", above)       # [92, 88, 95]\nprint("Range:", max(scores) - min(scores))   # 30'),
  nxEg("Checking by hand","Sum = 78 + 92 + 65 + 88 + 95 + 71 = 489. Average = 489 ÷ 6 = 81.5.<br>Scores above 81.5: 92, 88, 95.<br>Range = 95 − 65 = 30.<br>Always check a program on data small enough to verify mentally."),
  nxMyth("“Strings and lists behave identically.” Both can be indexed, sliced and looped over, but strings are immutable: <code>word[0] = \"L\"</code> causes a TypeError. Build a new string instead: <code>\"L\" + word[1:]</code>.")]]],
 sum:["Lists of lists store tables: grid[row][col].",
  "List comprehensions build lists compactly, optionally with a filter.",
  "sorted(), in, index(), enumerate() and zip() are everyday tools; assignment aliases lists — copy when needed.",
  "Slices accept a step; text[::-1] reverses; split and join convert between strings and lists.",
  "Tuples are immutable groups that can be unpacked."],
 think:["Write a comprehension that keeps only the words longer than 4 letters from a sentence.","Predict what happens if you change b after b = a, then run it to check."],
 qs:[["What is [n * 2 for n in [1, 2, 3]]?",["[2, 4, 6]","[1, 2, 3, 1, 2, 3]","[3, 6, 9]","6"],0,"Each n is doubled."],
  ["What is \"python\"[1:4]?",["yth","pyt","ytho","tho"],0,"Indexes 1, 2 and 3: y, t, h."],
  ["a = [1, 2]; b = a; b.append(3). What is a?",["[1, 2, 3]","[1, 2]","[3]","An error"],0,"a and b refer to the same list."]]});

nxDeep("py-data/l2",{
 sec:[["What happens during a function call",[
  "When Python reaches a call like <code>area(4, 5)</code>, it: (1) evaluates the arguments, (2) creates a new local space for the function, (3) assigns the arguments to the parameters, (4) runs the body until <code>return</code>, and (5) replaces the call with the returned value. Then the local space disappears.",
  nxCode('def double(x):\n    return x * 2\n\nprint(double(double(3)))   # inner call first: double(3) = 6, then double(6) = 12')]],
 ["Positional, keyword and default arguments",[
  nxCode('def describe(name, age=16, city="Tashkent"):\n    return f"{name}, {age}, from {city}"\n\nprint(describe("Ali"))                    # Ali, 16, from Tashkent\nprint(describe("Dina", 17))               # Dina, 17, from Tashkent\nprint(describe("Timur", city="Bukhara"))  # Timur, 16, from Bukhara'),
  "Arguments are matched by <b>position</b> unless you name them (<b>keyword</b> arguments). Parameters with defaults must come after those without."]],
 ["Returning more than one value",[
  nxCode('def min_max(nums):\n    return min(nums), max(nums)\n\nlow, high = min_max([7, 3, 12, 5])\nprint(low, high)    # 3 12'),
  "Python actually returns a single tuple, which you can unpack into separate variables."]],
 ["Documenting and testing functions",[
  "A <b>docstring</b> describes what a function does. <code>assert</code> checks that a condition is True and stops with an error if it isn't — a simple way to test.",
  nxCode('def celsius_to_f(c):\n    """Convert a temperature from Celsius to Fahrenheit."""\n    return c * 9 / 5 + 32\n\nassert celsius_to_f(0) == 32\nassert celsius_to_f(100) == 212\nassert celsius_to_f(-40) == -40\nprint("All tests passed")'),
  nxKey("Test with values whose answers you already know — including edge cases like zero, negative numbers and empty lists.")]],
 ["A first taste of recursion",[
  "A function can call itself. Each call solves a smaller version of the problem until it reaches a simple <b>base case</b>:",
  nxCode('def factorial(n):\n    if n <= 1:          # base case\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))     # 120 = 5 * 4 * 3 * 2 * 1'),
  "Without a base case the calls would never stop, and Python would raise a RecursionError."]],
 ["Using other people's functions: modules",[
  nxCode('import math\nprint(math.sqrt(16))           # 4.0\nprint(math.pi)                 # 3.141592653589793\n\nimport random\nprint(random.choice(["rock", "paper", "scissors"]))\n\nfrom statistics import mean, median\nprint(mean([2, 4, 9]), median([2, 4, 9]))   # 5 4'),
  "Python's <b>standard library</b> comes with hundreds of modules for maths, dates, files, internet access and more. Reusing well-tested functions is faster and safer than writing everything yourself."]],
 ["Mini project: a report built from functions",[
  nxCode('def average(nums):\n    return sum(nums) / len(nums) if nums else 0\n\ndef grade(avg):\n    if avg >= 85:\n        return "A"\n    elif avg >= 70:\n        return "B"\n    elif avg >= 55:\n        return "C"\n    return "D"\n\ndef report(name, scores):\n    avg = average(scores)\n    return f"{name}: average {avg:.1f}, grade {grade(avg)}"\n\nprint(report("Malika", [90, 84, 88]))   # Malika: average 87.3, grade A\nprint(report("Bekzod", [62, 75, 70]))   # Bekzod: average 69.0, grade C'),
  nxEg("Why split the work?","Each function does one job and can be tested alone: <code>grade(87.3)</code> should be \"A\"; <code>average([])</code> should be 0 instead of crashing.<br>Malika: (90 + 84 + 88) ÷ 3 = 87.33 → A. Bekzod: (62 + 75 + 70) ÷ 3 = 69.0 → C (just below 70).<br>If the school changes its grade boundaries, only <code>grade()</code> needs editing."),
  nxMyth("“Global variables are easier than parameters.” Functions that secretly read and change global variables are hard to test and reuse. Pass data in as parameters and return results.")]]],
 sum:["A call evaluates arguments, creates a local scope, runs until return and is replaced by the returned value.",
  "Arguments can be positional or keyword; defaults come last.",
  "Return several values as a tuple and unpack them.",
  "Docstrings document; assert tests known cases and edge cases.",
  "Recursion needs a base case; modules like math, random and statistics provide tested functions."],
 think:["Write a function is_palindrome(text) and test it with assert on three examples.","Which part of a program you've written could become a function?"],
 qs:[["def f(x): return x + 1. What is f(f(f(0)))?",["3","1","0","An error"],0,"0 → 1 → 2 → 3."],
  ["describe(\"Ali\", city=\"Bukhara\") with def describe(name, age=16, city=\"Tashkent\") uses which age?",["16","None","Bukhara","An error"],0,"The default is used when age isn't given."],
  ["What does a recursive function need to avoid running forever?",["A base case","A global variable","A print statement","A loop"],0,"The base case stops the recursion."]]});
