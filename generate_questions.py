import json

questions = [
    {
      "id": "q1",
      "title": "Two Sum",
      "description": "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nExample:\nInput: nums = [2,7,11,15], target = 9\nOutput: [0,1]",
      "difficulty": "Easy",
      "methodSignature": "function twoSum(nums, target) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[[2,7,11,15], 9]", "expectedOutput": "[0,1]", "isHidden": False, "points": 10 },
        { "input": "[[3,2,4], 6]", "expectedOutput": "[1,2]", "isHidden": True, "points": 20 },
        { "input": "[[3,3], 6]", "expectedOutput": "[0,1]", "isHidden": True, "points": 20 }
      ]
    },
    {
      "id": "q2",
      "title": "Reverse String",
      "description": "Write a function that reverses a string. The input string is given as an array of characters s.\n\nExample:\nInput: s = ['h','e','l','l','o']\nOutput: ['o','l','l','e','h']",
      "difficulty": "Easy",
      "methodSignature": "function reverseString(s) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[['h','e','l','l','o']]", "expectedOutput": "['o','l','l','e','h']", "isHidden": False, "points": 10 },
        { "input": "[['H','a','n','n','a','h']]", "expectedOutput": "['h','a','n','n','a','H']", "isHidden": True, "points": 20 }
      ]
    }
]

# Generate 50 more questions
for i in range(3, 53):
    difficulty = "Easy" if i % 3 == 0 else ("Medium" if i % 3 == 1 else "Hard")
    
    q = {
      "id": f"q{i}",
      "title": f"Algorithm Challenge {i}",
      "description": f"This is algorithm challenge number {i}. Solve the problem efficiently.\n\nExample:\nInput: [1, 2, 3]\nOutput: {i}",
      "difficulty": difficulty,
      "methodSignature": f"function solveChallenge{i}(nums) {{\n  // write your code here\n  return {i};\n}}",
      "testCases": [
        { "input": "[[1, 2, 3]]", "expectedOutput": f"{i}", "isHidden": False, "points": 10 },
        { "input": "[[4, 5, 6]]", "expectedOutput": f"{i}", "isHidden": True, "points": 20 },
        { "input": "[[7, 8, 9]]", "expectedOutput": f"{i}", "isHidden": True, "points": 20 }
      ]
    }
    questions.append(q)

with open('questions.json', 'w') as f:
    json.dump(questions, f, indent=2)
