package sg.interfaces;

/**
 * Any object that can be rated and reviewed implements this.
 * Module 3 — Interface with method contracts.
 */
public interface Rateable {
    double getAverageRating();
    int getReviewCount();
    String getFeedbackSummary();
}
