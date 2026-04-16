package sg.exceptions;

/**
 * Thrown when a submitted snippet is blank or too short to review.
 * Module 4 — Custom exception.
 */
public class EmptySnippetException extends Exception {
    public EmptySnippetException() {
        super("Snippet cannot be empty. Please paste at least one line of code.");
    }
    public EmptySnippetException(String message) {
        super(message);
    }
}
