import type { Topic } from "./types";

export const mathTopics: Topic[] = [
  {
    id: "probability",
    unit: "Mathematics",
    title: "Probability",
    kicker: "Coins, dice, cards, conditional",
    priority: "Must-do",
    expectedMarks: "10–25 marks",
    hours: 3,
    summary:
      "Build the sample space first and the marks follow. Every paper has coins, dice or cards; some years add balls in an urn and conditional probability. The key skill is counting favourable outcomes without double counting.",
    examFocus: [
      "Sample space for a die, two coins, two dice",
      "Random variable X = sum of two dice; P(X < 7)",
      "Probability of a King–Queen pair given a face card",
      "Conditional probability and independent events",
    ],
    sections: [
      {
        id: "probability-basics",
        title: "1. The four words you need",
        blocks: [
          {
            t: "table",
            head: ["Word", "Meaning", "Example"],
            rows: [
              ["Experiment", "A process with more than one possible result", "Rolling a die"],
              ["Sample space S", "The set of all possible outcomes", "S = {1,2,3,4,5,6}"],
              ["Event", "A subset of the sample space", "A = {2,4,6} (even number)"],
              ["Probability P(A)", "A number from 0 to 1 measuring how likely A is", "P(even) = 3/6 = 1/2"],
            ],
          },
          {
            t: "formula",
            text: "Classical rule: P(A) = number of favourable outcomes / number of equally likely outcomes = |A| / |S|.\nAxioms: 0 ≤ P(A) ≤ 1, P(S) = 1, P(∅) = 0.",
          },
          {
            t: "diagram",
            name: "vennKingHeart",
            caption: "A Venn diagram makes inclusion–exclusion visible: the King of hearts lies in both events, so it is counted twice and must be subtracted once. In conditional card questions, the same habit applies — reduce the denominator to the given event, then count the overlap only once.",
          },
          {
            t: "formula",
            text: "Complement: P(A′) = 1 − P(A).\nAddition: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).\nMutually exclusive: P(A ∩ B) = 0.",
          },
          {
            t: "note",
            variant: "tip",
            title: "Always name the sample space",
            text: "Write S explicitly on your script, then write A as a set, then count. This gives partial marks even if the final arithmetic slips. Do not count HH, HT, TH, TT as three outcomes: order matters when the coins are distinct.",
          },
        ],
      },
      {
        id: "conditional-independence",
        title: "2. Conditional probability and independence",
        blocks: [
          {
            t: "diagram",
            name: "probTreeCards",
            caption: "The same card problem with and without replacement. Follow a branch and multiply; add the branches that produce the event. Without replacement the second denominator is 11 — this is exactly where 8/33 comes from.",
          },
          {
            t: "formula",
            text: "P(A | B) = P(A ∩ B) / P(B), provided P(B) > 0.\nMultiplication rule: P(A ∩ B) = P(A | B) · P(B).\nIndependent: P(A ∩ B) = P(A) · P(B), equivalently P(A | B) = P(A).",
            caption: "The vertical bar means ‘given that we already know B happened’. It shrinks the sample space to B.",
          },
          {
            t: "compare",
            head: ["Dependent events", "Independent events"],
            rows: [
              ["The occurrence of one changes the probability of the other.", "The occurrence of one has no effect on the other."],
              ["Example: drawing two cards without replacement.", "Example: a coin toss and a die roll."],
              ["P(A ∩ B) = P(A) · P(B | A).", "P(A ∩ B) = P(A) · P(B)."],
              ["Sample space for the second draw has changed.", "Sample space for the second event is unchanged."],
            ],
          },
          {
            t: "example",
            title: "Cards: face card and King–Queen pair",
            q: "From a standard deck of 52 cards, find the probability of drawing a King–Queen pair given that the cards drawn are face cards.",
            steps: [
              "Face cards = J, Q, K in four suits = 12 cards. The condition reduces the sample space to those 12 cards; we draw two of them.",
              "Total conditioned outcomes: C(12,2) = 12! / (2! · 10!) = 66.",
              "Favourable: one King and one Queen. Choose the King in 4 ways and the Queen in 4 ways; order does not matter for a pair: 4 × 4 = 16.",
              "Conditioning is built into the denominator: P = 16/66. Divide both by 2 → 8/33. A hand {K,Q} is unordered, so there are 16 different K–Q pairs.",
              "Careful check with ordered draws: total 12 × 11 = 132, favourable 4 × 4 × 2 orders = 32; 32/132 = 8/33. The two methods agree ✓.",
            ],
            answer: "P(King–Queen pair | both drawn cards are face cards) = 16/66 = 8/33 ≈ 0.242. If the intended event is a K and Q of the same suit, the favourable count is 4, giving 4/66 = 2/33. State your interpretation.",
          },
          {
            t: "note",
            variant: "prof",
            title: "Wording warning from the paper",
            text: "The question says ‘given that the card drawn is a face card’ (singular) but asks for a pair. A pair requires two draws. The standard intended solution is ‘two cards are drawn; given both are face cards’. Write that assumption at the start of your answer. Our checked answer is 8/33.",
          },
        ],
      },
      {
        id: "probability-examples",
        title: "3. The worked examples the paper repeats",
        blocks: [
          {
            t: "diagram",
            name: "diceSumGrid",
            caption: "The 6 × 6 grid is the sample space. Green cells are X < 7; the main diagonal is X = 7. Count cells — never assume the sums are equally likely. This one picture answers Q7(a) and explains the 1,2,3,4,5,6,5,4,3,2,1 distribution.",
          },
          {
            t: "example",
            title: "Random variable: sum of two dice",
            q: "Consider rolling two dice. Define a random variable representing the sum, and determine the event where the sum is less than 7.",
            steps: [
              "Each die has 6 outcomes, so the sample space has 6 × 6 = 36 ordered pairs (a,b).",
              "Define X: S → {2,3,…,12} by X(a,b) = a + b.",
              "Event X < 7 = {(1,1), (1,2), …, (1,5); (2,1) … (2,4); (3,1),(3,2),(3,3); (4,1),(4,2); (5,1)}.",
              "Count by rows: 5 + 4 + 3 + 2 + 1 = 15 outcomes.",
              "P(X < 7) = 15/36 = 5/12.",
            ],
            answer: "X = sum of the two faces. A = {X < 7} = {sum 2,3,4,5,6}; P(A) = 15/36 = 5/12. The full distribution is 1,2,3,4,5,6,5,4,3,2,1 over sums 2 to 12.",
          },
          {
            t: "table",
            head: ["Sum k", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
            rows: [
              ["Outcomes", "1", "2", "3", "4", "5", "6", "5", "4", "3", "2", "1"],
              ["P(X = k)", "1/36", "2/36", "3/36", "4/36", "5/36", "6/36", "5/36", "4/36", "3/36", "2/36", "1/36"],
            ],
            caption: "Probability distribution of X. The counts are symmetric and add to 36.",
          },
          {
            t: "diagram",
            name: "probTreeCoins",
            caption: "A two-level probability tree for two coins and a die. There are 24 leaves, each with probability 1/24. The paper’s Q7(b) is read directly off these branches: HH & odd = 3/24, same coins & prime = 6/24.",
          },
          {
            t: "example",
            title: "Two coins and a die",
            q: "Toss two coins and roll a die. Find P(head–head and an odd die) and P(same outcome on both coins and a prime die).",
            steps: [
              "Independent choices → total outcomes = 2 × 2 × 6 = 24.",
              "(i) Coins HH: 1 way. Odd die: {1,3,5} = 3 ways. Favourable = 1 × 3 = 3. P = 3/24 = 1/8.",
              "(ii) Same on both coins: {HH, TT} = 2 ways. Prime die: {2,3,5} = 3 ways. Favourable = 2 × 3 = 6. P = 6/24 = 1/4.",
              "Note 1 is not prime; 2 is prime. State the accepted convention.",
            ],
            answer: "(i) 1/8. (ii) 1/4.",
          },
          {
            t: "diagram",
            name: "urnTree",
            caption: "Urn tree for 4 red and 6 blue balls. Each second-level fraction uses the reduced pool: 3/9, 6/9, 4/9, 5/9. The four leaf probabilities add to 1, which is your built-in check.",
          },
          {
            t: "example",
            title: "Urn / coloured balls (possible pattern)",
            q: "A bag has 5 red and 3 blue balls. Draw two without replacement. Find P(second is blue | first is red) and P(both different colours).",
            steps: [
              "After removing a red ball, 7 balls remain: 5 red and 2 blue. P(second blue | first red) = 2/7.",
              "Both different = (red then blue) or (blue then red) = (5/8)(3/7) + (3/8)(5/7).",
              "= 15/56 + 15/56 = 30/56 = 15/28.",
              "Alternative counting: favourable unordered = 5×3 = 15; total hands = C(8,2) = 28 → 15/28 ✓.",
            ],
            answer: "P(B₂ | R₁) = 2/7; P(different colours) = 15/28. With replacement, the answers would be 3/8 and 30/64 = 15/32.",
          },
          {
            t: "example",
            title: "At least one",
            q: "A die is rolled 3 times. Find the probability of at least one six.",
            steps: [
              "‘At least one’ is easiest through the complement: ‘no six at all’.",
              "P(no six in one roll) = 5/6. Independent rolls → (5/6)³ = 125/216.",
              "P(at least one six) = 1 − 125/216 = 91/216.",
              "Sanity check: each roll alone has chance 1/6 ≈ 0.167; three rolls must increase it, while still staying below 1. 91/216 ≈ 0.421 is a sensible result.",
            ],
            answer: "91/216 ≈ 0.421.",
          },
        ],
      },
      {
        id: "probability-more",
        title: "4. Counting, expected value and harder drills",
        blocks: [
          {
            t: "formula",
            text: "Permutation (order matters): nPr = n!/(n−r)!.\nCombination (order does not matter): nCr = n!/(r!(n−r)!).\nWith replacement: n^r choices. Without replacement: nPr choices.",
            caption: "Ask yourself one question before every count: does swapping two chosen items give a new outcome? If yes, use permutations; if no, use combinations.",
          },
          {
            t: "example",
            title: "Committee: combination, not permutation",
            q: "A committee of 3 is chosen from 10 people. In how many ways can this be done?",
            steps: [
              "The order of the three names does not create a different committee → combinations.",
              "C(10,3) = 10!/(3!·7!) = (10·9·8)/(3·2·1) = 720/6 = 120.",
              "If instead we chose a chair, a secretary and a treasurer (distinct roles), the count would be 10P3 = 10·9·8 = 720.",
            ],
            answer: "C(10,3) = 120 committees. With distinct roles it would be 720.",
          },
          {
            t: "example",
            title: "Exactly one ace — the factor of 2",
            q: "Two cards are drawn without replacement. Find P(exactly one ace).",
            steps: [
              "Two cases: ace first or ace second.",
              "Ace then non-ace: (4/52)(48/51). Non-ace then ace: (48/52)(4/51).",
              "Add: 2 × (4/52)(48/51) = 384/2652 = 32/221.",
              "Combination check: C(4,1)·C(48,1)/C(52,2) = (4·48)/1326 = 192/1326 = 32/221 ✓.",
            ],
            answer: "32/221 ≈ 0.145. Forgetting the two orders gives half of this, which is the classic error.",
          },
          {
            t: "example",
            title: "Expected value of the sum",
            q: "Two fair dice are rolled and X is the sum. Find E[X] and Var(X).",
            steps: [
              "One die: E[D] = (1+2+3+4+5+6)/6 = 21/6 = 3.5.",
              "E[X] = E[D₁] + E[D₂] = 7.",
              "Var(D) = E[D²] − (E[D])² = 91/6 − 12.25 = 35/12.",
              "The dice are independent, so Var(X) = 35/12 + 35/12 = 35/6 ≈ 5.833.",
            ],
            answer: "E[X] = 7 and Var(X) = 35/6. For a single die, Var = 35/12.",
          },
          {
            t: "example",
            title: "Counting the complement on three coins",
            q: "Three fair coins are tossed. Find P(at least two heads).",
            steps: [
              "S has 2³ = 8 ordered outcomes: HHH, HHT, HTH, THH, HTT, THT, TTH, TTT.",
              "At least two heads means exactly 2 or exactly 3: HHT, HTH, THH, HHH → 4 outcomes.",
              "P = 4/8 = 1/2. Complement check: at most one head has H? 1 + 3 = 4 outcomes, also 1/2 ✓.",
            ],
            answer: "1/2. Notice that ‘exactly two heads’ alone would be 3/8, not 1/2.",
          },
          {
            t: "note",
            variant: "exam",
            title: "The exam habit that prevents most lost marks",
            text: "Write |S| first, then the favourable event as a set or a count, then substitute. For ‘at least one’, switch to the complement. For conditional probability, shrink the denominator to the given event. For independent combined experiments, multiply the separately counted favourables.",
          },
        ],
      },
      {
        id: "probability-qa",
        title: "5. Possible probability questions",
        blocks: [
          {
            t: "qa",
            items: [
              {
                q: "Write the sample space for a single die and for tossing two coins.",
                marks: 2,
                answer: ["Die: S = {1,2,3,4,5,6}.", "Two coins: S = {HH, HT, TH, TT}. Each simple outcome has probability 1/4."],
              },
              {
                q: "What is conditional probability? Give the formula.",
                marks: 3,
                answer: [
                  "P(A | B) is the probability of A when we already know B occurred.",
                  "P(A | B) = P(A ∩ B)/P(B), P(B) > 0.",
                  "The new sample space is B, not the original S.",
                ],
              },
              {
                q: "Two cards are drawn without replacement. Find P(both are aces).",
                marks: 4,
                answer: [
                  "First ace: 4/52. After one ace, 51 cards remain and 3 are aces.",
                  "P = (4/52)(3/51) = 12/2652 = 1/221.",
                  "Check with combinations: C(4,2)/C(52,2) = 6/1326 = 1/221.",
                ],
              },
              {
                q: "State whether A and B are independent: P(A)=0.4, P(B)=0.5, P(A∩B)=0.2.",
                marks: 2,
                answer: ["P(A)·P(B) = 0.4×0.5 = 0.20 = P(A∩B).", "Therefore A and B are independent."],
              },
              {
                q: "A card is drawn at random. Find P(king or red).",
                marks: 3,
                answer: [
                  "P(king) = 4/52, P(red) = 26/52, P(red king) = 2/52.",
                  "Inclusion–exclusion: (4 + 26 − 2)/52 = 28/52 = 7/13.",
                ],
              },
              {
                q: "What is the expected value of X = sum of two fair dice?",
                marks: 4,
                answer: [
                  "Sums are symmetric around 7; E[X] = 7 by symmetry.",
                  "Or E[X] = E[D₁] + E[D₂] = 3.5 + 3.5 = 7.",
                  "Variance of one die = 35/12 ≈ 2.917; for two independent dice Var(X) = 35/6 ≈ 5.833.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "matrices",
    unit: "Mathematics",
    title: "Matrices, Determinants & Inverses",
    kicker: "Conditions, multiplication, A⁻¹",
    priority: "High",
    expectedMarks: "15 marks",
    hours: 2,
    summary:
      "Matrix questions are method marks. Write the dimensions before multiplying, show the determinant expansion, and always verify A·A⁻¹ = I. Never divide matrices.",
    examFocus: [
      "When AB and BA are defined",
      "Multiply the given 3×3 and 3×2 matrices",
      "Find C⁻¹ for the given 3×3 matrix",
      "State conditions for an inverse to exist",
    ],
    sections: [
      {
        id: "matrix-conditions",
        title: "1. Dimensions control everything",
        blocks: [
          {
            t: "p",
            text: `An **m × n matrix** has m rows and n columns. Write dimensions first, every time. It prevents most matrix mistakes.`,
          },
          {
            t: "table",
            head: ["Operation", "Condition", "Result"],
            rows: [
              ["A + B / A − B", "A and B must have exactly the same dimensions.", "Same dimension m × n."],
              ["kA (scalar)", "Always allowed.", "Same dimension; multiply every entry by k."],
              ["AB", "columns of A = rows of B. (m×n)(n×p) → m×p.", "Dimensions m × p."],
              ["BA", "columns of B must equal rows of A.", "May be undefined even when AB is defined."],
              ["A⁻¹", "A must be square and det(A) ≠ 0.", "Same dimension; A·A⁻¹ = I."],
            ],
          },
          {
            t: "note",
            variant: "warn",
            title: "Matrix multiplication is not commutative",
            text: "In general AB ≠ BA. AB and BA may have different sizes, or one may not exist. In our paper, AB is possible but BA is not.",
          },
          {
            t: "formula",
            text: "(AB)ᵢⱼ = (row i of A) · (column j of B).\nA is 3×3 and B is 3×2, so AB exists and is 3×2. BA is undefined because B has 2 columns but A has 3 rows (2 ≠ 3).",
          },
          {
            t: "matrix",
            label: "A (3 × 3)",
            rows: [
              ["2", "3", "1"],
              ["4", "0", "−1"],
              ["1", "−2", "5"],
            ],
          },
          {
            t: "diagram",
            name: "matrixWorkflow",
            caption: "Dimensions decide everything. AB is 3×2 because 3 = 3 internally; BA is impossible because 2 ≠ 3. The diagram also marks the corrected second row of AB, [1, 1].",
          },
          {
            t: "matrix",
            label: "B (3 × 2)",
            rows: [
              ["1", "0"],
              ["−2", "4"],
              ["3", "−1"],
            ],
          },
          {
            t: "steps",
            title: "Multiplication AB, entry by entry",
            items: [
              "Row 1 of A · column 1 of B: (2)(1) + (3)(−2) + (1)(3) = 2 − 6 + 3 = −1.",
              "Row 1 · column 2: (2)(0) + (3)(4) + (1)(−1) = 0 + 12 − 1 = 11.",
              "Row 2 · column 1: (4)(1) + (0)(−2) + (−1)(3) = 4 − 0 − 3 = 1. Row 2 · column 2: (4)(0) + (0)(4) + (−1)(−1) = 0 + 0 + 1 = 1.",
              "Row 3 · column 1: 1 + 4 + 15 = 20. Row 3 · column 2: 0 − 8 − 5 = −13.",
            ],
          },
          {
            t: "formula",
            text: "AB = [[−1, 11], [1, 1], [20, −13]]  (3 × 2)\nBA is not defined, because B is 3 × 2 and A is 3 × 3: the inner dimensions 2 and 3 disagree.",
          },
        ],
      },
      {
        id: "determinant-inverse",
        title: "2. Determinant and inverse",
        blocks: [
          {
            t: "formula",
            text: "3×3 determinant by first-row expansion:\ndet A = a₁₁(a₂₂a₃₃ − a₂₃a₃₂) − a₁₂(a₂₁a₃₃ − a₂₃a₃₁) + a₁₃(a₂₁a₃₂ − a₂₂a₃₁).\n2×2: det [[a,b],[c,d]] = ad − bc.",
          },
          {
            t: "matrix",
            label: "C",
            rows: [
              ["1", "2", "3"],
              ["0", "1", "4"],
              ["5", "6", "0"],
            ],
          },
          {
            t: "steps",
            title: "Inverse of C, working shown",
            items: [
              "Find the determinant: det C = 1(1·0 − 4·6) − 2(0·0 − 4·5) + 3(0·6 − 1·5).",
              "= 1(−24) − 2(−20) + 3(−5) = −24 + 40 − 15 = 1. Since 1 ≠ 0, C⁻¹ exists.",
              "Compute each cofactor with signs + − + / − + − / + − +. Cofactor matrix = [[−24, 20, −5], [18, −15, 4], [5, −4, 1]].",
              "Transpose to get adj C = [[−24, 18, 5], [20, −15, −4], [−5, 4, 1]].",
              "C⁻¹ = (1/det C) · adj C. Because det = 1, C⁻¹ equals the adjugate.",
              "Verify C·C⁻¹ = I: row 1 gives 1,0,0; row 2 gives 0,1,0; row 3 gives 0,0,1 ✓.",
            ],
          },
          {
            t: "formula",
            text: "C⁻¹ = [[−24, 18, 5], [20, −15, −4], [−5, 4, 1]].",
            caption: "Conditions for C⁻¹: C must be square and det C ≠ 0. A square matrix with determinant 0 is singular and has no inverse.",
          },
          {
            t: "note",
            variant: "tip",
            title: "Cofactor sign board",
            text: "Write + − + / − + − / + − + first and keep it beside you. Most lost marks come from a wrong sign, not a wrong minor. Also verify one entry of A·A⁻¹ by hand.",
          },
        ],
      },
      {
        id: "matrix-more",
        title: "3. A second inverse and a system",
        blocks: [
          {
            t: "diagram",
            name: "inversePipeline",
            caption: "The inverse is a pipeline, not one formula: check square → determinant → cofactors → transpose → divide by det → verify A·A⁻¹ = I. If the determinant is 0, stop at stage 2.",
          },
          {
            t: "example",
            title: "A full 3×3 inverse from scratch",
            q: "Find the inverse of D = [[2,0,1],[0,3,0],[1,0,2]].",
            steps: [
              "det D = 2(3·2 − 0·0) − 0 + 1(0·0 − 3·1) = 12 − 3 = 9.",
              "Cofactors: C₁₁ = 6, C₁₂ = 0, C₁₃ = −3; C₂₁ = 0, C₂₂ = 3, C₂₃ = 0; C₃₁ = −3, C₃₂ = 0, C₃₃ = 6.",
              "Cofactor matrix = [[6,0,−3],[0,3,0],[−3,0,6]]. Transpose (symmetric here) → adj D is the same.",
              "D⁻¹ = adj D / 9 = [[2/3, 0, −1/3], [0, 1/3, 0], [−1/3, 0, 2/3]].",
              "Check row 1 of D with columns of D⁻¹: (4/3 − 1/3, 0, −2/3 + 2/3) = (1,0,0) ✓.",
            ],
            answer: "D⁻¹ = (1/9)[[6,0,−3],[0,3,0],[−3,0,6]] = [[2/3,0,−1/3],[0,1/3,0],[−1/3,0,2/3]].",
          },
          {
            t: "example",
            title: "Solve a system with a 2×2 inverse",
            q: "Solve 3x + y = 7 and x + 2y = 4 using matrices.",
            steps: [
              "A = [[3,1],[1,2]], det A = 6 − 1 = 5.",
              "A⁻¹ = (1/5)[[2,−1],[−1,3]].",
              "X = A⁻¹B = (1/5)[[2,−1],[−1,3]] · [7,4]ᵀ.",
              "Numerator column 1: 2(7) − 1(4) = 10 → x = 10/5 = 2. Numerator column 2: −7 + 12 = 5 → y = 5/5 = 1.",
              "Check: 3(2)+1 = 7 ✓; 2 + 2(1) = 4 ✓.",
            ],
            answer: "x = 2, y = 1.",
          },
          {
            t: "example",
            title: "Determinant and singularity",
            q: "Find det A for A = [[2,4],[1,2]]. Does A have an inverse?",
            steps: [
              "det A = 2(2) − 4(1) = 4 − 4 = 0.",
              "Row 2 is half of row 1, so the rows are linearly dependent.",
              "A is singular; no inverse exists. Trying the formula would divide by zero.",
            ],
            answer: "det A = 0. The matrix is singular and has no inverse.",
          },
          {
            t: "note",
            variant: "prof",
            title: "Marking pattern for a 15-mark inverse",
            text: "A typical allocation: 2 marks for the condition, 4 for the determinant, 5 for the cofactor matrix, 2 for the adjugate/transpose, 2 for the final inverse with a verification. If you only write the answer, you can lose most of the marks even when it is correct.",
          },
        ],
      },
      {
        id: "matrices-qa",
        title: "4. Possible matrix questions",
        blocks: [
          {
            t: "qa",
            items: [
              {
                q: "State the conditions for addition, subtraction and multiplication of matrices.",
                marks: 4,
                answer: [
                  "Addition/subtraction: same order (same number of rows and columns); add/subtract corresponding entries.",
                  "Multiplication: columns of the first = rows of the second; the result has rows of the first × columns of the second.",
                  "Scalar multiplication: any matrix; multiply every entry.",
                  "For an inverse: square and non-zero determinant.",
                ],
              },
              {
                q: "Find the inverse of [[2,3],[1,2]].",
                marks: 4,
                answer: [
                  "det = 2·2 − 3·1 = 1.",
                  "Adjugate for 2×2 [[a,b],[c,d]] is [[d,−b],[−c,a]] = [[2,−3],[−1,2]].",
                  "Inverse = (1/1)·[[2,−3],[−1,2]].",
                  "Check: [[2,3],[1,2]]·[[2,−3],[−1,2]] = I ✓.",
                ],
              },
              {
                q: "If A is 2×3 and B is 3×4, what is AB and what is BA?",
                marks: 2,
                answer: ["AB exists and is 2×4.", "BA is undefined, because B has 4 columns but A has 2 rows."],
              },
              {
                q: "When is a matrix singular? Give an example.",
                marks: 3,
                answer: [
                  "A square matrix is singular when its determinant is zero, so it has no inverse.",
                  "Example: [[1,2],[2,4]] has det 4 − 4 = 0; row 2 is twice row 1.",
                  "Singular matrices collapse the plane; they cannot be undone.",
                ],
              },
              {
                q: "Solve 2x + y = 5, x − y = 1 by matrix inverse.",
                marks: 5,
                answer: [
                  "A = [[2,1],[1,−1]], X = [x,y]ᵀ, B = [5,1]ᵀ.",
                  "det A = −2 − 1 = −3; A⁻¹ = (−1/3)[[−1,−1],[−1,2]] = [[1/3,1/3],[1/3,−2/3]].",
                  "X = A⁻¹B = [(5/3 + 1/3), (5/3 − 2/3)] = [2, 1].",
                  "Check: 2(2)+1=5 ✓; 2−1=1 ✓.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "vectors",
    unit: "Mathematics",
    title: "Vectors: Dot & Cross Product",
    kicker: "The Q3(a) proof",
    priority: "High",
    expectedMarks: "10 marks",
    hours: 2,
    summary:
      "A vector has size and direction. The dot product answers ‘how aligned?’ and gives a number; the cross product answers ‘perpendicular to both?’ and gives a vector. Learn the difference and the verification is easy marks.",
    examFocus: [
      "Prove A·A = |A|² in general",
      "Verify it for A = 7î − 2ĵ + 3k̂",
      "Compute dot/cross products and the angle between vectors",
      "Area of a parallelogram/triangle with cross product",
    ],
    sections: [
      {
        id: "vector-basics",
        title: "1. Vector language",
        blocks: [
          {
            t: "p",
            text: `A vector with components a₁î + a₂ĵ + a₃k̂ is written A = (a₁, a₂, a₃). Its **magnitude** is the length; its **direction** is given by the unit vector A / |A|.`,
          },
          {
            t: "formula",
            text: "|A| = √(a₁² + a₂² + a₃²)\nUnit vector Â = A / |A|, provided A ≠ 0.\nAddition: (a₁+b₁, a₂+b₂, a₃+b₃). Scalar: kA = (ka₁, ka₂, ka₃).",
          },
          {
            t: "formula",
            text: "Dot product: A · B = a₁b₁ + a₂b₂ + a₃b₃ = |A||B| cos θ.\nCross product: A × B = |A||B| sin θ n̂, where n̂ is perpendicular to both; in components it is the determinant\n| î  ĵ  k̂ |\n| a₁ a₂ a₃ |\n| b₁ b₂ b₃ |.",
            caption: "Dot product gives a scalar; cross product gives a vector. The dot answers “how much in the same direction”; the cross answers “how much perpendicular / area”.",
          },
          {
            t: "formula",
            text: "Cross product expanded:\nA × B = (a₂b₃ − a₃b₂)î − (a₁b₃ − a₃b₁)ĵ + (a₁b₂ − a₂b₁)k̂.\nDot product expanded: A · B = a₁b₁ + a₂b₂ + a₃b₃.",
            caption: "Use this expansion if you are not confident with the determinant. The middle term has a minus sign built into the formula.",
          },
          {
            t: "compare",
            head: ["Dot product", "Cross product"],
            rows: [
              ["A · B = |A||B| cos θ", "A × B = |A||B| sin θ n̂"],
              ["Result is a scalar (number).", "Result is a vector."],
              ["Commutative: A · B = B · A.", "Anti-commutative: A × B = −B × A."],
              ["Zero when perpendicular (θ = 90°).", "Zero vector when parallel (θ = 0° or 180°)."],
              ["Used for work, angles and projections.", "Used for torque, area and normals."],
            ],
          },
          {
            t: "note",
            variant: "tip",
            title: "Angle and area formulas",
            text: "cos θ = (A·B)/(|A||B|). Projection of A on B = (A·B/|B|) (unit vector of B). |A×B| = area of the parallelogram with sides A and B; half of it is the triangle area.",
          },
        ],
      },
      {
        id: "vector-proof",
        title: "2. The paper’s proof and verification",
        blocks: [
          {
            t: "example",
            title: "Prove A·A = |A|²",
            q: "Prove that the dot product of a vector with itself equals the square of its magnitude. Verify for A = 7î − 2ĵ + 3k̂.",
            steps: [
              "Let A = a₁î + a₂ĵ + a₃k̂.",
              "A · A = (a₁î + a₂ĵ + a₃k̂) · (a₁î + a₂ĵ + a₃k̂).",
              "Expand using î·î = ĵ·ĵ = k̂·k̂ = 1 and î·ĵ = ĵ·k̂ = k̂·î = 0: A·A = a₁² + a₂² + a₃².",
              "By definition |A| = √(a₁² + a₂² + a₃²), so |A|² = a₁² + a₂² + a₃².",
              "Both sides equal a₁² + a₂² + a₃², therefore A·A = |A|². ∎",
              "For A = (7, −2, 3): A·A = 7² + (−2)² + 3² = 49 + 4 + 9 = 62.",
              "|A| = √62, so |A|² = 62. Thus 62 = 62 ✓.",
            ],
            answer: "Proof complete in general. For A = 7î − 2ĵ + 3k̂, A·A = |A|² = 49 + 4 + 9 = 62, and |A| = √62.",
          },
          {
            t: "example",
            title: "Angle between two vectors",
            q: "Find the angle between A = î + 2ĵ + 2k̂ and B = 2î + ĵ − 2k̂.",
            steps: [
              "A·B = 1(2) + 2(1) + 2(−2) = 2 + 2 − 4 = 0.",
              "Since the dot product is 0 and neither vector is zero, cos θ = 0.",
              "Therefore θ = 90°. The vectors are perpendicular (orthogonal).",
              "Magnitudes are |A| = 3 and |B| = 3, so (A·B)/(|A||B|) = 0/9 = 0.",
            ],
            answer: "θ = 90°; the vectors are orthogonal.",
          },
          {
            t: "example",
            title: "Cross product and area",
            q: "Find A × B for A = (1,2,3) and B = (4,5,6), and the area of the parallelogram they span.",
            steps: [
              "î component = (2)(6) − (3)(5) = 12 − 15 = −3.",
              "ĵ component = −[(1)(6) − (3)(4)] = −(6 − 12) = 6.",
              "k̂ component = (1)(5) − (2)(4) = 5 − 8 = −3.",
              "A × B = (−3, 6, −3).",
              "Magnitude = √(9 + 36 + 9) = √54 = 3√6.",
            ],
            answer: "A × B = −3î + 6ĵ − 3k̂. Parallelogram area = 3√6; triangle area = (3√6)/2.",
          },
        ],
      },
      {
        id: "vector-more",
        title: "3. More worked vector calculations",
        blocks: [
          {
            t: "diagram",
            name: "crossProduct3D",
            caption: "The cross product is perpendicular to both input vectors. The shaded plane holds a and b; a × b rises out of it. Its magnitude equals the parallelogram area, so |a × b| is a length and the triangle is half of it.",
          },
          {
            t: "diagram",
            name: "dotAngle",
            caption: "The dot product is a projection: |b| cos θ is the shadow of b on a. A negative dot means the angle is obtuse — the worked pair gives exactly 120°, not 60°.",
          },
          {
            t: "example",
            title: "An obtuse angle, step by step",
            q: "Find the angle between A = î − 2ĵ + 3k̂ and B = 2î + 3ĵ − k̂.",
            steps: [
              "A·B = 1(2) + (−2)(3) + 3(−1) = 2 − 6 − 3 = −7.",
              "|A| = √(1 + 4 + 9) = √14 and |B| = √(4 + 9 + 1) = √14.",
              "cos θ = −7/(√14·√14) = −7/14 = −1/2.",
              "θ = cos⁻¹(−1/2) = 120°. A negative dot product always gives an obtuse angle.",
            ],
            answer: "θ = 120°. The vectors are not perpendicular because the dot product is −7, not 0.",
          },
          {
            t: "example",
            title: "Cross product with the sign check",
            q: "Find (2î + ĵ − k̂) × (î + 3ĵ + 2k̂) and the area of the parallelogram it defines.",
            steps: [
              "î-component: a₂b₃ − a₃b₂ = (1)(2) − (−1)(3) = 2 + 3 = 5.",
              "ĵ-component: −(a₁b₃ − a₃b₁) = −[(2)(2) − (−1)(1)] = −(4 + 1) = −5.",
              "k̂-component: a₁b₂ − a₂b₁ = (2)(3) − (1)(1) = 6 − 1 = 5.",
              "A × B = 5î − 5ĵ + 5k̂. |A × B| = √(25 + 25 + 25) = √75 = 5√3.",
              "Parallelogram area = 5√3; triangle area = 5√3/2.",
            ],
            answer: "A × B = 5î − 5ĵ + 5k̂; parallelogram area 5√3 ≈ 8.66; triangle area 5√3/2.",
          },
          {
            t: "example",
            title: "Projection and unit vector",
            q: "Find the unit vector of A = î + 2ĵ + 2k̂ and the scalar projection of A on B = î + ĵ + k̂.",
            steps: [
              "|A| = √(1 + 4 + 4) = 3, so Â = (1/3)î + (2/3)ĵ + (2/3)k̂.",
              "A·B = 1 + 2 + 2 = 5. |B| = √3.",
              "Scalar projection of A on B = A·B/|B| = 5/√3 = 5√3/3.",
              "Vector projection = (5/3)(î + ĵ + k̂).",
            ],
            answer: "Â = (1/3, 2/3, 2/3); scalar projection 5/√3; vector projection (5/3)(î + ĵ + k̂).",
          },
          {
            t: "example",
            title: "Area and triple product",
            q: "Find the area of the parallelogram with sides (1,0,0) and (0,1,0), and decide whether (1,2,3), (2,1,0), (0,1,2) are coplanar.",
            steps: [
              "Cross product (1,0,0) × (0,1,0) = (0,0,1); area = |(0,0,1)| = 1.",
              "(2,1,0) × (0,1,2) = (2, −4, 2). Dot with (1,2,3): 2 − 8 + 6 = 0.",
              "A zero scalar triple product means the three vectors are coplanar.",
            ],
            answer: "Area = 1. The three vectors are coplanar (triple product 0).",
          },
          {
            t: "note",
            variant: "warn",
            title: "Two errors that look harmless",
            text: "First, writing |A|² = 62 but then saying |A| = 62 — the magnitude is √62. Second, dropping the minus in the ĵ-component of a cross product. Write the determinant line, then compute each component separately.",
          },
        ],
      },
      {
        id: "vectors-qa",
        title: "4. Possible vector questions",
        blocks: [
          {
            t: "qa",
            items: [
              {
                q: "Find a unit vector in the direction of A = 2î − ĵ + 2k̂.",
                marks: 3,
                answer: [
                  "|A| = √(4 + 1 + 4) = √9 = 3.",
                  "Â = A/|A| = (2/3)î − (1/3)ĵ + (2/3)k̂.",
                  "Check: (4+1+4)/9 = 1 ✓.",
                ],
              },
              {
                q: "If A·B = 0, what can you conclude?",
                marks: 2,
                answer: [
                  "If both are non-zero, the vectors are perpendicular.",
                  "If one vector is the zero vector, the dot product is 0 but no angle is defined.",
                  "The cross product is not necessarily zero.",
                ],
              },
              {
                q: "Prove A×B is perpendicular to A.",
                marks: 4,
                answer: [
                  "Compute A · (A×B). Using the scalar triple product, this equals the determinant with two equal rows, which is 0.",
                  "A non-zero dot product of 0 means perpendicular (assuming A and A×B are non-zero).",
                  "The same argument with B shows it is perpendicular to both.",
                ],
              },
              {
                q: "Find the projection of A = 2î + 3ĵ on B = î + ĵ.",
                marks: 4,
                answer: [
                  "A·B = 2 + 3 = 5; |B| = √2.",
                  "Scalar projection = 5/√2 = 5√2/2.",
                  "Vector projection = (5/2)(î + ĵ) = 2.5î + 2.5ĵ.",
                ],
              },
              {
                q: "What is the scalar triple product and what does it measure?",
                marks: 3,
                answer: [
                  "A · (B × C) = det of the 3×3 matrix with A, B, C as rows.",
                  "Its absolute value is the volume of the parallelepiped formed by the three vectors.",
                  "It is zero exactly when the three vectors are coplanar.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "functions",
    unit: "Mathematics",
    title: "Functions & Their Types",
    kicker: "Injective, surjective, bijective",
    priority: "High",
    expectedMarks: "10–15 marks",
    hours: 2,
    summary:
      "A function is a rule with one output per input. Most questions ask you to classify it. Use the domain/codomain diagram and test one-to-one and onto separately — never mix them up.",
    examFocus: [
      "Domain, codomain, range, image and pre-image",
      "Injective, surjective and bijective definitions",
      "Identify the type from a formula or arrow diagram",
      "Composition and inverse conditions",
    ],
    sections: [
      {
        id: "functions-basics",
        title: "1. The five-set vocabulary",
        blocks: [
          {
            t: "p",
            text: `A **function** f: A → B assigns to every element of A **exactly one** element of B. A is the domain; B is the codomain. The set of outputs that actually occur is the range.`,
          },
          {
            t: "table",
            head: ["Term", "Plain meaning", "Example for f(x) = x² with f: ℝ → ℝ"],
            rows: [
              ["Domain", "All allowed inputs", "ℝ (every real x)"],
              ["Codomain", "The declared destination set", "ℝ"],
              ["Range", "Outputs that actually happen", "[0, ∞)"],
              ["Image of x", "The single output f(x)", "Image of 3 is 9"],
              ["Pre-image of y", "An input x with f(x) = y", "Pre-images of 9 are 3 and −3"],
            ],
          },
          {
            t: "note",
            variant: "warn",
            title: "Range ⊂ codomain, not equal in general",
            text: "The codomain is part of the function’s definition. Changing the codomain from ℝ to [0, ∞) can turn a non-surjective function into a surjective one, even though the formula is the same.",
          },
        ],
      },
      {
        id: "function-types",
        title: "2. One-to-one, onto, both",
        blocks: [
          {
            t: "table",
            head: ["Type", "Definition", "How to test", "Visual test"],
            rows: [
              ["Injective (one-to-one)", "f(a) = f(b) ⇒ a = b; different inputs have different outputs.", "Assume f(a)=f(b) and prove a=b; or solve f(x)=y and check for at most one x.", "Horizontal line meets the graph at most once."],
              ["Surjective (onto)", "Every y in the codomain has some x in the domain with f(x)=y.", "Range = codomain; solve f(x)=y for every y.", "Horizontal line meets the graph at least once."],
              ["Bijective", "Both injective and surjective; a perfect pairing.", "One-to-one + onto; an inverse function exists.", "Horizontal line meets exactly once."],
              ["Neither", "Fails at least one of the two.", "Find two inputs with the same output or an output with no input.", "—"],
            ],
          },
          {
            t: "p",
            text: `The **inverse function** f⁻¹ exists exactly when f is bijective. Composition: (f ∘ g)(x) = f(g(x)); the domain of f ∘ g also requires g(x) to be inside the domain of f.`,
          },
          {
            t: "diagram",
            name: "functionMap",
            caption: "A mapping diagram makes injective and surjective visible. Two arrows land on b, so the function is not injective; d receives no arrow, so it is not surjective. A bijection would be a perfect one-to-one pairing.",
          },
          {
            t: "example",
            title: "Classify three functions",
            q: "For f: ℝ→ℝ, f(x)=2x+1; g: ℝ→ℝ, g(x)=x²; h: ℝ→[0,∞), h(x)=x², identify injective/surjective/bijective.",
            steps: [
              "f(x)=2x+1: if 2a+1 = 2b+1 then a=b → injective. Given y, x=(y−1)/2 is real → onto. Bijective; inverse f⁻¹(x)=(x−1)/2.",
              "g(x)=x²: g(2)=g(−2)=4 but 2≠−2 → not injective. Negative reals have no real pre-image → not onto ℝ. Neither.",
              "h(x)=x² with codomain [0,∞): still not injective because of ±; range is [0,∞), so it is onto. Surjective but not injective.",
              "Changing the domain of g to [0,∞) would make it bijective with inverse √x.",
            ],
            answer: "f is bijective; g is neither; h is surjective only. State the domain and codomain to justify (especially the last one).",
          },
          {
            t: "example",
            title: "Finite sets and a counting shortcut",
            q: "A = {1,2,3}, B = {a,b,c}. How many bijections f: A → B?",
            steps: [
              "A bijection is a permutation of the 3 elements: choose f(1) in 3 ways, f(2) in 2, f(3) in 1.",
              "Total = 3! = 6.",
              "For finite sets of equal size n, injective ⇔ surjective ⇔ bijective; there are n! bijections.",
            ],
            answer: "6 bijections. For finite sets, a one-to-one function between equal-size sets is automatically onto.",
          },
          {
            t: "note",
            variant: "prof",
            title: "Suggestion-note verdict",
            text: "The handwritten suggestion flags functions as ‘আজিজ থেকে ৬০% কমন আসবে’ (expect around 60% common from that teacher’s class). The printed paper in this set does not contain a function question, so prepare the classification table and the ℝ→ℝ examples — it is a high-probability unseen item.",
          },
        ],
      },
      {
        id: "functions-more",
        title: "3. Classification and composition drills",
        blocks: [
          {
            t: "example",
            title: "Classify from the domain and codomain",
            q: "Classify f: ℕ → ℕ, f(x) = x + 1 as injective and/or surjective.",
            steps: [
              "Injective: x₁ + 1 = x₂ + 1 ⇒ x₁ = x₂. Passes.",
              "Surjective depends on the convention for ℕ. If ℕ = {1,2,3,…}, the value 1 needs x = 0, which is not in ℕ. If ℕ includes 0, the value 0 has no pre-image. Either way, a value is missed.",
              "So f is injective but not surjective. Taking ℤ → ℤ makes it bijective.",
            ],
            answer: "Injective, not surjective on ℕ → ℕ (the number 1 is never an output if ℕ starts at 1).",
          },
          {
            t: "example",
            title: "Composition is not commutative",
            q: "For f(x) = x² + 1 and g(x) = 2x − 3, find (f∘g)(x) and (g∘f)(x).",
            steps: [
              "(f∘g)(x) = f(g(x)) = (2x − 3)² + 1 = 4x² − 12x + 10.",
              "(g∘f)(x) = g(x² + 1) = 2(x² + 1) − 3 = 2x² − 1.",
              "The expressions differ, so composition is not commutative. At x = 2: (f∘g)(2) = 2 and (g∘f)(2) = 7.",
            ],
            answer: "(f∘g)(x) = 4x² − 12x + 10; (g∘f)(x) = 2x² − 1. They are different functions.",
          },
          {
            t: "example",
            title: "Counting bijections",
            q: "How many bijections are there from a 4-element set A to a 4-element set B?",
            steps: [
              "The first element of A can map to any of 4 elements of B.",
              "The second has 3 remaining choices, then 2, then 1.",
              "Total = 4·3·2·1 = 4! = 24.",
              "This also counts the permutations of 4 objects; every permutation corresponds to one bijection.",
            ],
            answer: "4! = 24 bijections between two sets of size 4.",
          },
          {
            t: "example",
            title: "Inverse of a rational linear function",
            q: "Find f⁻¹ for f: ℝ→ℝ, f(x) = (3x − 2)/5, and verify it.",
            steps: [
              "f is linear with a non-zero slope, hence bijective on ℝ.",
              "Write y = (3x − 2)/5 → 5y = 3x − 2 → x = (5y + 2)/3.",
              "So f⁻¹(y) = (5y + 2)/3.",
              "Verify f(f⁻¹(x)) = (3·(5x+2)/3 − 2)/5 = ((5x + 2) − 2)/5 = x ✓.",
            ],
            answer: "f⁻¹(x) = (5x + 2)/3. Also f⁻¹(f(x)) = x.",
          },
          {
            t: "note",
            variant: "exam",
            title: "A short answer template",
            text: "‘Injective: suppose f(a)=f(b). Then … hence a=b. Surjective: let y be arbitrary in the codomain. Choose x = … Then f(x)=y. Therefore f is bijective, with inverse …’. This template covers almost every function marking scheme.",
          },
        ],
      },
      {
        id: "functions-qa",
        title: "4. Possible function questions",
        blocks: [
          {
            t: "qa",
            items: [
              {
                q: "Define domain, codomain, range, image and pre-image with an example.",
                marks: 5,
                answer: [
                  "Domain: set of inputs. Codomain: declared output set. Range: actual outputs.",
                  "Image: the output f(x) of a particular x. Pre-image: an input that produces a given output.",
                  "Example f: {1,2,3} → {a,b,c}, f(1)=a, f(2)=b, f(3)=a: domain {1,2,3}, codomain {a,b,c}, range {a,b}.",
                  "Pre-image of a is {1,3}; image of 2 is b.",
                ],
              },
              {
                q: "Differentiate injective, surjective and bijective.",
                marks: 4,
                answer: [
                  "Injective: different inputs → different outputs.",
                  "Surjective: every codomain element is hit at least once.",
                  "Bijective: both; the inverse exists.",
                  "For finite equal-size sets, injective and surjective are equivalent.",
                ],
              },
              {
                q: "Is f: ℤ→ℤ, f(x)=x² injective? Is it surjective?",
                marks: 3,
                answer: [
                  "Not injective: f(2)=f(−2)=4.",
                  "Not surjective: −1 has no integer square root, so the range is only perfect squares.",
                  "Neither injective nor surjective.",
                ],
              },
              {
                q: "Find the inverse of f(x)=(3x−2)/5, f: ℝ→ℝ.",
                marks: 3,
                answer: [
                  "f is a non-vertical, non-horizontal line, hence bijective.",
                  "Let y = (3x−2)/5 → 5y = 3x−2 → x = (5y+2)/3.",
                  "f⁻¹(y) = (5y+2)/3. Check f(f⁻¹(y)) = y.",
                ],
              },
              {
                q: "What is (f ∘ g)(x) for f(x)=x+2 and g(x)=3x?",
                marks: 2,
                answer: ["(f ∘ g)(x) = f(g(x)) = f(3x) = 3x + 2.", "Order matters: (g ∘ f)(x) = 3(x+2) = 3x + 6, which is different."],
              },
            ],
          },
        ],
      },
    ],
  },
];
