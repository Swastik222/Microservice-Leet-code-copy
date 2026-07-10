import json

questions = [
    {
      "id": "q1",
      "title": "Two Sum",
      "description": "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nExample:\nInput: nums = [2,7,11,15], target = 9\nOutput: [0,1]",
      "difficulty": "Easy",
      "methodSignature": "function twoSum(nums, target) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[[2,7,11,15], 9]", "expectedOutput": "[0,1]", "isHidden": False, "points": 10 },
        { "input": "[[3,2,4], 6]", "expectedOutput": "[1,2]", "isHidden": True, "points": 20 },
        { "input": "[[3,3], 6]", "expectedOutput": "[0,1]", "isHidden": True, "points": 20 },
        { "input": "[[2,5,5,11], 10]", "expectedOutput": "[1,2]", "isHidden": True, "points": 20 }
      ]
    },
    {
      "id": "q2",
      "title": "Reverse String",
      "description": "Write a function that reverses a string. The input string is given as an array of characters `s`.\n\nYou must do this by modifying the input array in-place with O(1) extra memory.\n\nWait, since our evaluator just checks return value, we need to return the reversed array.\nReturn the reversed array of characters.\n\nExample:\nInput: s = ['h','e','l','l','o']\nOutput: ['o','l','l','e','h']",
      "difficulty": "Easy",
      "methodSignature": "function reverseString(s) {\n  // write your code here\n  // make sure to return the modified array\n  return s;\n}",
      "testCases": [
        { "input": "[[\"h\",\"e\",\"l\",\"l\",\"o\"]]", "expectedOutput": "[\"o\",\"l\",\"l\",\"e\",\"h\"]", "isHidden": False, "points": 10 },
        { "input": "[[\"H\",\"a\",\"n\",\"n\",\"a\",\"h\"]]", "expectedOutput": "[\"h\",\"a\",\"n\",\"n\",\"a\",\"H\"]", "isHidden": True, "points": 20 }
      ]
    },
    {
      "id": "q3",
      "title": "Palindrome Number",
      "description": "Given an integer `x`, return `true` if `x` is a palindrome, and `false` otherwise.\n\nExample 1:\nInput: x = 121\nOutput: true\n\nExample 2:\nInput: x = -121\nOutput: false",
      "difficulty": "Easy",
      "methodSignature": "function isPalindrome(x) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[121]", "expectedOutput": "true", "isHidden": False, "points": 10 },
        { "input": "[-121]", "expectedOutput": "false", "isHidden": False, "points": 10 },
        { "input": "[10]", "expectedOutput": "false", "isHidden": True, "points": 10 },
        { "input": "[0]", "expectedOutput": "true", "isHidden": True, "points": 10 },
        { "input": "[12321]", "expectedOutput": "true", "isHidden": True, "points": 10 }
      ]
    },
    {
      "id": "q4",
      "title": "Valid Parentheses",
      "description": "Given a string `s` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n\nExample 1:\nInput: s = \"()\"\nOutput: true\n\nExample 2:\nInput: s = \"()[]{}\"\nOutput: true\n\nExample 3:\nInput: s = \"(]\"\nOutput: false",
      "difficulty": "Easy",
      "methodSignature": "function isValid(s) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[\"()\"]", "expectedOutput": "true", "isHidden": False, "points": 10 },
        { "input": "[\"()[]{}\"]", "expectedOutput": "true", "isHidden": False, "points": 10 },
        { "input": "[\"(]\"]", "expectedOutput": "false", "isHidden": False, "points": 10 },
        { "input": "[\"([)]\"]", "expectedOutput": "false", "isHidden": True, "points": 20 },
        { "input": "[\"{[]}\"]", "expectedOutput": "true", "isHidden": True, "points": 20 },
        { "input": "[\"\"]", "expectedOutput": "true", "isHidden": True, "points": 10 }
      ]
    },
    {
      "id": "q5",
      "title": "Maximum Subarray",
      "description": "Given an integer array `nums`, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.\n\nExample 1:\nInput: nums = [-2,1,-3,4,-1,2,1,-5,4]\nOutput: 6\nExplanation: [4,-1,2,1] has the largest sum = 6.",
      "difficulty": "Medium",
      "methodSignature": "function maxSubArray(nums) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[[-2,1,-3,4,-1,2,1,-5,4]]", "expectedOutput": "6", "isHidden": False, "points": 10 },
        { "input": "[[1]]", "expectedOutput": "1", "isHidden": False, "points": 10 },
        { "input": "[[5,4,-1,7,8]]", "expectedOutput": "23", "isHidden": True, "points": 20 },
        { "input": "[[-1]]", "expectedOutput": "-1", "isHidden": True, "points": 10 },
        { "input": "[[-2,-1]]", "expectedOutput": "-1", "isHidden": True, "points": 20 }
      ]
    },
    {
      "id": "q6",
      "title": "Climbing Stairs",
      "description": "You are climbing a staircase. It takes `n` steps to reach the top.\n\nEach time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?\n\nExample 1:\nInput: n = 2\nOutput: 2\nExplanation: There are two ways to climb to the top.\n1. 1 step + 1 step\n2. 2 steps\n\nExample 2:\nInput: n = 3\nOutput: 3\nExplanation: There are three ways to climb to the top.\n1. 1 step + 1 step + 1 step\n2. 1 step + 2 steps\n3. 2 steps + 1 step",
      "difficulty": "Easy",
      "methodSignature": "function climbStairs(n) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[2]", "expectedOutput": "2", "isHidden": False, "points": 10 },
        { "input": "[3]", "expectedOutput": "3", "isHidden": False, "points": 10 },
        { "input": "[4]", "expectedOutput": "5", "isHidden": True, "points": 20 },
        { "input": "[5]", "expectedOutput": "8", "isHidden": True, "points": 20 },
        { "input": "[10]", "expectedOutput": "89", "isHidden": True, "points": 20 }
      ]
    },
    {
      "id": "q7",
      "title": "Best Time to Buy and Sell Stock",
      "description": "You are given an array `prices` where `prices[i]` is the price of a given stock on the `ith` day.\n\nYou want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.\n\nReturn the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.\n\nExample 1:\nInput: prices = [7,1,5,3,6,4]\nOutput: 5\nExplanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.",
      "difficulty": "Easy",
      "methodSignature": "function maxProfit(prices) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[[7,1,5,3,6,4]]", "expectedOutput": "5", "isHidden": False, "points": 10 },
        { "input": "[[7,6,4,3,1]]", "expectedOutput": "0", "isHidden": False, "points": 10 },
        { "input": "[[2,4,1]]", "expectedOutput": "2", "isHidden": True, "points": 20 },
        { "input": "[[3,2,6,5,0,3]]", "expectedOutput": "4", "isHidden": True, "points": 20 }
      ]
    },
    {
      "id": "q8",
      "title": "Container With Most Water",
      "description": "You are given an integer array `height` of length `n`. There are `n` vertical lines drawn such that the two endpoints of the `ith` line are `(i, 0)` and `(i, height[i])`.\n\nFind two lines that together with the x-axis form a container, such that the container contains the most water.\n\nReturn the maximum amount of water a container can store.\n\nExample 1:\nInput: height = [1,8,6,2,5,4,8,3,7]\nOutput: 49",
      "difficulty": "Medium",
      "methodSignature": "function maxArea(height) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[[1,8,6,2,5,4,8,3,7]]", "expectedOutput": "49", "isHidden": False, "points": 10 },
        { "input": "[[1,1]]", "expectedOutput": "1", "isHidden": False, "points": 10 },
        { "input": "[[4,3,2,1,4]]", "expectedOutput": "16", "isHidden": True, "points": 20 },
        { "input": "[[1,2,1]]", "expectedOutput": "2", "isHidden": True, "points": 20 }
      ]
    },
    {
      "id": "q9",
      "title": "Longest Common Prefix",
      "description": "Write a function to find the longest common prefix string amongst an array of strings.\n\nIf there is no common prefix, return an empty string \"\".\n\nExample 1:\nInput: strs = [\"flower\",\"flow\",\"flight\"]\nOutput: \"fl\"\n\nExample 2:\nInput: strs = [\"dog\",\"racecar\",\"car\"]\nOutput: \"\"\nExplanation: There is no common prefix among the input strings.",
      "difficulty": "Easy",
      "methodSignature": "function longestCommonPrefix(strs) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[[\"flower\",\"flow\",\"flight\"]]", "expectedOutput": "\"fl\"", "isHidden": False, "points": 10 },
        { "input": "[[\"dog\",\"racecar\",\"car\"]]", "expectedOutput": "\"\"", "isHidden": False, "points": 10 },
        { "input": "[[\"interspecies\",\"interstellar\",\"interstate\"]]", "expectedOutput": "\"inters\"", "isHidden": True, "points": 20 },
        { "input": "[[\"throne\",\"throne\"]]", "expectedOutput": "\"throne\"", "isHidden": True, "points": 20 },
        { "input": "[[\"c\",\"acc\",\"ccc\"]]", "expectedOutput": "\"\"", "isHidden": True, "points": 20 },
        { "input": "[[]]", "expectedOutput": "\"\"", "isHidden": True, "points": 10 }
      ]
    },
    {
      "id": "q10",
      "title": "Valid Anagram",
      "description": "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.\n\nAn Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using all the original letters exactly once.\n\nExample 1:\nInput: s = \"anagram\", t = \"nagaram\"\nOutput: true\n\nExample 2:\nInput: s = \"rat\", t = \"car\"\nOutput: false",
      "difficulty": "Easy",
      "methodSignature": "function isAnagram(s, t) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[\"anagram\", \"nagaram\"]", "expectedOutput": "true", "isHidden": False, "points": 10 },
        { "input": "[\"rat\", \"car\"]", "expectedOutput": "false", "isHidden": False, "points": 10 },
        { "input": "[\"a\", \"a\"]", "expectedOutput": "true", "isHidden": True, "points": 10 },
        { "input": "[\"ab\", \"a\"]", "expectedOutput": "false", "isHidden": True, "points": 10 },
        { "input": "[\"aacc\", \"ccac\"]", "expectedOutput": "false", "isHidden": True, "points": 20 }
      ]
    },
    {
      "id": "q11",
      "title": "Missing Number",
      "description": "Given an array `nums` containing `n` distinct numbers in the range `[0, n]`, return the only number in the range that is missing from the array.\n\nExample 1:\nInput: nums = [3,0,1]\nOutput: 2\nExplanation: n = 3 since there are 3 numbers, so all numbers are in the range [0,3]. 2 is the missing number in the range since it does not appear in nums.",
      "difficulty": "Easy",
      "methodSignature": "function missingNumber(nums) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[[3,0,1]]", "expectedOutput": "2", "isHidden": False, "points": 10 },
        { "input": "[[0,1]]", "expectedOutput": "2", "isHidden": False, "points": 10 },
        { "input": "[[9,6,4,2,3,5,7,0,1]]", "expectedOutput": "8", "isHidden": True, "points": 20 },
        { "input": "[[0]]", "expectedOutput": "1", "isHidden": True, "points": 10 }
      ]
    },
    {
      "id": "q12",
      "title": "Move Zeroes",
      "description": "Given an integer array `nums`, move all `0`'s to the end of it while maintaining the relative order of the non-zero elements.\n\nNote that you must do this in-place without making a copy of the array. The function should return the modified array.\n\nExample 1:\nInput: nums = [0,1,0,3,12]\nOutput: [1,3,12,0,0]",
      "difficulty": "Easy",
      "methodSignature": "function moveZeroes(nums) {\n  // write your code here\n  // make sure to return nums;\n  return nums;\n}",
      "testCases": [
        { "input": "[[0,1,0,3,12]]", "expectedOutput": "[1,3,12,0,0]", "isHidden": False, "points": 10 },
        { "input": "[[0]]", "expectedOutput": "[0]", "isHidden": False, "points": 10 },
        { "input": "[[0,0,1]]", "expectedOutput": "[1,0,0]", "isHidden": True, "points": 20 },
        { "input": "[[1,2,3,4,5]]", "expectedOutput": "[1,2,3,4,5]", "isHidden": True, "points": 20 }
      ]
    },
    {
      "id": "q13",
      "title": "Product of Array Except Self",
      "description": "Given an integer array `nums`, return an array `answer` such that `answer[i]` is equal to the product of all the elements of `nums` except `nums[i]`.\n\nThe product of any prefix or suffix of `nums` is guaranteed to fit in a 32-bit integer.\n\nYou must write an algorithm that runs in O(n) time and without using the division operation.\n\nExample 1:\nInput: nums = [1,2,3,4]\nOutput: [24,12,8,6]",
      "difficulty": "Medium",
      "methodSignature": "function productExceptSelf(nums) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[[1,2,3,4]]", "expectedOutput": "[24,12,8,6]", "isHidden": False, "points": 10 },
        { "input": "[[-1,1,0,-3,3]]", "expectedOutput": "[0,0,9,0,0]", "isHidden": False, "points": 10 },
        { "input": "[[0,0]]", "expectedOutput": "[0,0]", "isHidden": True, "points": 20 },
        { "input": "[[1,0]]", "expectedOutput": "[0,1]", "isHidden": True, "points": 10 }
      ]
    },
    {
      "id": "q14",
      "title": "Find the Duplicate Number",
      "description": "Given an array of integers `nums` containing `n + 1` integers where each integer is in the range `[1, n]` inclusive.\n\nThere is only one repeated number in `nums`, return this repeated number.\n\nYou must solve the problem without modifying the array `nums` and uses only constant extra space.\n\nExample 1:\nInput: nums = [1,3,4,2,2]\nOutput: 2",
      "difficulty": "Medium",
      "methodSignature": "function findDuplicate(nums) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[[1,3,4,2,2]]", "expectedOutput": "2", "isHidden": False, "points": 10 },
        { "input": "[[3,1,3,4,2]]", "expectedOutput": "3", "isHidden": False, "points": 10 },
        { "input": "[[1,1]]", "expectedOutput": "1", "isHidden": True, "points": 20 },
        { "input": "[[1,1,2]]", "expectedOutput": "1", "isHidden": True, "points": 20 },
        { "input": "[[2,2,2,2,2]]", "expectedOutput": "2", "isHidden": True, "points": 20 }
      ]
    },
    {
      "id": "q15",
      "title": "Search Insert Position",
      "description": "Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.\n\nYou must write an algorithm with O(log n) runtime complexity.\n\nExample 1:\nInput: nums = [1,3,5,6], target = 5\nOutput: 2\n\nExample 2:\nInput: nums = [1,3,5,6], target = 2\nOutput: 1",
      "difficulty": "Easy",
      "methodSignature": "function searchInsert(nums, target) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[[1,3,5,6], 5]", "expectedOutput": "2", "isHidden": False, "points": 10 },
        { "input": "[[1,3,5,6], 2]", "expectedOutput": "1", "isHidden": False, "points": 10 },
        { "input": "[[1,3,5,6], 7]", "expectedOutput": "4", "isHidden": True, "points": 20 },
        { "input": "[[1,3,5,6], 0]", "expectedOutput": "0", "isHidden": True, "points": 20 },
        { "input": "[[1], 0]", "expectedOutput": "0", "isHidden": True, "points": 10 }
      ]
    },
    {
      "id": "q16",
      "title": "Length of Last Word",
      "description": "Given a string `s` consisting of words and spaces, return the length of the last word in the string.\n\nA word is a maximal substring consisting of non-space characters only.\n\nExample 1:\nInput: s = \"Hello World\"\nOutput: 5\nExplanation: The last word is \"World\" with length 5.",
      "difficulty": "Easy",
      "methodSignature": "function lengthOfLastWord(s) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[\"Hello World\"]", "expectedOutput": "5", "isHidden": False, "points": 10 },
        { "input": "[\"   fly me   to   the moon  \"]", "expectedOutput": "4", "isHidden": False, "points": 10 },
        { "input": "[\"luffy is still joyboy\"]", "expectedOutput": "6", "isHidden": True, "points": 20 },
        { "input": "[\"a\"]", "expectedOutput": "1", "isHidden": True, "points": 10 },
        { "input": "[\" a \"]", "expectedOutput": "1", "isHidden": True, "points": 10 }
      ]
    },
    {
      "id": "q17",
      "title": "Majority Element",
      "description": "Given an array `nums` of size `n`, return the majority element.\n\nThe majority element is the element that appears more than `⌊n / 2⌋` times. You may assume that the majority element always exists in the array.\n\nExample 1:\nInput: nums = [3,2,3]\nOutput: 3\n\nExample 2:\nInput: nums = [2,2,1,1,1,2,2]\nOutput: 2",
      "difficulty": "Easy",
      "methodSignature": "function majorityElement(nums) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[[3,2,3]]", "expectedOutput": "3", "isHidden": False, "points": 10 },
        { "input": "[[2,2,1,1,1,2,2]]", "expectedOutput": "2", "isHidden": False, "points": 10 },
        { "input": "[[1]]", "expectedOutput": "1", "isHidden": True, "points": 10 },
        { "input": "[[6,5,5]]", "expectedOutput": "5", "isHidden": True, "points": 20 }
      ]
    },
    {
      "id": "q18",
      "title": "Contains Duplicate",
      "description": "Given an integer array `nums`, return `true` if any value appears at least twice in the array, and return `false` if every element is distinct.\n\nExample 1:\nInput: nums = [1,2,3,1]\nOutput: true\n\nExample 2:\nInput: nums = [1,2,3,4]\nOutput: false",
      "difficulty": "Easy",
      "methodSignature": "function containsDuplicate(nums) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[[1,2,3,1]]", "expectedOutput": "true", "isHidden": False, "points": 10 },
        { "input": "[[1,2,3,4]]", "expectedOutput": "false", "isHidden": False, "points": 10 },
        { "input": "[[1,1,1,3,3,4,3,2,4,2]]", "expectedOutput": "true", "isHidden": True, "points": 20 }
      ]
    },
    {
      "id": "q19",
      "title": "Find Minimum in Rotated Sorted Array",
      "description": "Suppose an array of length `n` sorted in ascending order is rotated between `1` and `n` times. For example, the array `nums = [0,1,2,4,5,6,7]` might become `[4,5,6,7,0,1,2]` if it was rotated `4` times.\n\nGiven the sorted rotated array `nums` of unique elements, return the minimum element of this array.\n\nYou must write an algorithm that runs in O(log n) time.\n\nExample 1:\nInput: nums = [3,4,5,1,2]\nOutput: 1",
      "difficulty": "Medium",
      "methodSignature": "function findMin(nums) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[[3,4,5,1,2]]", "expectedOutput": "1", "isHidden": False, "points": 10 },
        { "input": "[[4,5,6,7,0,1,2]]", "expectedOutput": "0", "isHidden": False, "points": 10 },
        { "input": "[[11,13,15,17]]", "expectedOutput": "11", "isHidden": True, "points": 20 },
        { "input": "[[1]]", "expectedOutput": "1", "isHidden": True, "points": 10 },
        { "input": "[[2,1]]", "expectedOutput": "1", "isHidden": True, "points": 20 }
      ]
    },
    {
      "id": "q20",
      "title": "Reverse Words in a String",
      "description": "Given an input string `s`, reverse the order of the words.\n\nA word is defined as a sequence of non-space characters. The words in `s` will be separated by at least one space.\n\nReturn a string of the words in reverse order concatenated by a single space.\n\nNote that `s` may contain leading or trailing spaces or multiple spaces between two words. The returned string should only have a single space separating the words. Do not include any extra spaces.\n\nExample 1:\nInput: s = \"the sky is blue\"\nOutput: \"blue is sky the\"",
      "difficulty": "Medium",
      "methodSignature": "function reverseWords(s) {\n  // write your code here\n}",
      "testCases": [
        { "input": "[\"the sky is blue\"]", "expectedOutput": "\"blue is sky the\"", "isHidden": False, "points": 10 },
        { "input": "[\"  hello world  \"]", "expectedOutput": "\"world hello\"", "isHidden": False, "points": 10 },
        { "input": "[\"a good   example\"]", "expectedOutput": "\"example good a\"", "isHidden": True, "points": 20 },
        { "input": "[\"  Bob    Loves  Alice   \"]", "expectedOutput": "\"Alice Loves Bob\"", "isHidden": True, "points": 20 }
      ]
    }
]

with open('questions.json', 'w') as f:
    json.dump(questions, f, indent=2)
