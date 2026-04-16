package sg.model;

import sg.exceptions.InvalidRatingException;


public class ReviewEntry extends Submission {
    private static final long serialVersionUID = 1L;

    private final String targetSnippetId;   // which snippet was reviewed
    private int correctnessRating;          // 1–5
    private int readabilityRating;          // 1–5
    private int efficiencyRating;           // 1–5
    private String feedbackText;

    public ReviewEntry(String reviewId, String reviewerUsername,
                       String targetSnippetId, int correctness,
                       int readability, int efficiency,
                       String feedbackText) throws InvalidRatingException {
        super(reviewId, reviewerUsername, "review");
        this.targetSnippetId = targetSnippetId;
        setRatings(correctness, readability, efficiency);  // validate via setters
        this.feedbackText = feedbackText.trim().isEmpty() ? "No feedback provided." : feedbackText.trim();
    }

    // Validates all three ratings at once
    private void setRatings(int c, int r, int e) throws InvalidRatingException {
        if (c < 1 || c > 5) throw new InvalidRatingException(c);
        if (r < 1 || r > 5) throw new InvalidRatingException(r);
        if (e < 1 || e > 5) throw new InvalidRatingException(e);
        this.correctnessRating = c;
        this.readabilityRating = r;
        this.efficiencyRating  = e;
    }

    public double getOverallRating() {
        return (correctnessRating + readabilityRating + efficiencyRating) / 3.0;
    }

  
    @Override
    public String generateSummary() {
        return String.format("Review by %s | Correctness:%d Readability:%d Efficiency:%d | \"%s\"",
                getSubmittedBy(), correctnessRating, readabilityRating,
                efficiencyRating, feedbackText);
    }

    public String getTargetSnippetId()  { return targetSnippetId; }
    public int getCorrectnessRating()   { return correctnessRating; }
    public int getReadabilityRating()   { return readabilityRating; }
    public int getEfficiencyRating()    { return efficiencyRating; }
    public String getFeedbackText()     { return feedbackText; }
}
