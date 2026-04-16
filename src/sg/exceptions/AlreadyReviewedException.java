package sg.exceptions;

/**
 * Thrown when a user tries to review a snippet they already reviewed,
 * or tries to review their own snippet.
 * Module 4 — Custom exception.
 */
public class AlreadyReviewedException extends Exception {
    public AlreadyReviewedException(String reason) {
        super(reason);
    }
}
