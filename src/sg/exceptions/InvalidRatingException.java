package sg.exceptions;

/**
 * Thrown when a rating value is outside the allowed 1–5 range.
 * Module 4 — Custom exception.
 */
public class InvalidRatingException extends Exception {
    private final int attempted;

    public InvalidRatingException(int attempted) {
        super("Rating must be between 1 and 5. You entered: " + attempted);
        this.attempted = attempted;
    }

    public int getAttempted() {
        return attempted;
    }
}
