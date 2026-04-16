package sg.model;

import sg.interfaces.Rateable;
import sg.interfaces.DetailedExportable;
import java.util.ArrayList;
import java.util.List;


public class CodeSnippet extends Submission implements Rateable, DetailedExportable {
    private static final long serialVersionUID = 1L;

    private final String code;
    private String description;
    private final List<ReviewEntry> reviews;   // all reviews on this snippet
    private boolean isAnonymous;               // hide submitter during peer review

    public CodeSnippet(String snippetId, String submittedBy, String code, String tag) {
        super(snippetId, submittedBy, tag);
        this.code        = code.trim();
        this.description = "";
        this.reviews     = new ArrayList<>();
        this.isAnonymous = true;   // anonymous by default
    }

    public CodeSnippet(String snippetId, String submittedBy,
                       String code, String tag, String description) {
        this(snippetId, submittedBy, code, tag);         // calls primary constructor
        this.description = description.trim();
    }

    public void addReview(ReviewEntry review) {
        reviews.add(review);
    }

    // --- Rateable interface implementation --- Module 3
    @Override
    public double getAverageRating() {
        if (reviews.isEmpty()) return 0.0;
        double total = 0;
        for (ReviewEntry r : reviews) total += r.getOverallRating();
        return Math.round((total / reviews.size()) * 10.0) / 10.0;
    }

    @Override
    public int getReviewCount() {
        return reviews.size();
    }

    @Override
    public String getFeedbackSummary() {
        if (reviews.isEmpty()) return "No reviews yet.";
        StringBuilder sb = new StringBuilder();
        for (ReviewEntry r : reviews) {
            sb.append("  • ").append(r.generateSummary()).append("\n");
        }
        return sb.toString();
    }

    // --- Exportable / DetailedExportable --- Module 3
    @Override
    public String toReport() {
        return String.format("Snippet [%s] | Tag: %s | Avg Rating: %.1f | Reviews: %d",
                getSubmissionId(), getTag(), getAverageRating(), getReviewCount());
    }

    @Override
    public String toDetailedReport() {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 55; i++) sb.append("=");
        sb.append("\n");
        sb.append("Snippet ID  : ").append(getSubmissionId()).append("\n");
        sb.append("Tag         : ").append(getTag()).append("\n");
        if (!description.isEmpty()) sb.append("Description : ").append(description).append("\n");
        sb.append("Avg Rating  : ").append(getAverageRating()).append(" / 5.0\n");
        sb.append("Reviews     : ").append(getReviewCount()).append("\n");
        for (int i = 0; i < 55; i++) sb.append("-");
        sb.append("\n");
        sb.append("Code:\n").append(code).append("\n");
        for (int i = 0; i < 55; i++) sb.append("-");
        sb.append("\n");
        sb.append("Feedback:\n").append(getFeedbackSummary());
        for (int i = 0; i < 55; i++) sb.append("=");
        sb.append("\n");
        return sb.toString();
    }

    // Overrides abstract method from Submission — Module 2
    @Override
    public String generateSummary() {
        String author = isAnonymous ? "anonymous" : getSubmittedBy();
        return String.format("[%s] %s | by %s | %d review(s) | avg %.1f",
                getSubmissionId(), getTag(), author, getReviewCount(), getAverageRating());
    }

    public String getCode()           { return code; }
    public String getDescription()    { return description; }
    public List<ReviewEntry> getReviews() { return reviews; }
    public boolean isAnonymous()      { return isAnonymous; }
    public void setAnonymous(boolean anonymous) { this.isAnonymous = anonymous; }
}
