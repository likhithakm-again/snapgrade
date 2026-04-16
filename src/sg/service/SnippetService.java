package sg.service;

import sg.exceptions.AlreadyReviewedException;
import sg.exceptions.EmptySnippetException;
import sg.exceptions.InvalidRatingException;
import sg.exceptions.InvalidPasswordException;
import sg.exceptions.UserNotFoundException;
import sg.model.*;


public class SnippetService {

    private final SnapGradeSession session;

    public SnippetService(SnapGradeSession session) {
        this.session = session;
    }

    /**
     * Submit a new code snippet.
     * @throws EmptySnippetException if code is blank or too short
     * @throws UserNotFoundException if username doesn't exist in session
     */
    public CodeSnippet submitSnippet(String username, String code,
                                     String tag, String description)
            throws EmptySnippetException, UserNotFoundException {

        if (!session.userExists(username)) throw new UserNotFoundException(username);

        if (code == null || code.trim().isEmpty()) throw new EmptySnippetException();
        if (code.trim().length() < 5)
            throw new EmptySnippetException("Snippet is too short to be meaningful (< 5 chars).");

        String id = session.generateSnippetId();
        CodeSnippet snippet = new CodeSnippet(id, username, code, tag, description);
        session.addSnippet(snippet);
        session.getUser(username).recordSubmission(id);
        return snippet;
    }

    /**
     * Submit a review on a snippet.
     * @throws AlreadyReviewedException if user already reviewed this or it's their own snippet
     * @throws InvalidRatingException   if any rating outside 1-5
     * @throws UserNotFoundException    if reviewer not registered
     */
    public ReviewEntry submitReview(String reviewerUsername, String snippetId,
                                    int correctness, int readability,
                                    int efficiency, String feedback)
            throws AlreadyReviewedException, InvalidRatingException, UserNotFoundException {

        if (!session.userExists(reviewerUsername)) throw new UserNotFoundException(reviewerUsername);

        CodeSnippet snippet = session.getSnippet(snippetId);
        if (snippet == null) throw new IllegalArgumentException("Snippet not found: " + snippetId);

        if (snippet.getSubmittedBy().equals(reviewerUsername))
            throw new AlreadyReviewedException("You cannot review your own snippet.");

        User reviewer = session.getUser(reviewerUsername);
        if (reviewer.hasReviewed(snippetId))
            throw new AlreadyReviewedException("You already reviewed snippet " + snippetId + ".");

        String reviewId = session.generateReviewId();
        ReviewEntry review = new ReviewEntry(reviewId, reviewerUsername,
                                             snippetId, correctness, readability,
                                             efficiency, feedback);
        snippet.addReview(review);
        reviewer.recordReview(snippetId);

        // Notify the snippet's owner
        User owner = session.getUser(snippet.getSubmittedBy());
        if (owner != null) owner.incrementNotifications();

        return review;
    }

    /**
     * Register a new user in the session with password validation.
     * @throws IllegalArgumentException if username is already taken or empty
     * @throws InvalidPasswordException if password doesn't meet requirements
     */
    public User registerUser(String username, String displayName, String password)
            throws InvalidPasswordException {
        if (session.userExists(username))
            throw new IllegalArgumentException("Username '" + username + "' is already taken.");
        if (username.trim().isEmpty())
            throw new IllegalArgumentException("Username cannot be empty.");
        
        validatePassword(password);
        
        User user = new User(username, displayName, password);
        session.addUser(user);
        return user;
    }

    /**
     * Validate password requirements:
     * - At least 8 characters long
     * - At least one number
     * - At least one capital letter
     * - No special characters allowed (only alphanumeric)
     * @throws InvalidPasswordException if password doesn't meet any requirement
     */
    public void validatePassword(String password) throws InvalidPasswordException {
        if (password == null || password.isEmpty()) {
            throw new InvalidPasswordException("Password cannot be empty.");
        }
        
        if (password.length() < 8) {
            throw new InvalidPasswordException("Password must be at least 8 characters long.");
        }
        
        if (!containsNumber(password)) {
            throw new InvalidPasswordException("Password must contain at least one number.");
        }
        
        if (!containsCapitalLetter(password)) {
            throw new InvalidPasswordException("Password must contain at least one capital letter.");
        }
        
        if (!isAlphanumeric(password)) {
            throw new InvalidPasswordException("Password can only contain letters and numbers (no special characters).");
        }
    }

    // Check if password matches the user's stored password
    public boolean verifyPassword(User user, String enteredPassword) {
        if (user == null || enteredPassword == null) return false;
        return user.getPassword().equals(enteredPassword);
    }

    private boolean containsNumber(String password) {
        for (char c : password.toCharArray()) {
            if (Character.isDigit(c)) return true;
        }
        return false;
    }

    private boolean containsCapitalLetter(String password) {
        for (char c : password.toCharArray()) {
            if (Character.isUpperCase(c)) return true;
        }
        return false;
    }

    private boolean isAlphanumeric(String password) {
        for (char c : password.toCharArray()) {
            if (!Character.isLetterOrDigit(c)) return false;
        }
        return true;
    }
}
