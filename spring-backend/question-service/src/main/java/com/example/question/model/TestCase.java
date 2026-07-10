package com.example.question.model;

public class TestCase {
    private String input;
    private String expectedOutput;
    private boolean isHidden;
    private int points;

    // Getters and Setters
    public String getInput() { return input; }
    public void setInput(String input) { this.input = input; }
    public String getExpectedOutput() { return expectedOutput; }
    public void setExpectedOutput(String expectedOutput) { this.expectedOutput = expectedOutput; }
    public boolean isHidden() { return isHidden; }
    public void setHidden(boolean hidden) { isHidden = hidden; }
    public int getPoints() { return points; }
    public void setPoints(int points) { this.points = points; }
}
